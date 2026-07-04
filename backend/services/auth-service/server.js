require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Routes
const authRoutes = require('./routes/authRoutes');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes - same path as original
app.use('/api/auth', authRoutes);

// Health Check
app.get('/health', (req, res) => {
    res.json({ service: 'Auth Service', status: 'UP', timestamp: new Date() });
});

app.get('/', (req, res) => {
    res.send('Cognify Auth Service is running!');
});

// Database Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('[Auth Service] MongoDB Connected'))
    .catch(err => console.error('[Auth Service] MongoDB Connection Error:', err));

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`🔐 Auth Service running on port ${PORT}`));
