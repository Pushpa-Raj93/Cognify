import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useState, useEffect } from 'react';

const BreathingModal = ({ isOpen, onClose }) => {
    const [phase, setPhase] = useState('Inhale'); // Inhale, Hold, Exhale

    useEffect(() => {
        if (!isOpen) return;

        let timer;
        const cycle = () => {
            setPhase('Inhale');
            timer = setTimeout(() => {
                setPhase('Hold');
                timer = setTimeout(() => {
                    setPhase('Exhale');
                    timer = setTimeout(() => {
                        cycle(); // Loop
                    }, 4000); // Exhale 4s
                }, 4000); // Hold 4s (using 4-4-4 box breathing for simplicity or 4-7-8)
            }, 4000); // Inhale 4s
        };
        cycle();
        return () => clearTimeout(timer);
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(15, 23, 42, 0.9)', backdropFilter: 'blur(8px)',
                    zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}
            >
                <div style={{ position: 'relative', textAlign: 'center' }}>
                    <button onClick={onClose} style={{ position: 'absolute', top: -40, right: 0, background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
                        <X size={32} />
                    </button>

                    <h2 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '3rem' }}>{phase}</h2>

                    <motion.div
                        animate={{
                            scale: phase === 'Inhale' ? 1.5 : (phase === 'Hold' ? 1.5 : 1),
                            opacity: phase === 'Hold' ? 0.8 : 1
                        }}
                        transition={{ duration: 4, ease: "easeInOut" }}
                        style={{
                            width: 200, height: 200,
                            borderRadius: '50%',
                            background: 'radial-gradient(circle, rgba(99,102,241,1) 0%, rgba(34,211,238,0) 70%)',
                            boxShadow: '0 0 50px rgba(99,102,241,0.5)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            margin: '0 auto'
                        }}
                    >
                        <div style={{ width: 180, height: 180, background: '#0f172a', borderRadius: '50%' }} />
                    </motion.div>

                    <p style={{ marginTop: '3rem', color: 'var(--text-muted)', maxWidth: '300px' }}>
                        Focus on your breath. Inhale deeply, hold, and release slowly.
                    </p>
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default BreathingModal;
