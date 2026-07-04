const mongoose = require('mongoose');

const DeviceSchema = new mongoose.Schema({
    deviceId: { type: String, unique: true, sparse: true },
    deviceName: String,
    deviceType: { type: String, enum: ['mobile', 'tablet', 'desktop', 'laptop'], default: 'desktop' },
    browser: String,
    os: String,
    ipAddress: String,
    lastLogin: { type: Date, default: Date.now },
    isActive: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now }
});

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['student', 'faculty', 'admin'], default: 'student' },
    devices: [DeviceSchema],
    primaryDevice: String,
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);
