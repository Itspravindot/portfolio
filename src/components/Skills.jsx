import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaJava, FaPython, FaDatabase, FaJs, FaGitAlt, FaAws, FaLinux, FaReact, FaNodeJs, FaHtml5, FaCss3Alt } from 'react-icons/fa';
import { SiC, SiPostgresql, SiMysql, SiTailwindcss, SiExpress, SiSupabase, SiVercel, SiTypescript } from 'react-icons/si';

const CATEGORIES = ['All', 'Languages', 'Frontend', 'Backend', 'Cloud & Tools'];

const skills = [
    { name: 'C', icon: <SiC />, color: '#2563eb', bg: '#eff6ff', border: 'rgba(37,99,235,0.18)', category: 'Languages' },
    { name: 'JavaScript', icon: <FaJs />, color: '#b45309', bg: '#fffbeb', border: 'rgba(217,119,6,0.18)', category: 'Languages' },
    { name: 'Java', icon: <FaJava />, color: '#dc2626', bg: '#fef2f2', border: 'rgba(220,38,38,0.18)', category: 'Languages' },
    { name: 'Python', icon: <FaPython />, color: '#1d4ed8', bg: '#eff6ff', border: 'rgba(29,78,216,0.18)', category: 'Languages' },
    { name: 'TypeScript', icon: <SiTypescript />, color: '#1d4ed8', bg: '#eff6ff', border: 'rgba(29,78,216,0.18)', category: 'Languages' },
    { name: 'React.js', icon: <FaReact />, color: '#0891b2', bg: '#ecfeff', border: 'rgba(8,145,178,0.18)', category: 'Frontend' },
    { name: 'HTML5', icon: <FaHtml5 />, color: '#ea580c', bg: '#fff7ed', border: 'rgba(234,88,12,0.18)', category: 'Frontend' },
    { name: 'CSS3', icon: <FaCss3Alt />, color: '#2563eb', bg: '#eff6ff', border: 'rgba(37,99,235,0.18)', category: 'Frontend' },
    { name: 'Tailwind', icon: <SiTailwindcss />, color: '#0891b2', bg: '#ecfeff', border: 'rgba(8,145,178,0.18)', category: 'Frontend' },
    { name: 'Node.js', icon: <FaNodeJs />, color: '#16a34a', bg: '#f0fdf4', border: 'rgba(22,163,74,0.18)', category: 'Backend' },
    { name: 'Express.js', icon: <SiExpress />, color: '#374151', bg: '#f9fafb', border: 'rgba(55,65,81,0.15)', category: 'Backend' },
    { name: 'SQL', icon: <FaDatabase />, color: '#7c3aed', bg: '#fdf4ff', border: 'rgba(124,58,237,0.18)', category: 'Backend' },
    { name: 'PostgreSQL', icon: <SiPostgresql />, color: '#2563eb', bg: '#eff6ff', border: 'rgba(37,99,235,0.18)', category: 'Backend' },
    { name: 'MySQL', icon: <SiMysql />, color: '#b45309', bg: '#fffbeb', border: 'rgba(180,83,9,0.18)', category: 'Backend' },
    { name: 'Supabase', icon: <SiSupabase />, color: '#16a34a', bg: '#f0fdf4', border: 'rgba(22,163,74,0.18)', category: 'Backend' },
    { name: 'AWS', icon: <FaAws />, color: '#ea580c', bg: '#fff7ed', border: 'rgba(234,88,12,0.18)', category: 'Cloud & Tools' },
    { name: 'Git', icon: <FaGitAlt />, color: '#dc2626', bg: '#fef2f2', border: 'rgba(220,38,38,0.18)', category: 'Cloud & Tools' },
    { name: 'Linux', icon: <FaLinux />, color: '#374151', bg: '#f9fafb', border: 'rgba(55,65,81,0.15)', category: 'Cloud & Tools' },
    { name: 'Vercel', icon: <SiVercel />, color: '#111827', bg: '#f9fafb', border: 'rgba(17,24,39,0.15)', category: 'Cloud & Tools' },
];

const Skills = () => {
    const [active, setActive] = useState('All');
    const filtered = active === 'All' ? skills : skills.filter(s => s.category === active);

    return (
        <section id="skills" style={{ background: '#fff', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', bottom: -80, left: -60, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(13,148,136,0.07) 0%, transparent 65%)', pointerEvents: 'none' }} />

            <div className="section-container">
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} style={{ textAlign: 'center', marginBottom: 50 }}>
                    <span className="section-tag">✦ Tech Stack</span>
                    <h2 className="section-heading gradient-text-cyan">Skills &amp; Tools</h2>
                    <p className="section-subheading" style={{ margin: '0 auto' }}>
                        Technologies I use to build fast, reliable, and beautiful products.
                    </p>
                </motion.div>

                {/* Category Filter */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 42, flexWrap: 'wrap' }}>
                    {CATEGORIES.map(cat => (
                        <button key={cat} onClick={() => setActive(cat)} style={{
                            padding: '8px 20px', borderRadius: 'var(--radius-full)',
                            border: active === cat ? '1.5px solid var(--accent)' : '1.5px solid var(--border)',
                            background: active === cat ? '#f0fdfa' : '#fff',
                            color: active === cat ? 'var(--accent-dark)' : 'var(--text-secondary)',
                            fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer',
                            transition: 'var(--transition)', fontFamily: 'inherit',
                            boxShadow: active === cat ? '0 2px 8px rgba(13,148,136,0.12)' : 'none',
                        }}>
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Skills Grid */}
                <motion.div layout style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(138px, 1fr))', gap: 12 }}>
                    <AnimatePresence>
                        {filtered.map((skill, i) => (
                            <motion.div key={skill.name} layout initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.85 }}
                                transition={{ delay: i * 0.04, duration: 0.28 }} whileHover={{ scale: 1.05, y: -4 }}
                                style={{
                                    padding: '20px 14px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10,
                                    background: skill.bg, border: `1px solid ${skill.border}`, borderRadius: 'var(--radius-lg)',
                                    boxShadow: '0 1px 4px rgba(0,0,0,0.05)', cursor: 'default', transition: 'var(--transition)',
                                }}>
                                <span style={{ fontSize: '2.1rem', color: skill.color }}>{skill.icon}</span>
                                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: skill.color, textAlign: 'center', opacity: 0.85 }}>{skill.name}</span>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
