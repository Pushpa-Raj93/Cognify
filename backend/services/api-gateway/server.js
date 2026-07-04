require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();

// Middleware
app.use(cors());

// Service URLs from environment variables
const AUTH_SERVICE_URL = process.env.AUTH_SERVICE_URL || 'http://localhost:5001';
const WELLNESS_SERVICE_URL = process.env.WELLNESS_SERVICE_URL || 'http://localhost:5002';
const USER_SERVICE_URL = process.env.USER_SERVICE_URL || 'http://localhost:5003';

// ============================================================
// API Gateway Route Proxies
// All original frontend API paths remain exactly the same
// The proxy forwards the FULL original path to each service
// ============================================================

// Auth Service: /api/auth/* → Auth Service (port 5001)
// Using filter function to match paths and forward full URL
app.use(createProxyMiddleware({
    target: AUTH_SERVICE_URL,
    changeOrigin: true,
    pathFilter: '/api/auth',
    on: {
        error: (err, req, res) => {
            console.error('[Gateway] Auth Service Error:', err.message);
            res.status(503).json({ message: 'Auth Service is unavailable' });
        },
        proxyReq: (proxyReq, req) => {
            console.log(`[Gateway] → Auth: ${req.method} ${req.originalUrl}`);
        }
    }
}));

// Wellness Service: /api/stress/* → Wellness Service (port 5002)
app.use(createProxyMiddleware({
    target: WELLNESS_SERVICE_URL,
    changeOrigin: true,
    pathFilter: '/api/stress',
    on: {
        error: (err, req, res) => {
            console.error('[Gateway] Wellness Service Error:', err.message);
            res.status(503).json({ message: 'Wellness Service is unavailable' });
        },
        proxyReq: (proxyReq, req) => {
            console.log(`[Gateway] → Wellness: ${req.method} ${req.originalUrl}`);
        }
    }
}));

// User/Device Service: /api/user/* → User Service (port 5003)
app.use(createProxyMiddleware({
    target: USER_SERVICE_URL,
    changeOrigin: true,
    pathFilter: '/api/user',
    on: {
        error: (err, req, res) => {
            console.error('[Gateway] User Service Error:', err.message);
            res.status(503).json({ message: 'User Service is unavailable' });
        },
        proxyReq: (proxyReq, req) => {
            console.log(`[Gateway] → User: ${req.method} ${req.originalUrl}`);
        }
    }
}));

// Health Check Route
app.get('/', (req, res) => {
    res.json({
        message: 'Cognify API Gateway is running!',
        services: {
            auth: AUTH_SERVICE_URL,
            wellness: WELLNESS_SERVICE_URL,
            user: USER_SERVICE_URL
        }
    });
});

// Health check for all services
app.get('/health', async (req, res) => {
    const services = {
        gateway: 'UP',
        auth: 'UNKNOWN',
        wellness: 'UNKNOWN',
        user: 'UNKNOWN'
    };

    try {
        const http = require('http');

        const checkService = (url) => {
            return new Promise((resolve) => {
                const request = http.get(`${url}/health`, (response) => {
                    resolve(response.statusCode === 200 ? 'UP' : 'DOWN');
                });
                request.on('error', () => resolve('DOWN'));
                request.setTimeout(3000, () => {
                    request.destroy();
                    resolve('DOWN');
                });
            });
        };

        services.auth = await checkService(AUTH_SERVICE_URL);
        services.wellness = await checkService(WELLNESS_SERVICE_URL);
        services.user = await checkService(USER_SERVICE_URL);
    } catch (err) {
        console.error('Health check error:', err);
    }

    res.json({ status: 'API Gateway Running', services });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`\n🚀 API Gateway running on port ${PORT}`);
    console.log(`   ├── Auth Service    → ${AUTH_SERVICE_URL}`);
    console.log(`   ├── Wellness Service → ${WELLNESS_SERVICE_URL}`);
    console.log(`   └── User Service    → ${USER_SERVICE_URL}\n`);
});
