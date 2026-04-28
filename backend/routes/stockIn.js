const express = require('express');
const { auth } = require('../middleware/auth');
const router = express.Router();

// Get all stock in records
router.get('/', auth, async (req, res) => {
  try {
    const { search, start_date, end_date } = req.query;
    let query = `
      SELECT si.*, sp.part_name, u.full_name as user_name 
      FROM stock_in si
      JOIN spare_parts sp ON si.part_id = sp.part_id
      JOIN users u ON si.user_id = u.user_id
      WHERE 1=1
    `;
    let params = [];

    if (search) {
      query += ' AND sp.part_name LIKE ?';
      params.push(`%${search}%`);
    }

    if (start_date && end_date) {
      query += ' AND si.date_in BETWEEN ? AND ?';
      params.push(start_date, end_date);
    }

    query += ' ORDER BY si.date_in DESC';

    const [records] = await req.db.execute(query, params);
    res.json({ success: true, data: records });
  } catch (error) {
    console.error('Get stock in error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Create stock in record
router.post('/', auth, async (req, res) => {
  const connection = await req.db.getConnection();
  try {
    await connection.beginTransaction();

    const { part_id, quantity, unit_price, date_in } = req.body;

    if (!part_id || !quantity || !unit_price) {
      await connection.rollback();
      return res.status(400).json({ 
        success: false, 
        message: 'Part, quantity and unit price are required' 
      });
    }

    if (quantity <= 0) {
      await connection.rollback();
      return res.status(400).json({ 
        success: false, 
        message: 'Quantity must be positive' 
      });
    }

    if (unit_price <= 0) {
      await connection.rollback();
      return res.status(400).json({ 
        success: false, 
        message: 'Unit price must be positive' 
      });
    }

    const total_price = quantity * unit_price;
    const userId = req.user.id;

    const [result] = await connection.execute(
      'INSERT INTO stock_in (part_id, quantity, unit_price, total_price, date_in, user_id) VALUES (?, ?, ?, ?, ?, ?)',
      [part_id, quantity, unit_price, total_price, date_in || new Date(), userId]
    );

    // Get updated spare part quantity
    const [parts] = await connection.execute(
      'SELECT quantity FROM spare_parts WHERE part_id = ?',
      [part_id]
    );

    await connection.commit();

    const [record] = await connection.execute(
      `SELECT si.*, sp.part_name, u.full_name as user_name 
       FROM stock_in si
       JOIN spare_parts sp ON si.part_id = sp.part_id
       JOIN users u ON si.user_id = u.user_id
       WHERE si.stock_in_id = ?`,
      [result.insertId]
    );

    res.status(201).json({ 
      success: true, 
      message: 'Stock in recorded successfully',
      data: record[0] 
    });
  } catch (error) {
    await connection.rollback();
    console.error('Create stock in error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  } finally {
    connection.release();
  }
});

// Delete stock in record
router.delete('/:id', auth, async (req, res) => {
  const connection = await req.db.getConnection();
  try {
    await connection.beginTransaction();

    // Get the record first
    const [records] = await connection.execute(
      'SELECT * FROM stock_in WHERE stock_in_id = ?',
      [req.params.id]
    );

    if (records.length === 0) {
      await connection.rollback();
      return res.status(404).json({ success: false, message: 'Record not found' });
    }

    const record = records[0];

    // Delete the record
    await connection.execute(
      'DELETE FROM stock_in WHERE stock_in_id = ?',
      [req.params.id]
    );

    // Manually adjust the spare parts quantity
    await connection.execute(
      'UPDATE spare_parts SET quantity = quantity - ? WHERE part_id = ?',
      [record.quantity, record.part_id]
    );

    await connection.commit();

    res.json({ success: true, message: 'Stock in record deleted successfully' });
  } catch (error) {
    await connection.rollback();
    console.error('Delete stock in error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  } finally {
    connection.release();
  }
});

module.exports = router;