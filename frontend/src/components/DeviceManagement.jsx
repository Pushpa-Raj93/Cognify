import { useState, useEffect } from 'react';
import axios from 'axios';
import { Smartphone, Tablet, Monitor, Laptop, Trash2, Star, LogOut } from 'lucide-react';

const API_URL = `${import.meta.env.VITE_API_URL}/api`;

const DeviceManagement = () => {
    const [devices, setDevices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [primaryDevice, setPrimaryDevice] = useState('');
    const token = localStorage.getItem('token');

    useEffect(() => {
        fetchDevices();
    }, []);

    const fetchDevices = async () => {
        try {
            const response = await axios.get(`${API_URL}/user/devices`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setDevices(response.data.devices);
            const primary = response.data.devices.find(d => d.isActive)?.deviceId;
            setPrimaryDevice(primary);
        } catch (err) {
            setError('Failed to load devices');
        } finally {
            setLoading(false);
        }
    };

    const removeDevice = async (deviceId) => {
        if (!confirm('Remove this device?')) return;
        try {
            await axios.post(`${API_URL}/user/devices/remove`, { deviceId }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setDevices(devices.filter(d => d.deviceId !== deviceId));
        } catch (err) {
            setError('Failed to remove device');
        }
    };

    const setPrimary = async (deviceId) => {
        try {
            await axios.post(`${API_URL}/user/devices/primary`, { deviceId }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setPrimaryDevice(deviceId);
        } catch (err) {
            setError('Failed to set primary device');
        }
    };

    const logoutFromDevice = async (deviceId) => {
        if (!confirm('Logout from this device?')) return;
        try {
            await axios.post(`${API_URL}/user/devices/logout-device`, { deviceId }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchDevices();
        } catch (err) {
            setError('Failed to logout from device');
        }
    };

    const getDeviceIcon = (type) => {
        switch (type) {
            case 'mobile': return <Smartphone className="w-6 h-6" />;
            case 'tablet': return <Tablet className="w-6 h-6" />;
            case 'laptop': return <Laptop className="w-6 h-6" />;
            default: return <Monitor className="w-6 h-6" />;
        }
    };

    if (loading) return <div className="p-4">Loading devices...</div>;

    return (
        <div className="bg-white rounded-lg shadow p-6 max-w-2xl">
            <h2 className="text-2xl font-bold mb-6">My Devices</h2>

            {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">{error}</div>}

            <div className="space-y-4">
                {devices.map(device => (
                    <div key={device.deviceId} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                        <div className="flex items-start justify-between">
                            <div className="flex items-start gap-4 flex-1">
                                <div className="text-blue-600 mt-1">
                                    {getDeviceIcon(device.deviceType)}
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <h3 className="font-semibold">{device.deviceName}</h3>
                                        {primaryDevice === device.deviceId && (
                                            <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">Primary</span>
                                        )}
                                        {device.isActive && (
                                            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">Active</span>
                                        )}
                                    </div>
                                    <p className="text-sm text-gray-600 mt-1">
                                        {device.browser} on {device.os}
                                    </p>
                                    <p className="text-xs text-gray-500 mt-1">
                                        IP: {device.ipAddress}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        Last login: {new Date(device.lastLogin).toLocaleString()}
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-2 ml-4">
                                {primaryDevice !== device.deviceId && (
                                    <button
                                        onClick={() => setPrimary(device.deviceId)}
                                        className="p-2 text-gray-400 hover:text-yellow-500 tooltip"
                                        title="Set as primary"
                                    >
                                        <Star className="w-5 h-5" />
                                    </button>
                                )}
                                <button
                                    onClick={() => logoutFromDevice(device.deviceId)}
                                    className="p-2 text-gray-400 hover:text-orange-500"
                                    title="Logout"
                                >
                                    <LogOut className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={() => removeDevice(device.deviceId)}
                                    className="p-2 text-gray-400 hover:text-red-500"
                                    title="Remove device"
                                >
                                    <Trash2 className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-700">
                    <strong>Total Devices:</strong> {devices.length}
                </p>
                <p className="text-sm text-gray-700 mt-2">
                    <strong>Active Devices:</strong> {devices.filter(d => d.isActive).length}
                </p>
            </div>
        </div>
    );
};

export default DeviceManagement;
