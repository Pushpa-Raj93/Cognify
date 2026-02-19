import { useEffect, useState } from 'react';
import axios from 'axios';

const Recommendations = () => {
    const [latestRec, setLatestRec] = useState(null);

    useEffect(() => {
        const fetchRec = async () => {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };
            try {
                const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/stress/recommendations/latest`, config);
                setLatestRec(res.data);
            } catch (err) {
                console.log(err);
            }
        };
        fetchRec();
    }, []);

    const generateSchedule = () => {
        // Simple mock schedule generator
        // In a real app this would use the stress data to insert more breaks
        return [
            { time: '09:00 AM', activity: 'Deep Work Block (90m)', type: 'work' },
            { time: '10:30 AM', activity: 'Active Break (15m)', type: 'break' },
            { time: '10:45 AM', activity: 'Review Session', type: 'work' },
            { time: '01:00 PM', activity: 'Lunch & Relax', type: 'break' },
            { time: '02:00 PM', activity: 'Assignment Work', type: 'work' },
            { time: '04:00 PM', activity: 'Walk / Exercise', type: 'break' },
            { time: '06:00 PM', activity: 'Light Review', type: 'work' },
            { time: '09:00 PM', activity: 'Wind Down (No Screens)', type: 'break' }
        ];
    };

    const schedule = generateSchedule();

    return (
        <div className="container">
            <h1 className="text-gradient">Personalized Guidance</h1>

            {latestRec ? (
                <>
                    <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
                        <h2>Action Plan</h2>
                        <div style={{ display: 'grid', gap: '1rem' }}>
                            {latestRec.suggestions.map((rec, i) => (
                                <div key={i} style={{
                                    borderLeft: `4px solid ${i === 0 ? 'var(--primary)' : 'var(--secondary)'}`,
                                    paddingLeft: '1rem',
                                    background: 'rgba(255,255,255,0.03)',
                                    padding: '1rem',
                                    borderRadius: '0 8px 8px 0'
                                }}>
                                    <h3 style={{ marginTop: 0 }}>{rec.title}</h3>
                                    <p>{rec.description}</p>
                                    <small className="text-muted" style={{ display: 'block', marginTop: '0.5rem' }}>Analysis: {rec.reason}</small>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="glass-panel" style={{ padding: '2rem' }}>
                        <h2>Suggested Schedule</h2>
                        <p className="text-muted">Based on your current stress levels, here is an optimized routine:</p>
                        <div style={{ display: 'grid', gap: '0.5rem' }}>
                            {schedule.map((slot, i) => (
                                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.8rem', borderBottom: '1px solid var(--glass-border)' }}>
                                    <span style={{ color: 'var(--accent)', fontWeight: 'bold', width: '100px' }}>{slot.time}</span>
                                    <span style={{ flex: 1 }}>{slot.activity}</span>
                                    <span style={{
                                        opacity: 0.8,
                                        color: slot.type === 'break' ? 'var(--success)' : 'var(--text-muted)'
                                    }}>{slot.type.toUpperCase()}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </>
            ) : (
                <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
                    <p>No enough data to generate recommendations.</p>
                    <p className="text-muted">Please complete your daily check-in first.</p>
                </div>
            )}
        </div>
    );
};

export default Recommendations;
