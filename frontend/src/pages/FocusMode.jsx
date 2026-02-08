import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, CheckCircle, Plus, X } from 'lucide-react';

const FocusMode = () => {
    const [timeLeft, setTimeLeft] = useState(25 * 60);
    const [isActive, setIsActive] = useState(false);
    const [mode, setMode] = useState('focus'); // 'focus' | 'break'
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState('');

    useEffect(() => {
        let interval = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft(timeLeft - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
            // Play sound or alert here in real app
            alert(mode === 'focus' ? "Focus session complete! Take a break." : "Break over! Back to work.");
            if (mode === 'focus') {
                setMode('break');
                setTimeLeft(5 * 60);
            } else {
                setMode('focus');
                setTimeLeft(25 * 60);
            }
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft, mode]);

    const toggleTimer = () => setIsActive(!isActive);
    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(mode === 'focus' ? 25 * 60 : 5 * 60);
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const addTask = (e) => {
        e.preventDefault();
        if (!newTask.trim()) return;
        setTasks([...tasks, { id: Date.now(), text: newTask, completed: false }]);
        setNewTask('');
    };

    const toggleTask = (id) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const removeTask = (id) => {
        setTasks(tasks.filter(t => t.id !== id));
    };

    return (
        <div className="container" style={{ maxWidth: '800px' }}>
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ textAlign: 'center', marginBottom: '3rem' }}
            >
                <div style={{
                    display: 'inline-block',
                    padding: '0.5rem 1.5rem',
                    borderRadius: '20px',
                    background: mode === 'focus' ? 'rgba(236, 72, 153, 0.2)' : 'rgba(16, 185, 129, 0.2)',
                    color: mode === 'focus' ? '#ec4899' : '#10b981',
                    marginBottom: '1rem',
                    fontWeight: 'bold',
                    border: `1px solid ${mode === 'focus' ? '#ec4899' : '#10b981'}`
                }}>
                    {mode === 'focus' ? '🔥 Deep Focus Mode' : '☕ Break Time'}
                </div>
                <h1 className="text-gradient" style={{ fontSize: '6rem', margin: '1rem 0', fontFamily: 'monospace' }}>
                    {formatTime(timeLeft)}
                </h1>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem' }}>
                    <button onClick={toggleTimer} className="btn-primary" style={{ minWidth: '120px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', fontSize: '1.2rem' }}>
                        {isActive ? <><Pause /> Pause</> : <><Play /> Start</>}
                    </button>
                    <button onClick={resetTimer} className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <RotateCcw /> Reset
                    </button>
                </div>
            </motion.div>

            <div className="glass-panel" style={{ padding: '2rem' }}>
                <h3 style={{ marginTop: 0 }}>Session Goals</h3>
                <form onSubmit={addTask} style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                    <input
                        type="text"
                        value={newTask}
                        onChange={(e) => setNewTask(e.target.value)}
                        placeholder="What are you working on?"
                        className="input-field"
                        style={{ flex: 1 }}
                    />
                    <button type="submit" className="btn-secondary">
                        <Plus size={20} />
                    </button>
                </form>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                    {tasks.map(task => (
                        <motion.div
                            key={task.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            style={{
                                display: 'flex', alignItems: 'center', gap: '1rem',
                                padding: '1rem',
                                background: 'rgba(255,255,255,0.03)',
                                borderRadius: '8px',
                                textDecoration: task.completed ? 'line-through' : 'none',
                                color: task.completed ? 'var(--text-muted)' : 'inherit'
                            }}
                        >
                            <button
                                onClick={() => toggleTask(task.id)}
                                style={{
                                    background: 'none', border: 'none', cursor: 'pointer',
                                    color: task.completed ? 'var(--success)' : 'var(--text-muted)'
                                }}
                            >
                                <CheckCircle size={24} />
                            </button>
                            <span style={{ flex: 1 }}>{task.text}</span>
                            <button
                                onClick={() => removeTask(task.id)}
                                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', opacity: 0.5 }}
                            >
                                <X size={18} />
                            </button>
                        </motion.div>
                    ))}
                    {tasks.length === 0 && (
                        <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                            Add a task to stay focused!
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FocusMode;
