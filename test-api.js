// Simple test script to verify API functionality
const axios = require('axios');

const API_URL = 'http://localhost:8080';

async function testAPI() {
  try {
    console.log('🔄 Testing Hey Bobo API...');
    
    // Test 1: Check if server is running
    console.log('1. Testing server connection...');
    const serverResponse = await axios.get(API_URL);
    console.log('✅ Server is running');
    
    // Test 2: Register a new user
    console.log('2. Testing user registration...');
    const registerData = {
      name: 'Test User',
      email: `test${Date.now()}@example.com`,
      password: 'password123'
    };
    
    const registerResponse = await axios.post(`${API_URL}/auth/register`, registerData);
    console.log('✅ User registration successful');
    console.log('User:', registerResponse.data.user);
    
    const token = registerResponse.data.token;
    
    // Test 3: Get tasks (should be empty)
    console.log('3. Testing get tasks...');
    const tasksResponse = await axios.get(`${API_URL}/tasks`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ Get tasks successful');
    console.log('Tasks:', tasksResponse.data);
    
    // Test 4: Create a task
    console.log('4. Testing create task...');
    const taskData = {
      title: 'Test task',
      time: new Date(Date.now() + 60*60*1000),
      status: 'Pending'
    };
    
    const createTaskResponse = await axios.post(`${API_URL}/tasks`, taskData, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ Create task successful');
    console.log('Task:', createTaskResponse.data);
    
    const taskId = createTaskResponse.data._id;
    
    // Test 5: Update task
    console.log('5. Testing update task...');
    const updateTaskResponse = await axios.put(`${API_URL}/tasks/${taskId}`, 
      { status: 'Completed' }, 
      { headers: { Authorization: `Bearer ${token}` } }
    );
    console.log('✅ Update task successful');
    console.log('Updated task:', updateTaskResponse.data);
    
    // Test 6: Delete task
    console.log('6. Testing delete task...');
    await axios.delete(`${API_URL}/tasks/${taskId}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ Delete task successful');
    
    console.log('\n🎉 All API tests passed! The backend is working correctly.');
    
  } catch (error) {
    console.error('❌ API test failed:', error.response?.data || error.message);
  }
}

testAPI();
