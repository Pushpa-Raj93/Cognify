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
        const iconStyle = { width: 24, height: 24 };
        switch (type) {
            case 'mobile': return <Smartphone style={iconStyle} />;
            case 'tablet': return <Tablet style={iconStyle} />;
            case 'laptop': return <Laptop style={iconStyle} />;
            default: return <Monitor style={iconStyle} />;
        }
    };

    if (loading) return <div className="flex-center" style={{ padding: '2rem' }}>Loading devices...</div>;

    return (
        <div className="glass-panel" style={{ padding: '2rem', maxWidth: '700px', margin: '0 auto' }}>
            <h2 style={{ marginTop: 0, marginBottom: '1.5rem' }}>My Devices</h2>

            {error && (
                <div style={{
                    background: 'rgba(239, 68, 68, 0.15)',
                    border: '1px solid rgba(239, 68, 68, 0.4)',
                    color: 'var(--danger)',
                    padding: '0.75rem 1rem',
                    borderRadius: '8px',
                    marginBottom: '1rem'
                }}>
                    {error}
                </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {devices.map(device => (
                    <div key={device.deviceId} style={{
                        border: '1px solid var(--glass-border)',
                        borderRadius: '12px',
                        padding: '1.25rem',
                        background: 'rgba(255,255,255,0.03)',
                        transition: 'all 0.2s',
                    }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', flex: 1 }}>
                                <div style={{ color: 'var(--primary)', marginTop: '4px' }}>
                                    {getDeviceIcon(device.deviceType)}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                                        <h3 style={{ margin: 0, fontWeight: 600, fontSize: '1rem' }}>{device.deviceName}</h3>
                                        {primaryDevice === device.deviceId && (
                                            <span style={{
                                                background: 'rgba(16, 185, 129, 0.2)',
                                                color: 'var(--success)',
                                                fontSize: '0.75rem',
                                                padding: '2px 8px',
                                                borderRadius: '4px'
                                            }}>Primary</span>
                                        )}
                                        {device.isActive && (
                                            <span style={{
                                                background: 'rgba(99, 102, 241, 0.2)',
                                                color: 'var(--primary)',
                                                fontSize: '0.75rem',
                                                padding: '2px 8px',
                                                borderRadius: '4px'
                                            }}>Active</span>
                                        )}
                                    </div>
                                    <p style={{ margin: '4px 0 0', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                                        {device.browser} on {device.os}
                                    </p>
                                    <p style={{ margin: '2px 0 0', fontSize: '0.8rem', color: 'var(--text-muted)', opacity: 0.7 }}>
                                        IP: {device.ipAddress}
                                    </p>
                                    <p style={{ margin: '2px 0 0', fontSize: '0.8rem', color: 'var(--text-muted)', opacity: 0.7 }}>
                                        Last login: {new Date(device.lastLogin).toLocaleString()}
                                    </p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '0.5rem', marginLeft: '1rem' }}>
                                {primaryDevice !== device.deviceId && (
                                    <button
                                        onClick={() => setPrimary(device.deviceId)}
                                        title="Set as primary"
                                        style={{
                                            background: 'none', border: 'none', cursor: 'pointer',
                                            color: 'var(--text-muted)', padding: '6px',
                                            borderRadius: '6px', transition: 'color 0.2s'
                                        }}
                                        onMouseEnter={(e) => e.target.style.color = '#f59e0b'}
                                        onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
                                    >
                                        <Star size={20} />
                                    </button>
                                )}
                                <button
                                    onClick={() => logoutFromDevice(device.deviceId)}
                                    title="Logout"
                                    style={{
                                        background: 'none', border: 'none', cursor: 'pointer',
                                        color: 'var(--text-muted)', padding: '6px',
                                        borderRadius: '6px', transition: 'color 0.2s'
                                    }}
                                    onMouseEnter={(e) => e.target.style.color = '#f97316'}
                                    onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
                                >
                                    <LogOut size={20} />
                                </button>
                                <button
                                    onClick={() => removeDevice(device.deviceId)}
                                    title="Remove device"
                                    style={{
                                        background: 'none', border: 'none', cursor: 'pointer',
                                        color: 'var(--text-muted)', padding: '6px',
                                        borderRadius: '6px', transition: 'color 0.2s'
                                    }}
                                    onMouseEnter={(e) => e.target.style.color = 'var(--danger)'}
                                    onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
                                >
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div style={{
                marginTop: '1.5rem',
                padding: '1rem',
                background: 'rgba(99, 102, 241, 0.1)',
                borderRadius: '8px'
            }}>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    <strong style={{ color: 'var(--text-main)' }}>Total Devices:</strong> {devices.length}
                </p>
                <p style={{ margin: '0.5rem 0 0', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    <strong style={{ color: 'var(--text-main)' }}>Active Devices:</strong> {devices.filter(d => d.isActive).length}
                </p>
            </div>
        </div>
    );
};

export default DeviceManagement;
