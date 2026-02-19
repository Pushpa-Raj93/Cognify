import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddEntry = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        studyHours: '',
        sleepHours: '',
        workload: 'medium',
        examProximity: '',
        mood: 3,
        note: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };
            await axios.post(`${import.meta.env.VITE_API_URL}/api/stress/entry`, formData, config);
            navigate('/');
        } catch (err) {
            console.error(err);
            alert('Error submitting entry');
        }
    };

    return (
        <div className="container" style={{ maxWidth: '600px' }}>
            <div className="glass-panel" style={{ padding: '2rem' }}>
                <h2 className="text-gradient">Daily Check-in</h2>
                <form onSubmit={handleSubmit}>
                    <label>Study Hours Today</label>
                    <input type="number" step="0.5" required value={formData.studyHours} onChange={e => setFormData({ ...formData, studyHours: e.target.value })} />

                    <label>Sleep Duration (Last Night)</label>
                    <input type="number" step="0.5" required value={formData.sleepHours} onChange={e => setFormData({ ...formData, sleepHours: e.target.value })} />

                    <label>Current Workload Intensity</label>
                    <select value={formData.workload} onChange={e => setFormData({ ...formData, workload: e.target.value })}>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>

                    <label>Days until next major Exam</label>
                    <input type="number" required value={formData.examProximity} onChange={e => setFormData({ ...formData, examProximity: e.target.value })} />

                    <label>Mood Scale (1 = Stressed, 5 = Great)</label>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', gap: '10px' }}>
                        {[1, 2, 3, 4, 5].map(num => (
                            <button
                                key={num}
                                type="button"
                                className={`btn ${formData.mood == num ? 'btn-primary' : 'btn-outline'}`}
                                onClick={() => setFormData({ ...formData, mood: num })}
                                style={{ flex: 1 }}
                            >
                                {num}
                            </button>
                        ))}
                    </div>

                    <label>Personal Note (Optional)</label>
                    <textarea rows="3" value={formData.note} onChange={e => setFormData({ ...formData, note: e.target.value })} />

                    <button type="submit" className="btn-primary" style={{ width: '100%' }}>Analyze & Save</button>
                </form>
            </div>
        </div>
    );
};

export default AddEntry;
