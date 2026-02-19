import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, BookOpen, Moon, Activity, Frown, Meh, Smile, Download } from 'lucide-react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

const History = () => {
    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const token = localStorage.getItem('token');
                const config = { headers: { Authorization: `Bearer ${token}` } };
                const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/stress/history`, config);
                setEntries(res.data);
            } catch (err) {
                console.error("Error fetching history", err);
            } finally {
                setLoading(false);
            }
        };
        fetchHistory();
    }, []);

    const getMoodIcon = (level) => {
        if (level >= 4) return <Smile color="var(--success)" />;
        if (level === 3) return <Meh color="var(--warning)" />;
        return <Frown color="var(--danger)" />;
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    };

    const downloadPDF = () => {
        const doc = new jsPDF();

        // Header
        doc.setFontSize(20);
        doc.setTextColor(99, 102, 241); // Primary color
        doc.text("Wellness Report", 14, 22);

        doc.setFontSize(11);
        doc.setTextColor(100);
        doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 30);

        // Table
        const tableColumn = ["Date", "Mood (1-5)", "Sleep (hrs)", "Study (hrs)", "Stress", "Note"];
        const tableRows = [];

        entries.forEach(entry => {
            const entryData = [
                new Date(entry.date).toLocaleDateString(),
                entry.mood,
                entry.sleepHours,
                entry.studyHours,
                `${entry.stressLevel} (${entry.stressScore})`,
                entry.note || ""
            ];
            tableRows.push(entryData);
        });

        doc.autoTable({
            head: [tableColumn],
            body: tableRows,
            startY: 40,
            theme: 'grid',
            headStyles: { fillColor: [99, 102, 241] },
            alternateRowStyles: { fillColor: [240, 240, 240] }
        });

        doc.save("cognify_wellness_report.pdf");
    };

    if (loading) return <div className="flex-center" style={{ height: '100%' }}>Loading History...</div>;

    return (
        <div className="container">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}
            >
                <div>
                    <h1 className="text-gradient" style={{ margin: 0, fontSize: '2.5rem' }}>Journal History</h1>
                    <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Track your journey and reflections over time.</p>
                </div>
                {entries.length > 0 && (
                    <button onClick={downloadPDF} className="btn-secondary" style={{ gap: '0.5rem' }}>
                        <Download size={18} /> Export Report
                    </button>
                )}
            </motion.div>

            {entries.length === 0 ? (
                <div style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '3rem' }}>
                    <BookOpen size={48} style={{ opacity: 0.5, marginBottom: '1rem' }} />
                    <p>No entries found. Start by adding a daily check-in!</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {entries.map((entry, idx) => (
                        <motion.div
                            key={entry._id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="glass-panel"
                            style={{ padding: '1.5rem', display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}
                        >
                            {/* Date Column */}
                            <div style={{ minWidth: '120px', display: 'flex', flexDirection: 'column', justifyContent: 'center', borderRight: '1px solid rgba(255,255,255,0.1)', paddingRight: '1rem' }}>
                                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Calendar size={14} />
                                    {new Date(entry.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                </div>
                                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                                    {new Date(entry.date).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                                </div>
                                <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    {getMoodIcon(entry.mood)}
                                    <span style={{ fontSize: '0.9rem' }}>Mood: {entry.mood}/5</span>
                                </div>
                            </div>

                            {/* Stats Column */}
                            <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '1rem' }}>
                                <StatItem icon={Moon} label="Sleep" value={`${entry.sleepHours} hrs`} color="#818cf8" />
                                <StatItem icon={BookOpen} label="Study" value={`${entry.studyHours} hrs`} color="#f472b6" />
                                <StatItem icon={Activity} label="Stress" value={entry.stressScore} color={entry.stressLevel === 'High' ? 'var(--danger)' : 'var(--success)'} />
                            </div>

                            {/* Note Column */}
                            <div style={{ flex: 2, minWidth: '250px', background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px' }}>
                                <h4 style={{ margin: '0 0 0.5rem 0', display: 'flex', justifyContent: 'space-between' }}>
                                    <span>Notes</span>
                                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 'normal' }}>
                                        Event: {entry.detectedContext || 'Normal Day'}
                                    </span>
                                </h4>
                                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.95rem', fontStyle: entry.note ? 'normal' : 'italic' }}>
                                    {entry.note || "No notes added for this session."}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
};

const StatItem = ({ icon: Icon, label, value, color }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
        <div style={{ padding: '8px', borderRadius: '8px', background: `${color}20` }}>
            <Icon size={18} color={color} />
        </div>
        <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{label}</div>
            <div style={{ fontWeight: 'bold' }}>{value}</div>
        </div>
    </div>
);

export default History;
