const axios = require('axios');

async function testAddEntry() {
    try {
        // 1. Register a test user
        const rand = Math.floor(Math.random() * 10000);
        const email = `testuser${rand}@example.com`;
        const pw = 'password123';
        
        console.log('Registering user...');
        const regRes = await axios.post('http://localhost:5000/api/auth/register', {
            name: 'Test User',
            email: email,
            password: pw,
            role: 'student'
        });
        
        const token = regRes.data.token;
        console.log('Token received:', token.substring(0, 20) + '...');
        
        // 2. Add entry
        console.log('Adding stress entry...');
        const entryRes = await axios.post('http://localhost:5000/api/stress/entry', {
            studyHours: 4,
            sleepHours: 7,
            workload: 'medium',
            examProximity: 5,
            mood: 3,
            note: ''
        }, {
            headers: { Authorization: `Bearer ${token}` }
        });
        
        console.log('Success!', entryRes.data);
    } catch (err) {
        console.error('Error occurred:');
        if (err.response) {
            console.error('Status:', err.response.status);
            console.error('Data:', err.response.data);
        } else {
            console.error(err.message);
        }
    }
}

testAddEntry();
