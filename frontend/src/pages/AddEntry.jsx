import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Activity, Moon, BookOpen, BarChart2, Smile, FileText, CheckCircle, AlertTriangle, AlertCircle, ArrowRight, RefreshCw } from "lucide-react";

const MOOD_LABELS = { 1: "Stressed", 2: "Anxious", 3: "Okay", 4: "Good", 5: "Great" };
const MOOD_EMOJI  = { 1: "😫", 2: "😔", 3: "😐", 4: "😊", 5: "😄" };

const getLevelColor = (level) => {
    if (level === "High") return "#ef4444";
    if (level === "Moderate") return "#f59e0b";
    return "#22c55e";
};

const getCategoryColor = (cat) => {
    const map = { Relaxation: "#a78bfa", Sleep: "#6366f1", Study: "#22d3ee", Wellness: "#34d399", General: "#94a3b8" };
    return map[cat] || "#94a3b8";
};

const AddEntry = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ studyHours: "", sleepHours: "", workload: "medium", examProximity: "", mood: 3, note: "" });
    const [result, setResult]     = useState(null);
    const [loading, setLoading]   = useState(false);
    const [error, setError]       = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        try {
            const token = localStorage.getItem("token");
            const config = { headers: { Authorization: `Bearer ${token}` } };
            const payload = {
                ...formData,
                studyHours:    parseFloat(formData.studyHours),
                sleepHours:    parseFloat(formData.sleepHours),
                examProximity: parseInt(formData.examProximity, 10),
                mood:          Number(formData.mood)
            };
            const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/stress/entry`, payload, config);
            setResult(res.data);
        } catch (err) {
            const msg = err.response?.data?.message || err.message || "";
            if (err.code === "ERR_NETWORK" || msg.includes("ECONNREFUSED")) {
                setError("Cannot reach the backend. Make sure the backend server is running: cd backend && npm run dev");
            } else {
                setError(msg || "Submission failed. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setResult(null);
        setError("");
        setFormData({ studyHours: "", sleepHours: "", workload: "medium", examProximity: "", mood: 3, note: "" });
    };

    if (result) {
        const entry = result.entry;
        const recs  = result.recommendations?.suggestions || [];
        const level = entry.stressLevel;
        const lc    = getLevelColor(level);
        const LIcon = level === "High" ? AlertCircle : level === "Moderate" ? AlertTriangle : CheckCircle;

        return (
            <div className="container" style={{ maxWidth: "720px" }}>
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                    <div className="glass-panel" style={{ padding: "2rem", marginBottom: "1.5rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
                        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 50% 0%, ${lc}22 0%, transparent 70%)` }} />
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
                            <LIcon size={28} color={lc} />
                            <h1 className="text-gradient" style={{ margin: 0, fontSize: "2rem" }}>Analysis Complete</h1>
                        </div>
                        <p style={{ color: "var(--text-muted)", margin: "0 0 1.5rem" }}>Here is your stress profile for today</p>
                        <div style={{ display: "flex", justifyContent: "center", marginBottom: "1.5rem" }}>
                            <div style={{ width: "140px", height: "140px", borderRadius: "50%", border: `6px solid ${lc}`, background: `conic-gradient(${lc} ${entry.stressScore * 3.6}deg, rgba(255,255,255,0.05) 0deg)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: `0 0 40px ${lc}40` }}>
                                <span style={{ fontSize: "2.5rem", fontWeight: 800, color: lc }}>{entry.stressScore}</span>
                                <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>/ 100</span>
                            </div>
                        </div>
                        <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: `${lc}20`, border: `1px solid ${lc}50`, borderRadius: "999px", padding: "6px 20px", marginBottom: "1rem" }}>
                            <span style={{ fontSize: "1rem", fontWeight: 700, color: lc }}>{level} Stress</span>
                        </div>
                        {entry.detectedContext && (
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center", marginTop: "0.5rem" }}>
                                {entry.detectedContext.split(", ").map((ctx, i) => (
                                    <span key={i} style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "999px", padding: "4px 12px", fontSize: "0.8rem", color: "var(--text-muted)" }}>{ctx}</span>
                                ))}
                            </div>
                        )}
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1rem", marginBottom: "1.5rem" }}>
                        {[
                            { label: "Sleep",  value: `${entry.sleepHours} hrs`,  icon: Moon,     color: "#6366f1" },
                            { label: "Study",  value: `${entry.studyHours} hrs`,  icon: BookOpen, color: "#22d3ee" },
                            { label: "Mood",   value: `${MOOD_EMOJI[entry.mood]} ${MOOD_LABELS[entry.mood]}`, icon: Smile, color: "#ec4899" }
                        ].map(({ label, value, icon: Icon, color }) => (
                            <div key={label} className="glass-panel" style={{ padding: "1rem", textAlign: "center" }}>
                                <Icon size={20} color={color} style={{ marginBottom: "0.5rem" }} />
                                <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "1px" }}>{label}</div>
                                <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>{value}</div>
                            </div>
                        ))}
                    </div>

                    {recs.length > 0 && (
                        <div className="glass-panel" style={{ padding: "1.5rem", marginBottom: "1.5rem" }}>
                            <h3 style={{ margin: "0 0 1rem", display: "flex", alignItems: "center", gap: "8px" }}>
                                <BarChart2 size={20} color="var(--accent)" /> Personalized Recommendations
                            </h3>
                            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                                {recs.map((rec, i) => {
                                    const cc = getCategoryColor(rec.category);
                                    return (
                                        <motion.div key={i} initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.1 }}
                                            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderLeft: `4px solid ${cc}`, borderRadius: "10px", padding: "1rem" }}>
                                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
                                                <strong style={{ fontSize: "0.95rem" }}>{rec.title}</strong>
                                                <span style={{ background: `${cc}20`, color: cc, borderRadius: "999px", padding: "2px 10px", fontSize: "0.75rem", fontWeight: 600 }}>{rec.category}</span>
                                            </div>
                                            <p style={{ margin: "0 0 4px", fontSize: "0.875rem", color: "var(--text-muted)" }}>{rec.description}</p>
                                            <small style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.75rem" }}>{rec.reason}</small>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    <div style={{ display: "flex", gap: "1rem" }}>
                        <button onClick={handleReset} style={{ flex: 1, padding: "0.85rem", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: "12px", color: "var(--text-main)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", fontSize: "0.95rem", fontWeight: 600 }}>
                            <RefreshCw size={16} /> New Check-in
                        </button>
                        <button onClick={() => navigate("/dashboard")} className="btn-primary" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                            View Dashboard <ArrowRight size={16} />
                        </button>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="container" style={{ maxWidth: "620px" }}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <div style={{ marginBottom: "2rem" }}>
                    <h1 className="text-gradient" style={{ margin: "0 0 0.5rem" }}>Daily Check-in</h1>
                    <p style={{ color: "var(--text-muted)", margin: 0 }}>Fill in today's data and the engine will calculate your stress score instantly.</p>
                </div>

                {error && (
                    <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: "12px", padding: "1rem", marginBottom: "1.5rem", color: "#ef4444", fontSize: "0.9rem", display: "flex", gap: "8px", alignItems: "flex-start" }}>
                        <AlertCircle size={18} style={{ flexShrink: 0, marginTop: "1px" }} />
                        <span>{error}</span>
                    </div>
                )}

                <div className="glass-panel" style={{ padding: "2rem" }}>
                    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                            <div>
                                <label style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px", fontSize: "0.88rem", color: "var(--text-muted)" }}>
                                    <BookOpen size={14} color="#22d3ee" /> Study Hours Today
                                </label>
                                <input type="number" step="0.5" min="0" max="24" required placeholder="e.g. 6"
                                    value={formData.studyHours} onChange={e => setFormData({ ...formData, studyHours: e.target.value })} />
                            </div>
                            <div>
                                <label style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px", fontSize: "0.88rem", color: "var(--text-muted)" }}>
                                    <Moon size={14} color="#6366f1" /> Sleep Hours (Last Night)
                                </label>
                                <input type="number" step="0.5" min="0" max="24" required placeholder="e.g. 7"
                                    value={formData.sleepHours} onChange={e => setFormData({ ...formData, sleepHours: e.target.value })} />
                            </div>
                        </div>

                        <div>
                            <label style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px", fontSize: "0.88rem", color: "var(--text-muted)" }}>
                                <Activity size={14} color="#ec4899" /> Workload Intensity
                            </label>
                            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "0.5rem" }}>
                                {[{ val: "low", label: "Low", color: "#22c55e" }, { val: "medium", label: "Medium", color: "#f59e0b" }, { val: "high", label: "High", color: "#ef4444" }].map(({ val, label, color }) => (
                                    <button key={val} type="button" onClick={() => setFormData({ ...formData, workload: val })}
                                        style={{ padding: "0.65rem", borderRadius: "10px", border: `2px solid ${formData.workload === val ? color : "rgba(255,255,255,0.1)"}`, background: formData.workload === val ? `${color}18` : "transparent", color: formData.workload === val ? color : "var(--text-muted)", fontWeight: formData.workload === val ? 700 : 400, cursor: "pointer", fontSize: "0.9rem", transition: "all 0.2s" }}>
                                        {label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px", fontSize: "0.88rem", color: "var(--text-muted)" }}>
                                <BarChart2 size={14} color="#a78bfa" /> Days Until Next Major Exam
                            </label>
                            <input type="number" min="0" required placeholder="e.g. 7  (enter 30 if no exam soon)"
                                value={formData.examProximity} onChange={e => setFormData({ ...formData, examProximity: e.target.value })} />
                        </div>

                        <div>
                            <label style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px", fontSize: "0.88rem", color: "var(--text-muted)" }}>
                                <Smile size={14} color="#ec4899" /> How Are You Feeling?
                            </label>
                            <div style={{ display: "flex", gap: "0.5rem" }}>
                                {[1,2,3,4,5].map(num => (
                                    <button key={num} type="button" onClick={() => setFormData({ ...formData, mood: num })} title={MOOD_LABELS[num]}
                                        style={{ flex: 1, padding: "0.65rem 0", borderRadius: "10px", border: `2px solid ${formData.mood === num ? "var(--accent)" : "rgba(255,255,255,0.1)"}`, background: formData.mood === num ? "rgba(99,102,241,0.2)" : "transparent", color: formData.mood === num ? "var(--accent)" : "var(--text-muted)", fontWeight: formData.mood === num ? 700 : 400, cursor: "pointer", fontSize: "1.1rem", transition: "all 0.2s" }}>
                                        {MOOD_EMOJI[num]}
                                    </button>
                                ))}
                            </div>
                            <div style={{ textAlign: "center", marginTop: "6px", fontSize: "0.82rem", color: "var(--accent)" }}>
                                {MOOD_EMOJI[formData.mood]} {MOOD_LABELS[formData.mood]}
                            </div>
                        </div>

                        <div>
                            <label style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px", fontSize: "0.88rem", color: "var(--text-muted)" }}>
                                <FileText size={14} /> Personal Note (Optional)
                            </label>
                            <textarea rows="3" placeholder="Anything on your mind today..." value={formData.note}
                                onChange={e => setFormData({ ...formData, note: e.target.value })} style={{ resize: "vertical" }} />
                        </div>

                        <button type="submit" className="btn-primary" disabled={loading}
                            style={{ width: "100%", padding: "0.9rem", fontSize: "1rem", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", opacity: loading ? 0.7 : 1, cursor: loading ? "not-allowed" : "pointer" }}>
                            {loading
                                ? <><span>⟳</span> Analyzing...</>
                                : <><Activity size={18} /> Analyze My Stress</>}
                        </button>
                    </form>
                </div>
            </motion.div>
        </div>
    );
};

export default AddEntry;
