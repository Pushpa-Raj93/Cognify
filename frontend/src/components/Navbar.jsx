import { Link, useNavigate } from 'react-router-dom';
import { Home, PlusCircle, Activity, LogOut, Wind, User, BookOpen, Info, Zap } from 'lucide-react';
import { useState } from 'react';
import BreathingModal from './BreathingModal';

const Navbar = ({ user, setUser }) => {
    const navigate = useNavigate();
    const [isBreathingOpen, setIsBreathingOpen] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        navigate('/login');
    };

    return (
        <>
            <BreathingModal isOpen={isBreathingOpen} onClose={() => setIsBreathingOpen(false)} />
            <nav className="glass-panel" style={{ margin: '1rem', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <h2 className="text-gradient" style={{ margin: 0, fontSize: '1.5rem', fontWeight: 'bold' }}>COGNIFY</h2>
                </div>
                <div style={{ display: 'flex', gap: '2rem' }}>
                    <Link to="/dashboard" style={{ color: 'white', textDecoration: 'none', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <Home size={20} /> Dashboard
                    </Link>
                    <Link to="/add-entry" style={{ color: 'white', textDecoration: 'none', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <PlusCircle size={20} /> Daily Check-in
                    </Link>
                    <Link to="/recommendations" style={{ color: 'white', textDecoration: 'none', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <Activity size={20} /> Latest Tips
                    </Link>
                    <Link to="/profile" style={{ color: 'white', textDecoration: 'none', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <User size={20} /> Profile
                    </Link>
                    <Link to="/history" style={{ color: 'white', textDecoration: 'none', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <BookOpen size={20} /> Journal
                    </Link>
                    <Link to="/resources" style={{ color: 'white', textDecoration: 'none', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <Info size={20} /> Resources
                    </Link>
                    <Link to="/focus" style={{ color: 'white', textDecoration: 'none', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <Zap size={20} /> Focus Mode
                    </Link>
                </div>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <button onClick={() => setIsBreathingOpen(true)} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                        <Wind size={16} /> Relax
                    </button>
                    <span style={{ color: 'var(--text-muted)' }}>Hi, {user.name}</span>
                    <button onClick={handleLogout} className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', borderRadius: '8px' }}>
                        <LogOut size={16} /> Logout
                    </button>
                </div>
            </nav>
        </>
    );
};

export default Navbar;
