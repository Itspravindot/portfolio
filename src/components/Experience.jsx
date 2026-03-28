import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase } from 'react-icons/fa';

const experiences = [
    {
        role: 'Web Developer',
        company: 'Renseoff',
        type: 'Freelance',
        period: 'Remote · Ongoing',
        accentColor: '#0d9488',
        accentBg: '#f0fdfa',
        accentBorder: 'rgba(13,148,136,0.18)',
        highlights: [
            'Managed end-to-end client communications and translated requirements into scalable product roadmaps.',
            'Designed and developed website architecture plus responsive UIs delivering seamless user experiences.',
            'Built and launched e-commerce platforms integrating Razorpay payment gateways, product management, and order-processing systems.',
            'Maintained deployment pipelines using Vercel and monitored post-launch performance metrics.',
        ],
        tags: [
            { label: 'React.js', bg: '#eff6ff', color: '#1d4ed8' },
            { label: 'Node.js', bg: '#f0fdf4', color: '#15803d' },
            { label: 'Supabase', bg: '#f0fdf4', color: '#15803d' },
            { label: 'Razorpay', bg: '#fffbeb', color: '#b45309' },
            { label: 'Vercel', bg: '#f9fafb', color: '#374151' },
        ],
    },
];

const Experience = () => {
    return (
        <section id="experience" style={{ background: '#fff7ed', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: '20%', right: -80, width: 360, height: 360, borderRadius: '50%', background: 'radial-gradient(circle, rgba(13,148,136,0.07) 0%, transparent 65%)', pointerEvents: 'none' }} />

            <div className="section-container">
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} style={{ textAlign: 'center', marginBottom: 56 }}>
                    <span className="section-tag">✦ Work History</span>
                    <h2 className="section-heading gradient-text">Experience</h2>
                    <p className="section-subheading" style={{ margin: '0 auto' }}>
                        Where I've put my skills to work in the real world.
                    </p>
                </motion.div>

                <div style={{ maxWidth: 780, margin: '0 auto', position: 'relative' }}>
                    {/* Vertical line */}
                    <div style={{ position: 'absolute', left: 27, top: 0, bottom: 0, width: 2, background: 'linear-gradient(to bottom, #0d9488, transparent)', zIndex: 0 }} />

                    {experiences.map((exp, index) => (
                        <motion.div key={index} initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.15, duration: 0.6 }}
                            style={{ display: 'flex', gap: 24, marginBottom: 40, position: 'relative', zIndex: 1 }}>
                            {/* Icon dot */}
                            <div style={{ flexShrink: 0 }}>
                                <div style={{
                                    width: 54, height: 54, borderRadius: 14,
                                    background: exp.accentBg, border: `1px solid ${exp.accentBorder}`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    color: exp.accentColor, fontSize: '1.3rem',
                                    boxShadow: '0 2px 10px rgba(13,148,136,0.12)',
                                }}>
                                    <FaBriefcase />
                                </div>
                            </div>

                            {/* Card */}
                            <div className="glass-card" style={{ flex: 1, padding: '26px 30px' }}>
                                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 18 }}>
                                    <div>
                                        <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.2rem', fontWeight: 700, color: exp.accentColor, marginBottom: 4 }}>{exp.role}</h3>
                                        <p style={{ fontSize: '0.98rem', fontWeight: 600, color: 'var(--text-primary)' }}>{exp.company}</p>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <span style={{ display: 'inline-block', padding: '4px 14px', borderRadius: 'var(--radius-full)', background: exp.accentBg, border: `1px solid ${exp.accentBorder}`, color: exp.accentColor, fontSize: '0.78rem', fontWeight: 700, marginBottom: 5 }}>
                                            {exp.type}
                                        </span>
                                        <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{exp.period}</p>
                                    </div>
                                </div>

                                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                                    {exp.highlights.map((item, i) => (
                                        <li key={i} style={{ display: 'flex', gap: 12, color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.65 }}>
                                            <span style={{ flexShrink: 0, marginTop: 8, width: 6, height: 6, borderRadius: '50%', background: exp.accentColor, display: 'inline-block' }} />
                                            {item}
                                        </li>
                                    ))}
                                </ul>

                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                                    {exp.tags.map(tag => (
                                        <span key={tag.label} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.7rem', padding: '3px 10px', borderRadius: 'var(--radius-full)', border: `1px solid ${tag.color}22`, color: tag.color, background: tag.bg, fontWeight: 500 }}>
                                            {tag.label}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
