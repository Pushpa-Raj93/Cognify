const User = require('../models/User');

// Get all devices for a user
exports.getDevices = async(req, res) => {
    try {
        const userId = req.user.id; // From auth middleware
        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        res.status(200).json({ devices: user.devices });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching devices', error: error.message });
    }
};

// Remove a device
exports.removeDevice = async(req, res) => {
    try {
        const userId = req.user.id;
        const { deviceId } = req.body;

        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        // Remove device from array
        user.devices = user.devices.filter(d => d.deviceId !== deviceId);
        await user.save();

        res.status(200).json({ message: 'Device removed successfully', devices: user.devices });
    } catch (error) {
        res.status(500).json({ message: 'Error removing device', error: error.message });
    }
};

// Rename a device
exports.renameDevice = async(req, res) => {
    try {
        const userId = req.user.id;
        const { deviceId, deviceName } = req.body;

        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        const device = user.devices.find(d => d.deviceId === deviceId);
        if (!device) return res.status(404).json({ message: 'Device not found' });

        device.deviceName = deviceName;
        await user.save();

        res.status(200).json({ message: 'Device renamed successfully', devices: user.devices });
    } catch (error) {
        res.status(500).json({ message: 'Error renaming device', error: error.message });
    }
};

// Set primary device
exports.setPrimaryDevice = async(req, res) => {
    try {
        const userId = req.user.id;
        const { deviceId } = req.body;

        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        const device = user.devices.find(d => d.deviceId === deviceId);
        if (!device) return res.status(404).json({ message: 'Device not found' });

        user.primaryDevice = deviceId;
        await user.save();

        res.status(200).json({ message: 'Primary device updated', primaryDevice: deviceId });
    } catch (error) {
        res.status(500).json({ message: 'Error updating primary device', error: error.message });
    }
};

// Logout from a specific device
exports.logoutFromDevice = async(req, res) => {
    try {
        const userId = req.user.id;
        const { deviceId } = req.body;

        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        const device = user.devices.find(d => d.deviceId === deviceId);
        if (device) {
            device.isActive = false;
        }
        await user.save();

        res.status(200).json({ message: 'Logged out from device successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error logging out', error: error.message });
    }
};

// Logout from all devices except current
exports.logoutFromOtherDevices = async(req, res) => {
    try {
        const userId = req.user.id;
        const { currentDeviceId } = req.body;

        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        user.devices.forEach(device => {
            if (device.deviceId !== currentDeviceId) {
                device.isActive = false;
            }
        });
        await user.save();

        res.status(200).json({ message: 'Logged out from all other devices' });
    } catch (error) {
        res.status(500).json({ message: 'Error logging out', error: error.message });
    }
};
