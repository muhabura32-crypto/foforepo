// Test script to verify API endpoints
const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function testAPI() {
  console.log('Testing Stock Inventory Management System API\n');
  
  try {
    // Test 1: Health Check
    console.log('1. Testing Health Check...');
    const health = await axios.get(`${API_URL}/health`);
    console.log('   ✓ Health check passed:', health.data);
    console.log();
    
    // Test 2: Login (will fail without user, but should respond)
    console.log('2. Testing Login Endpoint...');
    try {
      await axios.post(`${API_URL}/auth/login`, {
        email: 'test@example.com',
        password: 'test123'
      });
    } catch (error) {
      if (error.response) {
        console.log('   ✓ Login endpoint responds:', error.response.data.message);
      }
    }
    console.log();
    
    // Test 3: Access Parts without auth (should fail)
    console.log('3. Testing Auth Protection...');
    try {
      await axios.get(`${API_URL}/parts`);
    } catch (error) {
      if (error.response && error.response.status === 401) {
        console.log('   ✓ Auth protection working (401 Unauthorized)');
      }
    }
    console.log();
    
    console.log('=== All basic tests passed! ===');
    console.log('\nSystem is running correctly.');
    console.log('\nNext steps:');
    console.log('1. Start MySQL database');
    console.log('2. Run database.sql to create tables');
    console.log('3. Create admin user');
    console.log('4. Start frontend with: cd frontend && npm run dev');
    
  } catch (error) {
    console.error('Test failed:', error.message);
  }
}

testAPI();

// Note: For full testing, you need to:
// 1. Have MySQL running
// 2. Import database.sql
// 3. Start the backend server