import { useEffect, useState } from 'react';
import axios from 'axios';
import {
    LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import {
    Activity, Moon, BookOpen, TrendingUp, AlertCircle, CheckCircle, Calendar, ArrowRight, Quote
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const QUOTES = [
    "The greatest weapon against stress is our ability to choose one thought over another.",
    "It’s not stress that kills us, it is our reaction to it.",
    "Calmness is the cradle of power.",
    "Breath is the power behind all things.",
    "Do what you can, with what you have, where you are."
];

const Dashboard = ({ user }) => {
    const [data, setData] = useState({ chartData: [], summary: {} });
    const [latestRec, setLatestRec] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quote, setQuote] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
        const fetchData = async () => {
            try {
                const token = localStorage.getItem('token');
                const config = { headers: { Authorization: `Bearer ${token}` } };

                const statsRes = await axios.get(`${import.meta.env.VITE_API_URL}/api/stress/stats`, config);
                setData(statsRes.data); // Now expects { chartData, summary }

                const recRes = await axios.get(`${import.meta.env.VITE_API_URL}/api/stress/recommendations/latest`, config);
                setLatestRec(recRes.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const chartData = data.chartData?.map(entry => ({
        date: new Date(entry.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
        stress: entry.stressScore,
        sleep: entry.sleepHours,
        study: entry.studyHours
    })) || [];

    const summary = data.summary || { avgStress: 0, avgSleep: 0, latestLevel: 'Low' };

    // Get color based on stress level
    const getLevelColor = (level) => {
        if (level === 'High') return 'var(--danger)';
        if (level === 'Moderate') return 'var(--warning)';
        return 'var(--success)';
    };

    const StatusCard = ({ title, value, subtext, icon: Icon, color, delay }) => (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.5 }}
            className="glass-panel"
            style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}
        >
            <div style={{ position: 'absolute', top: -10, right: -10, opacity: 0.1, transform: 'rotate(15deg)' }}>
                <Icon size={100} color={color} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{title}</h3>
                <div style={{ background: `${color}20`, padding: '8px', borderRadius: '12px' }}>
                    <Icon size={24} color={color} />
                </div>
            </div>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--text-main)' }}>
                {value}
            </div>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                {subtext}
            </div>
        </motion.div>
    );

    if (loading) return <div className="flex-center" style={{ height: '100%' }}>Loading analytics...</div>;

    return (
        <div className="container">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}
            >
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', color: 'var(--accent)', opacity: 0.9 }}>
                        <Quote size={16} style={{ transform: 'scaleX(-1)' }} />
                        <span style={{ fontSize: '0.9rem', fontStyle: 'italic' }}>"{quote}"</span>
                    </div>
                    <h1 className="text-gradient" style={{ margin: 0, fontSize: '2.5rem' }}>Dashboard</h1>
                    <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Welcome back, {user.name}. Here's your wellness overview.</p>
                </div>
                <button className="btn-primary" onClick={() => navigate('/add-entry')} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Activity size={18} /> Check-In Now
                </button>
            </motion.div>

            {/* Summary Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <StatusCard
                    title="Current Stress"
                    value={summary.latestLevel}
                    subtext={`Score: ${summary.latestStress}/100`}
                    icon={Activity}
                    color={getLevelColor(summary.latestLevel)}
                    delay={0.1}
                />
                <StatusCard
                    title="7-Day Avg Sleep"
                    value={`${summary.avgSleep} hrs`}
                    subtext={summary.avgSleep < 7 ? "Below recommended" : "Healthy range"}
                    icon={Moon}
                    color="#6366f1"
                    delay={0.2}
                />
                <StatusCard
                    title="Exam Readiness"
                    value={summary.examProximity ? `${summary.examProximity} Days` : "No Exam"}
                    subtext="Prepare proactively"
                    icon={BookOpen}
                    color="#22d3ee"
                    delay={0.3}
                />
                <StatusCard
                    title="Study Consistency"
                    value={`${summary.avgStudy} hrs`}
                    subtext="Daily average (7d)"
                    icon={TrendingUp}
                    color="#ec4899"
                    delay={0.4}
                />
            </div>

            {/* Charts Area */}
            <div className="grid-cols-2" style={{ marginBottom: '2rem' }}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="glass-panel"
                    style={{ padding: '1.5rem', height: '400px', display: 'flex', flexDirection: 'column' }}
                >
                    <div style={{ marginBottom: '1.5rem' }}>
                        <h3 style={{ margin: 0 }}>Stress vs Sleep Trends</h3>
                        <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>Correlation between rest hours and stress levels</p>
                    </div>
                    <div style={{ flex: 1, width: '100%', minHeight: 0 }}>
                        <ResponsiveContainer>
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id="colorStress" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#ec4899" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorSleep" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="date" stroke="#64748b" tick={{ fontSize: 12 }} />
                                <YAxis stroke="#64748b" tick={{ fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.5)' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Legend />
                                <Area type="monotone" dataKey="stress" name="Stress Score" stroke="#ec4899" fillOpacity={1} fill="url(#colorStress)" strokeWidth={2} />
                                <Area type="monotone" dataKey="sleep" name="Sleep (hrs)" stroke="#6366f1" fillOpacity={1} fill="url(#colorSleep)" strokeWidth={2} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 }}
                    className="glass-panel"
                    style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}
                >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3 style={{ margin: 0 }}>Latest Insights</h3>
                        <div onClick={() => navigate('/recommendations')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--accent)', fontSize: '0.9rem' }}>
                            View Plan <ArrowRight size={14} />
                        </div>
                    </div>

                    {latestRec && latestRec.suggestions && latestRec.suggestions.length > 0 ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', overflowY: 'auto' }}>
                            {latestRec.suggestions.slice(0, 3).map((rec, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ x: 20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.7 + (idx * 0.1) }}
                                    style={{
                                        background: 'rgba(255,255,255,0.03)',
                                        padding: '1rem',
                                        borderRadius: '12px',
                                        border: '1px solid rgba(255,255,255,0.05)',
                                        display: 'flex',
                                        gap: '1rem'
                                    }}
                                >
                                    <div style={{ marginTop: '4px' }}>
                                        {rec.category === 'Emergency' ? <AlertCircle color="var(--danger)" /> : <CheckCircle color="var(--success)" />}
                                    </div>
                                    <div>
                                        <h4 style={{ margin: '0 0 4px 0', fontSize: '1rem' }}>{rec.title}</h4>
                                        <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>{rec.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex-center" style={{ flex: 1, flexDirection: 'column', textAlign: 'center', opacity: 0.6 }}>
                            <Calendar size={48} style={{ marginBottom: '1rem' }} />
                            <p>No enough data. Complete a check-in!</p>
                        </div>
                    )}
                </motion.div>
            </div>
        </div>
    );
};

export default Dashboard;
