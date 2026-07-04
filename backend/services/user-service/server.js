require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Routes
const deviceRoutes = require('./routes/deviceRoutes');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes - same path as original
app.use('/api/user', deviceRoutes);

// Health Check
app.get('/health', (req, res) => {
    res.json({ service: 'User Service', status: 'UP', timestamp: new Date() });
});

app.get('/', (req, res) => {
    res.send('Cognify User Service is running!');
});

// Database Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('[User Service] MongoDB Connected'))
    .catch(err => console.error('[User Service] MongoDB Connection Error:', err));

const PORT = process.env.PORT || 5003;
app.listen(PORT, () => console.log(`👤 User Service running on port ${PORT}`));
