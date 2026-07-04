import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { User, Mail, Award, Star, Zap, Shield, Smile, TrendingUp, Calendar, Smartphone, Moon, Activity } from 'lucide-react';
import DeviceManagement from '../components/DeviceManagement';

const Profile = ({ user }) => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('profile');

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const token = localStorage.getItem('token');
                const config = { headers: { Authorization: `Bearer ${token}` } };
                const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/stress/stats`, config);
                setStats(res.data);
            } catch (err) {
                console.error("Error fetching stats for profile", err);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    // Calculate Badges based on stats
    const getBadges = (data) => {
        const badges = [];
        if (!data || !data.summary) return badges;

        const { latestLevel, avgStress, avgSleep } = data.summary;
        const entryCount = data.chartData?.length || 0;

        // Badge 1: Zen Master (Low Stress)
        if (latestLevel === 'Low') {
            badges.push({
                title: "Zen Master",
                desc: "Maintained Low Stress recently",
                icon: Smile,
                color: "#10b981"
            });
        }

        // Badge 2: Sleep Guardian (Good Sleep)
        if (parseFloat(avgSleep) >= 7) {
            badges.push({
                title: "Sleep Guardian",
                desc: "Averaging 7+ hours of sleep",
                icon: Shield,
                color: "#6366f1"
            });
        }

        // Badge 3: Consistent Logger (Data exists)
        if (entryCount > 0) {
            badges.push({
                title: "Journey Started",
                desc: "Took the first step to wellness",
                icon: Star,
                color: "#f59e0b"
            });
        }

        // Streak badge
        if (entryCount >= 3) {
            badges.push({
                title: "Consistency King",
                desc: `${entryCount} Entries Logged`,
                icon: Zap,
                color: "#ec4899"
            });
        }

        return badges;
    };

    const badges = loading ? [] : getBadges(stats);

    if (loading) return <div className="flex-center" style={{ height: '100%' }}>Loading Profile...</div>;

    return (
        <div className="container">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ textAlign: 'center', marginBottom: '3rem' }}
            >
                <div style={{
                    width: 100, height: 100,
                    borderRadius: '50%',
                    background: 'linear-gradient(45deg, var(--primary), var(--secondary))',
                    margin: '0 auto 1.5rem',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '2.5rem', fontWeight: 'bold', color: 'white'
                }}>
                    {user.name.charAt(0).toUpperCase()}
                </div>
                <h1 className="text-gradient" style={{ margin: 0, fontSize: '2rem' }}>{user.name}</h1>
                <p style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                    <Mail size={16} /> {user.email}
                </p>
            </motion.div>

            {/* Tab Navigation */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', justifyContent: 'center' }}>
                <button
                    onClick={() => setActiveTab('profile')}
                    style={{
                        padding: '0.75rem 1.5rem',
                        border: 'none',
                        borderRadius: '8px',
                        background: activeTab === 'profile' ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                        color: activeTab === 'profile' ? 'white' : 'var(--text-muted)',
                        cursor: 'pointer',
                        fontWeight: 'bold'
                    }}
                >
                    Profile
                </button>
                <button
                    onClick={() => setActiveTab('devices')}
                    style={{
                        padding: '0.75rem 1.5rem',
                        border: 'none',
                        borderRadius: '8px',
                        background: activeTab === 'devices' ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                        color: activeTab === 'devices' ? 'white' : 'var(--text-muted)',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}
                >
                    <Smartphone size={18} /> Your Devices
                </button>
            </div>

            {/* Profile Tab */}
            {activeTab === 'profile' && (
                <div className="grid-cols-2">
                    {/* Stats Summary */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="glass-panel"
                        style={{ padding: '2rem' }}
                    >
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: 0 }}>
                            <TrendingUp size={20} color="var(--accent)" /> Wellness Stats
                        </h3>
                        <div style={{ display: 'grid', gap: '1.5rem', marginTop: '1.5rem' }}>
                            <StatRow label="Average Sleep" value={`${stats?.summary?.avgSleep || 0} hrs`} icon={Moon} />
                            <StatRow label="Average Stress" value={`${stats?.summary?.avgStress || 0}/100`} icon={Activity} />
                            <StatRow label="Total Entries" value={stats?.chartData?.length || 0} icon={Calendar} />
                        </div>
                    </motion.div>

                    {/* Badges / Achievements */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="glass-panel"
                        style={{ padding: '2rem' }}
                    >
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: 0 }}>
                            <Award color="#f59e0b" /> Achievements
                        </h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem', marginTop: '1.5rem' }}>
                            {badges.map((badge, idx) => (
                                <div key={idx} style={{
                                    display: 'flex', alignItems: 'center', gap: '1rem',
                                    padding: '1rem',
                                    background: 'rgba(255,255,255,0.03)',
                                    borderRadius: '12px',
                                    border: `1px solid ${badge.color}40`
                                }}>
                                    <div style={{
                                        padding: '10px', borderRadius: '50%',
                                        background: `${badge.color}20`,
                                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                                    }}>
                                        <badge.icon size={24} color={badge.color} />
                                    </div>
                                    <div>
                                        <h4 style={{ margin: 0 }}>{badge.title}</h4>
                                        <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>{badge.desc}</p>
                                    </div>
                                </div>
                            ))}
                            {badges.length === 0 && <p style={{ color: 'var(--text-muted)' }}>Start logging to earn badges!</p>}
                        </div>
                    </motion.div>
                </div>
            )}

            {/* Devices Tab */}
            {activeTab === 'devices' && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <DeviceManagement />
                </motion.div>
            )}
        </div>
    );
};

// Helper component
const StatRow = ({ label, value, icon: Icon }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-muted)' }}>
            <Icon size={18} /> {label}
        </div>
        <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{value}</span>
    </div>
);

export default Profile;
