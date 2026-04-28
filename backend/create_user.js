const bcrypt = require('bcrypt');
const mysql = require('mysql2/promise');

async function createUser() {
  // Create database connection
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'root',
    database: process.env.DB_NAME || 'sims_db'
  });

  try {
    // Hash the password
    const password = 'admin123';
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    console.log('Creating admin user...');
    console.log('Password:', password);
    console.log('Hashed Password:', hashedPassword);

    // Insert user
    const [result] = await connection.execute(
      'INSERT INTO users (full_name, email, password, role) VALUES (?, ?, ?, ?)',
      ['Admin User', 'admin@sims.com', hashedPassword, 'admin']
    );

    console.log('✅ User created successfully!');
    console.log('User ID:', result.insertId);
    console.log('\n=== LOGIN CREDENTIALS ===');
    console.log('Email: admin@sims.com');
    console.log('Password: admin123');
    console.log('Role: admin');
    console.log('=========================\n');

  } catch (error) {
    console.error('Error creating user:', error.message);
  } finally {
    await connection.end();
  }
}

createUser();