import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Activity, Shield, Zap, ArrowRight, Brain } from 'lucide-react';

const Landing = () => {
    return (
        <div className="container" style={{ padding: '0 2rem' }}>
            {/* Hero Section */}
            <section style={{
                minHeight: '90vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                position: 'relative'
            }}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    style={{
                        background: 'linear-gradient(135deg, var(--primary), var(--accent))',
                        padding: '20px',
                        borderRadius: '50%',
                        marginBottom: '2rem',
                        boxShadow: '0 0 50px rgba(99, 102, 241, 0.5)'
                    }}
                >
                    <Brain size={64} color="white" />
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-gradient"
                    style={{ fontSize: '4rem', marginBottom: '1rem', lineHeight: 1.1 }}
                >
                    Master Your Mind.<br />Unleash Potential.
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '600px', marginBottom: '3rem' }}
                >
                    Cognify acts as your intelligent wellness companion, tracking detailed stress levels, optimizing sleep patterns, and boosting study focus through advanced analytics.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    style={{ display: 'flex', gap: '1.5rem' }}
                >
                    <Link to="/register" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', fontSize: '1.1rem' }}>
                        Get Started <ArrowRight size={20} />
                    </Link>
                    <Link to="/login" className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', fontSize: '1.1rem', padding: '0.8rem 2rem' }}>
                        Login
                    </Link>
                </motion.div>
            </section>

            {/* Features Preview */}
            <section style={{ padding: '4rem 0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                <FeatureCard
                    icon={Activity}
                    title="Smart Tracking"
                    desc="Log mood, sleep, and habits to visualize your wellness journey with beautiful interactive charts."
                    delay={0.2}
                />
                <FeatureCard
                    icon={Shield}
                    title="Privacy First"
                    desc="Your mental health data is sensitive. We ensure it's secure, private, and yours to control."
                    delay={0.4}
                />
                <FeatureCard
                    icon={Zap}
                    title="Focus Mode"
                    desc="Boost productivity with our integrated Pomodoro timer and task management system."
                    delay={0.6}
                />
            </section>
        </div>
    );
};

const FeatureCard = ({ icon: Icon, title, desc, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay }}
        className="glass-panel"
        style={{ padding: '2rem', textAlign: 'left' }}
    >
        <div style={{
            background: 'rgba(255, 255, 255, 0.05)',
            width: '50px', height: '50px',
            borderRadius: '12px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            marginBottom: '1rem'
        }}>
            <Icon size={24} color="var(--accent)" />
        </div>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{title}</h3>
        <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>{desc}</p>
    </motion.div>
);

export default Landing;
