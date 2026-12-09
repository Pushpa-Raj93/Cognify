require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Routes
const authRoutes = require('./routes/authRoutes');
const stressRoutes = require('./routes/stressRoutes');
const deviceRoutes = require('./routes/deviceRoutes');

const app = express();

const allowedOrigins = (process.env.CORS_ORIGINS || process.env.FRONTEND_URL || '')
    .split(',')
    .map(origin => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);

// Middleware
app.use(express.json());
app.use(cors({
    // Allow localhost (dev), Render deployments, and explicitly configured origins
    origin: (origin, callback) => {
        if (!origin) return callback(null, true); // allow non-browser requests or same-origin
        const normalizedOrigin = origin.replace(/\/+$/, '');
        if (allowedOrigins.includes(normalizedOrigin)) return callback(null, true);
        try {
            const url = new URL(origin);
            if (
                url.hostname === 'localhost' ||
                url.hostname === '127.0.0.1' ||
                url.hostname.endsWith('.onrender.com')
            ) {
                return callback(null, true);
            }
        } catch (e) { }
        return callback(new Error('Not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
}));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/stress', stressRoutes);
app.use('/api/user', deviceRoutes);

// Health Check Route
app.get('/', (req, res) => {
    res.send('Cognify Backend is running successfully!');
});

// Database Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.error('MongoDB Connection Error:', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log('Server running on port ' + PORT));
