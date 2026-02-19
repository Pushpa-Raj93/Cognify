import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Register = ({ setUser }) => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'student', deviceName: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/register`, formData);
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.result));
            localStorage.setItem('deviceId', res.data.deviceId);
            setUser(res.data.result);
            navigate('/');
        } catch (err) {
            console.error("Registration Error Details:", err);
            const errorMessage = err.response?.data?.message || err.message || 'Registration failed';
            setError(`Error: ${errorMessage}. Check console for details.`);
        }
    };

    return (
        <div className="flex-center" style={{ height: '100vh' }}>
            <div className="glass-panel" style={{ padding: '3rem', width: '400px' }}>
                <h1 className="text-gradient" style={{ textAlign: 'center', marginBottom: '2rem' }}>Get Started</h1>
                {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Device Name (e.g., My Laptop)"
                        value={formData.deviceName}
                        onChange={(e) => setFormData({ ...formData, deviceName: e.target.value })}
                    />
                    <button type="submit" className="btn-primary" style={{ width: '100%' }}>Create Account</button>
                </form>
                <div style={{ marginTop: '1rem', textAlign: 'center' }}>
                    <small>Already have an account? <Link to="/login" style={{ color: 'var(--accent)' }}>Login</Link></small>
                </div>
            </div>
        </div>
    );
};

export default Register;
