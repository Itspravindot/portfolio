import React from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import { projects } from './data/projects';

const Projects = () => {
    return (
        <section id="projects" style={{ background: '#fdf4ff', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -80, left: '30%', width: 420, height: 420, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.07) 0%, transparent 65%)', pointerEvents: 'none' }} />

            <div className="section-container">
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} style={{ textAlign: 'center', marginBottom: 56 }}>
                    <span className="section-tag">✦ What I've Built</span>
                    <h2 className="section-heading gradient-text">Featured Projects</h2>
                    <p className="section-subheading" style={{ margin: '0 auto' }}>
                        A selection of things I've built — from serverless cloud apps to full-stack platforms.
                    </p>
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: 22 }}>
                    {projects.map((project, index) => (
                        <motion.div key={project.id}
                            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }} whileHover={{ y: -6, transition: { duration: 0.2 } }}
                            style={{
                                background: '#fff', border: `1px solid ${project.borderColor}`,
                                borderRadius: 'var(--radius-lg)', overflow: 'hidden',
                                display: 'flex', flexDirection: 'column',
                                boxShadow: '0 2px 10px rgba(0,0,0,0.06)', position: 'relative',
                                transition: 'box-shadow 0.3s ease',
                            }}
                            onMouseEnter={e => e.currentTarget.style.boxShadow = `0 16px 48px ${project.accentColor}20`}
                            onMouseLeave={e => e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.06)'}
                        >
                            {/* Card top gradient banner */}
                            <div style={{ height: 110, background: project.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', borderBottom: `1px solid ${project.borderColor}` }}>
                                <span style={{ fontSize: '3.2rem', filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.1))' }}>{project.emoji}</span>
                            </div>

                            {/* Content */}
                            <div style={{ padding: '22px 22px 26px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.08rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3, marginBottom: 10 }}>
                                    {project.title}
                                </h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.7, marginBottom: 18, flex: 1 }}>
                                    {project.description}
                                </p>

                                {/* Tags */}
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
                                    {project.tags.map(tag => (
                                        <span key={tag} style={{
                                            padding: '3px 10px', borderRadius: 'var(--radius-full)',
                                            border: `1px solid ${project.accentColor}28`, color: project.accentColor,
                                            fontSize: '0.69rem', fontFamily: "'JetBrains Mono', monospace", fontWeight: 500,
                                            background: project.tagBg,
                                        }}>{tag}</span>
                                    ))}
                                </div>

                                {/* Actions */}
                                <div style={{ display: 'flex', gap: 8 }}>
                                    <a href={project.link} style={{
                                        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
                                        padding: '9px', background: project.tagBg, border: `1px solid ${project.accentColor}28`,
                                        borderRadius: 'var(--radius-md)', color: project.accentColor,
                                        fontSize: '0.8rem', fontWeight: 600, textDecoration: 'none', transition: 'var(--transition)',
                                    }}
                                        onMouseEnter={e => { e.currentTarget.style.background = `${project.accentColor}15`; }}
                                        onMouseLeave={e => { e.currentTarget.style.background = project.tagBg; }}>
                                        <FaExternalLinkAlt style={{ fontSize: '0.72rem' }} /> Live Demo
                                    </a>
                                    <a href={project.github} style={{
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
                                        padding: '9px 16px', background: '#f9fafb', border: '1px solid var(--border)',
                                        borderRadius: 'var(--radius-md)', color: 'var(--text-secondary)',
                                        fontSize: '0.8rem', fontWeight: 600, textDecoration: 'none', transition: 'var(--transition)',
                                    }}
                                        onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--text-secondary)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
                                        onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}>
                                        <FaGithub />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
