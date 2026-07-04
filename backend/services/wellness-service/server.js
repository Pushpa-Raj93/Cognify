require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Routes
const stressRoutes = require('./routes/stressRoutes');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes - same path as original
app.use('/api/stress', stressRoutes);

// Health Check
app.get('/health', (req, res) => {
    res.json({ service: 'Wellness Service', status: 'UP', timestamp: new Date() });
});

app.get('/', (req, res) => {
    res.send('Cognify Wellness Service is running!');
});

// Database Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('[Wellness Service] MongoDB Connected'))
    .catch(err => console.error('[Wellness Service] MongoDB Connection Error:', err));

const PORT = process.env.PORT || 5002;
app.listen(PORT, () => console.log(`📊 Wellness Service running on port ${PORT}`));
