const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const UAParser = require('ua-parser-js');

// Helper to get device info from user agent
const getDeviceInfo = (userAgent, ipAddress) => {
    const parser = new UAParser(userAgent);
    const result = parser.getResult();

    return {
        deviceId: crypto.randomBytes(16).toString('hex'),
        browser: result.browser.name || 'Unknown',
        os: result.os.name || 'Unknown',
        deviceType: result.device.type || 'desktop',
        ipAddress: ipAddress
    };
};

exports.register = async(req, res) => {
    try {
        const { name, email, password, role, deviceName } = req.body;
        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ message: 'User already exists' });

        const hashedPassword = await bcrypt.hash(password, 12);

        // Get device info from request
        const userAgent = req.headers['user-agent'] || '';
        const ipAddress = req.ip || req.socket?.remoteAddress || '0.0.0.0';
        const deviceInfo = getDeviceInfo(userAgent, ipAddress);
        deviceInfo.deviceName = deviceName || `${deviceInfo.os} ${deviceInfo.browser}`;

        const newUser = await User.create({
            name,
            email,
            password: hashedPassword,
            role,
            devices: [deviceInfo],
            primaryDevice: deviceInfo.deviceId
        });

        const token = jwt.sign({ id: newUser._id, role: newUser.role, deviceId: deviceInfo.deviceId },
            process.env.JWT_SECRET, { expiresIn: '7d' }
        );

        res.status(201).json({
            result: {...newUser.toObject(), devices: newUser.devices },
            token,
            deviceId: deviceInfo.deviceId
        });
    } catch (error) {
        res.status(500).json({ message: 'Something went wrong', error: error.message });
    }
};

exports.login = async(req, res) => {
    try {
        const { email, password, deviceName } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: 'User not found' });

        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) return res.status(400).json({ message: 'Invalid credentials' });

        // Get device info
        const userAgent = req.headers['user-agent'] || '';
        const ipAddress = req.ip || req.socket?.remoteAddress || '0.0.0.0';
        const deviceInfo = getDeviceInfo(userAgent, ipAddress);
        deviceInfo.deviceName = deviceName || `${deviceInfo.os} ${deviceInfo.browser}`;

        // Check if device already exists
        let device = user.devices.find(d => d.ipAddress === ipAddress && d.browser === deviceInfo.browser);

        if (device) {
            // Update existing device
            device.lastLogin = new Date();
            device.isActive = true;
        } else {
            // Add new device
            user.devices.push(deviceInfo);
            device = deviceInfo;
        }

        await user.save();

        const token = jwt.sign({ id: user._id, role: user.role, deviceId: device.deviceId },
            process.env.JWT_SECRET, { expiresIn: '7d' }
        );

        res.status(200).json({
            result: {...user.toObject(), devices: user.devices },
            token,
            deviceId: device.deviceId
        });
    } catch (error) {
        res.status(500).json({ message: 'Something went wrong', error: error.message });
    }
};
