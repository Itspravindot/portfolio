import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';

const coursework = [
    'Data Structures & Algorithms',
    'Database Management Systems',
    'Computer Networks',
    'Algorithm Analysis',
    'Operating Systems',
    'Cloud Computing',
    'Object-Oriented Programming',
    'Web Technologies',
];

const Education = () => {
    return (
        <section id="education" style={{ background: '#eff6ff', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', bottom: -80, right: -80, width: 380, height: 380, borderRadius: '50%', background: 'radial-gradient(circle, rgba(37,99,235,0.08) 0%, transparent 65%)', pointerEvents: 'none' }} />

            <div className="section-container">
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} style={{ textAlign: 'center', marginBottom: 56 }}>
                    <span className="section-tag">✦ Academic Background</span>
                    <h2 className="section-heading gradient-text">Education</h2>
                </motion.div>

                <div style={{ maxWidth: 780, margin: '0 auto' }}>
                    <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="glass-card" style={{ padding: '36px 40px', position: 'relative', overflow: 'hidden' }}>
                        {/* Corner decoration */}
                        <div style={{ position: 'absolute', top: 0, right: 0, width: 180, height: 180, background: 'radial-gradient(circle, rgba(37,99,235,0.08) 0%, transparent 60%)', pointerEvents: 'none' }} />

                        {/* Header */}
                        <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start', marginBottom: 26, flexWrap: 'wrap' }}>
                            <div style={{
                                width: 58, height: 58, borderRadius: 16,
                                background: '#eff6ff', border: '1px solid rgba(37,99,235,0.2)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: '#2563eb', fontSize: '1.4rem', flexShrink: 0,
                                boxShadow: '0 2px 10px rgba(37,99,235,0.1)',
                            }}>
                                <FaGraduationCap />
                            </div>
                            <div style={{ flex: 1 }}>
                                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.25rem', fontWeight: 700, color: '#2563eb', marginBottom: 5 }}>
                                    B.Tech in Computer Engineering
                                </h3>
                                <p style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.98rem', marginBottom: 5 }}>
                                    Shah &amp; Anchor Kutchhi Engineering College
                                </p>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.84rem' }}>Mumbai, Maharashtra · Autonomous · Affiliated to University of Mumbai</p>
                            </div>

                            {/* CGPA badge */}
                            <div style={{ textAlign: 'center', flexShrink: 0 }}>
                                <div style={{ padding: '14px 18px', background: '#eff6ff', border: '1px solid rgba(37,99,235,0.22)', borderRadius: 16, boxShadow: '0 2px 8px rgba(37,99,235,0.1)' }}>
                                    <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '2rem', fontWeight: 800, color: '#2563eb', lineHeight: 1 }}>8.8</p>
                                    <p style={{ color: '#60a5fa', fontSize: '0.72rem', fontWeight: 700, marginTop: 4, letterSpacing: '0.06em' }}>CGPA</p>
                                </div>
                            </div>
                        </div>

                        {/* Duration bar */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24, padding: '11px 18px', background: '#eff6ff', borderRadius: 12, border: '1px solid rgba(37,99,235,0.14)' }}>
                            <span style={{ fontSize: '0.76rem', color: '#60a5fa', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Duration</span>
                            <div style={{ flex: 1, height: 1, background: 'rgba(37,99,235,0.15)' }} />
                            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.88rem', color: '#2563eb', fontWeight: 500 }}>Sep 2023 → May 2027</span>
                        </div>

                        <div className="divider" style={{ marginBottom: 22 }} />

                        {/* Coursework */}
                        <p style={{ fontSize: '0.78rem', color: '#2563eb', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 14 }}>Key Coursework</p>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                            {coursework.map((c, i) => (
                                <motion.span key={c} initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                                    style={{ display: 'inline-block', padding: '5px 14px', borderRadius: 'var(--radius-full)', fontSize: '0.76rem', fontWeight: 600, fontFamily: "'JetBrains Mono', monospace", background: '#dbeafe', color: '#1d4ed8', border: '1px solid rgba(37,99,235,0.18)' }}>
                                    {c}
                                </motion.span>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Education;
