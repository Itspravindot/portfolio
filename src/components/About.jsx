import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaCloud, FaUsers, FaMapMarkerAlt } from 'react-icons/fa';

const stats = [
    { value: '2+', label: 'Years Coding', icon: <FaCode />, bg: '#f0fdfa', color: '#0f766e', border: 'rgba(13,148,136,0.2)' },
    { value: '8.8', label: 'CGPA', icon: <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>GPA</span>, bg: '#eff6ff', color: '#1d4ed8', border: 'rgba(37,99,235,0.2)' },
    { value: '3+', label: 'Projects Shipped', icon: <FaCloud />, bg: '#fffbeb', color: '#b45309', border: 'rgba(217,119,6,0.2)' },
    { value: '2027', label: 'Graduating', icon: <FaUsers />, bg: '#fdf4ff', color: '#7e22ce', border: 'rgba(124,58,237,0.2)' },
];

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.6, ease: 'easeOut' } }),
};

const About = () => {
    return (
        <section id="about" style={{ background: '#f0fdfa', position: 'relative', overflow: 'hidden' }}>
            {/* Subtle corner decoration */}
            <div style={{ position: 'absolute', top: 0, right: 0, width: 320, height: 320, background: 'radial-gradient(circle, rgba(37,99,235,0.06) 0%, transparent 65%)', pointerEvents: 'none' }} />

            <div className="section-container">
                {/* Section header */}
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} style={{ textAlign: 'center', marginBottom: 60 }}>
                    <span className="section-tag">✦ Who I Am</span>
                    <h2 className="section-heading gradient-text">About Me</h2>
                    <p className="section-subheading" style={{ margin: '0 auto' }}>
                        A passionate builder who loves turning ideas into polished, production-ready products.
                    </p>
                </motion.div>

                {/* Bento grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24, alignItems: 'start' }}>
                    {/* Main bio card */}
                    <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="glass-card" style={{ padding: 36 }}>
                        {/* Avatar block */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 26 }}>
                            <div style={{
                                width: 60, height: 60, borderRadius: 16,
                                background: 'linear-gradient(135deg, #0d9488, #2563eb)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: '1.3rem', color: '#fff', flexShrink: 0,
                                boxShadow: '0 4px 14px rgba(13,148,136,0.25)',
                            }}>PY</div>
                            <div>
                                <p style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-primary)', marginBottom: 4 }}>Pravin Yadav</p>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 6 }}>
                                    <FaMapMarkerAlt style={{ color: 'var(--accent)' }} /> Navi Mumbai, Maharashtra, India
                                </p>
                            </div>
                        </div>

                        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.96rem', marginBottom: 18 }}>
                            I'm a 3rd-year Computer Engineering student at Shah &amp; Anchor Kutchhi Engineering College with a passion for building full-stack web applications and cloud solutions. I thrive at the intersection of{' '}
                            <strong style={{ color: '#0d9488' }}>design</strong> and{' '}
                            <strong style={{ color: '#2563eb' }}>engineering</strong>.
                        </p>

                        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.96rem', marginBottom: 26 }}>
                            From architecting serverless AWS infrastructure to crafting pixel-perfect UIs, I love every part of the stack. I've also done freelance work, shipping client-ready products with payment integrations and scalable backends.
                        </p>

                        {/* Tags */}
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                            {[
                                { label: 'React.js', bg: '#eff6ff', color: '#1d4ed8' },
                                { label: 'Node.js', bg: '#f0fdf4', color: '#15803d' },
                                { label: 'AWS', bg: '#fffbeb', color: '#b45309' },
                                { label: 'PostgreSQL', bg: '#eff6ff', color: '#1d4ed8' },
                                { label: 'Full-Stack', bg: '#f0fdfa', color: '#0f766e' },
                                { label: 'Open to Work', bg: '#fdf4ff', color: '#7e22ce' },
                            ].map(t => (
                                <span key={t.label} style={{ display: 'inline-block', padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: '0.72rem', fontWeight: 600, fontFamily: "'JetBrains Mono', monospace", background: t.bg, color: t.color, border: `1px solid ${t.color}22` }}>
                                    {t.label}
                                </span>
                            ))}
                        </div>
                    </motion.div>

                    {/* Stats & interests column */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                        {/* Stats grid */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                            {stats.map((s, i) => (
                                <motion.div key={s.label} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                                    style={{ padding: '22px 18px', textAlign: 'center', background: s.bg, border: `1px solid ${s.border}`, borderRadius: 'var(--radius-lg)', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                                    <div style={{ color: s.color, fontSize: '1.1rem', marginBottom: 8 }}>{s.icon}</div>
                                    <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '2.4rem', fontWeight: 700, color: s.color, lineHeight: 1 }}>{s.value}</div>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem', marginTop: 6, fontWeight: 500 }}>{s.label}</p>
                                </motion.div>
                            ))}
                        </div>

                        {/* Currently exploring */}
                        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4, duration: 0.6 }} className="glass-card" style={{ padding: 26 }}>
                            <p style={{ fontSize: '0.78rem', color: 'var(--accent)', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 14 }}>Currently Exploring</p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                                {[
                                    { icon: '🧠', text: 'AI/ML integration in web apps' },
                                    { icon: '☁️', text: 'Serverless architectures on AWS' },
                                    { icon: '⚡', text: 'Performance optimization techniques' },
                                    { icon: '🎨', text: 'Creative UI / motion design' },
                                ].map(item => (
                                    <div key={item.text} style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                        <span style={{ fontSize: '1.1rem' }}>{item.icon}</span>
                                        {item.text}
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
