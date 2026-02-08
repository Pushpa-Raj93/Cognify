import { motion } from 'framer-motion';
import { Phone, Globe, BookOpen, Coffee, Music, Heart } from 'lucide-react';

const Resources = () => {
    return (
        <div className="container">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ textAlign: 'center', marginBottom: '3rem' }}
            >
                <h1 className="text-gradient" style={{ margin: 0, fontSize: '2.5rem' }}>Wellness Resources</h1>
                <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Tools and contacts to support your mental health journey.</p>
            </motion.div>

            <div className="grid-cols-2">
                {/* Emergency Contacts */}
                <Section title="Emergency Support" icon={Phone} color="var(--danger)">
                    <ResourceCard
                        title="National Suicide Prevention Lifeline"
                        desc="Available 24/7 for support."
                        link="tel:988"
                        linkText="Call 988"
                    />
                    <ResourceCard
                        title="Crisis Text Line"
                        desc="Text HOME to 741741 to connect with a Crisis Counselor."
                        link="sms:741741"
                        linkText="Text 741741"
                    />
                </Section>

                {/* Study Techniques */}
                <Section title="Productivity & Study" icon={BookOpen} color="var(--accent)">
                    <ResourceCard
                        title="Pomodoro Technique"
                        desc="Work for 25 minutes, break for 5. Great for maintaining focus without burnout."
                        link="https://pomofocus.io/"
                        linkText="Try Pomofocus"
                    />
                    <ResourceCard
                        title="Active Recall"
                        desc="Test yourself instead of re-reading. Use flashcards or teaching concepts to others."
                        link="#"
                        linkText="Learn More"
                    />
                </Section>

                {/* Mindfulness Apps */}
                <Section title="Meditation & Sleep" icon={MoonIcon} color="#818cf8">
                    <ResourceCard
                        title="Headspace"
                        desc="Meditation and mindfulness for any mind, any mood, any goal."
                        link="https://www.headspace.com/"
                        linkText="Visit Website"
                    />
                    <ResourceCard
                        title="Calm"
                        desc="#1 App for Sleep, Meditation and Relaxation."
                        link="https://www.calm.com/"
                        linkText="Visit Website"
                    />
                </Section>

                {/* Relaxation */}
                <Section title="Instant Relaxation" icon={Coffee} color="#f59e0b">
                    <ResourceCard
                        title="Box Breathing"
                        desc="Inhale 4s, Hold 4s, Exhale 4s, Hold 4s. Use our tool in the Navbar!"
                        link="#"
                        linkText="Try it now"
                    />
                    <ResourceCard
                        title="Lofi Girl Radio"
                        desc="Beats to relax/study to. Good background noise for focus."
                        link="https://lofigirl.com/"
                        linkText="Listen"
                    />
                </Section>
            </div>
        </div>
    );
};

const Section = ({ title, icon: Icon, color, children }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-panel"
        style={{ padding: '1.5rem' }}
    >
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginTop: 0, color: color }}>
            <Icon size={24} /> {title}
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
            {children}
        </div>
    </motion.div>
);

const ResourceCard = ({ title, desc, link, linkText }) => (
    <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
        <h4 style={{ margin: '0 0 0.5rem 0' }}>{title}</h4>
        <p style={{ margin: '0 0 1rem 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>{desc}</p>
        <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            style={{ display: 'inline-block', padding: '0.4rem 0.8rem', fontSize: '0.85rem', textDecoration: 'none' }}
        >
            {linkText}
        </a>
    </div>
);

const MoonIcon = ({ size }) => <MoonIconRaw size={size} />;
import { Moon as MoonIconRaw } from 'lucide-react';

export default Resources;
