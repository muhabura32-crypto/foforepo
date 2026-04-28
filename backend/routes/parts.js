const express = require('express');
const { auth } = require('../middleware/auth');
const router = express.Router();

// Get all spare parts
router.get('/', auth, async (req, res) => {
  try {
    const { search } = req.query;
    let query = 'SELECT * FROM spare_parts WHERE 1=1';
    let params = [];

    if (search) {
      query += ' AND (part_name LIKE ? OR description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    query += ' ORDER BY created_at DESC';

    const [parts] = await req.db.execute(query, params);
    res.json({ success: true, data: parts });
  } catch (error) {
    console.error('Get parts error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Get single spare part
router.get('/:id', auth, async (req, res) => {
  try {
    const [parts] = await req.db.execute(
      'SELECT * FROM spare_parts WHERE part_id = ?',
      [req.params.id]
    );

    if (parts.length === 0) {
      return res.status(404).json({ success: false, message: 'Part not found' });
    }

    res.json({ success: true, data: parts[0] });
  } catch (error) {
    console.error('Get part error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Create spare part
router.post('/', auth, async (req, res) => {
  try {
    const { part_name, description, unit_price } = req.body;

    if (!part_name || !unit_price) {
      return res.status(400).json({ 
        success: false, 
        message: 'Part name and unit price are required' 
      });
    }

    if (unit_price < 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Unit price must be positive' 
      });
    }

    const [result] = await req.db.execute(
      'INSERT INTO spare_parts (part_name, description, unit_price) VALUES (?, ?, ?)',
      [part_name, description || '', unit_price]
    );

    const [newPart] = await req.db.execute(
      'SELECT * FROM spare_parts WHERE part_id = ?',
      [result.insertId]
    );

    res.status(201).json({ 
      success: true, 
      message: 'Part created successfully',
      data: newPart[0] 
    });
  } catch (error) {
    console.error('Create part error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Update spare part
router.put('/:id', auth, async (req, res) => {
  try {
    const { part_name, description, unit_price } = req.body;

    if (!part_name || !unit_price) {
      return res.status(400).json({ 
        success: false, 
        message: 'Part name and unit price are required' 
      });
    }

    if (unit_price < 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Unit price must be positive' 
      });
    }

    const [existing] = await req.db.execute(
      'SELECT * FROM spare_parts WHERE part_id = ?',
      [req.params.id]
    );

    if (existing.length === 0) {
      return res.status(404).json({ success: false, message: 'Part not found' });
    }

    await req.db.execute(
      'UPDATE spare_parts SET part_name = ?, description = ?, unit_price = ? WHERE part_id = ?',
      [part_name, description || '', unit_price, req.params.id]
    );

    const [updatedPart] = await req.db.execute(
      'SELECT * FROM spare_parts WHERE part_id = ?',
      [req.params.id]
    );

    res.json({ 
      success: true, 
      message: 'Part updated successfully',
      data: updatedPart[0] 
    });
  } catch (error) {
    console.error('Update part error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Delete spare part
router.delete('/:id', auth, async (req, res) => {
  try {
    const [result] = await req.db.execute(
      'DELETE FROM spare_parts WHERE part_id = ?',
      [req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Part not found' });
    }

    res.json({ success: true, message: 'Part deleted successfully' });
  } catch (error) {
    console.error('Delete part error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Get dashboard stats
router.get('/stats', auth, async (req, res) => {
  try {
    const [parts] = await req.db.execute('SELECT COUNT(*) as count FROM spare_parts');
    const [totalStock] = await req.db.execute('SELECT SUM(quantity) as total FROM spare_parts');
    const [stockIn] = await req.db.execute('SELECT SUM(total_price) as total FROM stock_in');
    const [stockOut] = await req.db.execute('SELECT SUM(total_price) as total FROM stock_out');

    res.json({ 
      success: true, 
      data: {
        totalParts: parts[0].count,
        totalQuantity: totalStock[0].total || 0,
        totalStockIn: stockIn[0].total || 0,
        totalStockOut: stockOut[0].total || 0
      }
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;