import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaArrowDown } from 'react-icons/fa';
import DecryptedText from './DecryptedText';

const ROLES = [
    'Full-Stack Developer',
    'Cloud Enthusiast',
    'Open Source Builder',
    'Problem Solver',
];

const Typewriter = () => {
    const [roleIndex, setRoleIndex] = useState(0);
    const [displayed, setDisplayed] = useState('');
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const current = ROLES[roleIndex];
        let timeout;
        if (!deleting) {
            if (displayed.length < current.length) {
                timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 70);
            } else {
                timeout = setTimeout(() => setDeleting(true), 2200);
            }
        } else {
            if (displayed.length > 0) {
                timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 38);
            } else {
                setDeleting(false);
                setRoleIndex((roleIndex + 1) % ROLES.length);
            }
        }
        return () => clearTimeout(timeout);
    }, [displayed, deleting, roleIndex]);

    return (
        <span style={{ color: 'var(--accent)', fontWeight: 600 }}>
            {displayed}
            <span className="typewriter-cursor" />
        </span>
    );
};

/* Subtle dot-grid SVG background */
const DotGrid = () => (
    <svg
        aria-hidden="true"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0 }}
    >
        <defs>
            <pattern id="dots" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
                <circle cx="1.5" cy="1.5" r="1.5" fill="rgba(13,148,136,0.14)" />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)" />
    </svg>
);

const Hero3D = () => {
    return (
        <section
            style={{
                minHeight: '100vh',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                background: 'linear-gradient(150deg, #f0fdfa 0%, #ffffff 45%, #eff6ff 100%)',
            }}
        >
            <DotGrid />

            {/* Soft colored blobs */}
            <div style={{ position: 'absolute', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(13,148,136,0.11) 0%, transparent 68%)', top: '-8%', left: '-6%', pointerEvents: 'none', zIndex: 0 }} />
            <div style={{ position: 'absolute', width: 380, height: 380, borderRadius: '50%', background: 'radial-gradient(circle, rgba(37,99,235,0.08) 0%, transparent 65%)', bottom: '-5%', right: '-4%', pointerEvents: 'none', zIndex: 0 }} />
            <div style={{ position: 'absolute', width: 280, height: 280, borderRadius: '50%', background: 'radial-gradient(circle, rgba(217,119,6,0.07) 0%, transparent 65%)', top: '38%', right: '14%', pointerEvents: 'none', zIndex: 0 }} />

            {/* Content */}
            <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 24px', maxWidth: 860, margin: '0 auto' }}>

                {/* Availability badge */}
                <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} style={{ marginBottom: 30 }}>
                    <span style={{
                        display: 'inline-flex', alignItems: 'center', gap: 8,
                        padding: '7px 18px',
                        background: 'rgba(22,163,74,0.08)',
                        border: '1px solid rgba(22,163,74,0.22)',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.78rem', color: '#15803d', fontWeight: 700, letterSpacing: '0.05em',
                    }}>
                        <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#22c55e', animation: 'glow-pulse 2s ease infinite', display: 'inline-block' }} />
                        AVAILABLE FOR OPPORTUNITIES
                    </span>
                </motion.div>

                {/* Avatar */}
                <motion.div initial={{ opacity: 0, scale: 0.7, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1, type: 'spring', stiffness: 130 }} style={{ marginBottom: 26 }}>
                    <div style={{
                        width: 116, height: 116, borderRadius: '50%', margin: '0 auto',
                        background: 'linear-gradient(135deg, #0d9488, #2563eb)',
                        padding: 3, boxShadow: '0 8px 32px rgba(13,148,136,0.25)', position: 'relative',
                    }}>
                        <div style={{
                            width: '100%', height: '100%', borderRadius: '50%',
                            background: '#f0fdfa', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '2.4rem', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800,
                            color: '#0d9488', overflow: 'hidden', letterSpacing: '-0.03em',
                        }}>
                            PY
                        </div>
                        <span style={{ position: 'absolute', bottom: 5, right: 5, width: 15, height: 15, borderRadius: '50%', background: '#22c55e', border: '2.5px solid #fff' }} />
                    </div>
                </motion.div>

                {/* Main Name */}
                <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(2.8rem, 7.5vw, 5.5rem)', fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 1.06, marginBottom: 14 }}>
                    <span className="gradient-text">
                        <DecryptedText text="Pravin Yadav" speed={80} maxIterations={15} characters="ABCDE12345!?#" className="revealed" parentClassName="all-letters" encryptedClassName="encrypted" animateOn="view" />
                    </span>
                </motion.h1>

                {/* Role / Typewriter */}
                <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.35 }} style={{ fontSize: 'clamp(1rem, 2.2vw, 1.35rem)', color: 'var(--text-secondary)', marginBottom: 34, fontWeight: 400, minHeight: '2.1rem' }}>
                    Computer Engineering Student &amp; <Typewriter />
                </motion.p>

                {/* Stat chips */}
                <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45 }} style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 32, flexWrap: 'wrap' }}>
                    {[
                        { label: '8.8 CGPA', bg: '#f0fdfa', color: '#0f766e', border: 'rgba(13,148,136,0.2)' },
                        { label: '3+ Projects', bg: '#eff6ff', color: '#1d4ed8', border: 'rgba(37,99,235,0.2)' },
                        { label: '2+ Yrs Coding', bg: '#fffbeb', color: '#b45309', border: 'rgba(217,119,6,0.2)' },
                    ].map(chip => (
                        <span key={chip.label} style={{ padding: '6px 16px', borderRadius: 'var(--radius-full)', background: chip.bg, color: chip.color, border: `1px solid ${chip.border}`, fontSize: '0.8rem', fontWeight: 600 }}>
                            {chip.label}
                        </span>
                    ))}
                </motion.div>

                {/* Social Links */}
                <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.52 }} style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 36, flexWrap: 'wrap' }}>
                    {[
                        { icon: <FaGithub />, href: 'https://github.com/Itspravindot', label: 'GitHub' },
                        { icon: <FaLinkedin />, href: 'https://linkedin.com/in/pravin-yadav-a45235311', label: 'LinkedIn' },
                        { icon: <FaEnvelope />, href: 'mailto:pravinyadavv17@gmail.com', label: 'Email' },
                        { icon: <FaPhone />, href: 'tel:8779700496', label: 'Phone' },
                    ].map(item => (
                        <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label={item.label}>
                            {item.icon}
                        </a>
                    ))}
                </motion.div>

                {/* CTAs */}
                <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.65 }} style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
                    <a href="#projects" className="btn-primary" onClick={e => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }}>
                        View My Work →
                    </a>
                    <a href="#contact" className="btn-secondary" onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
                        Contact Me
                    </a>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }} className="animate-bounce-slow"
                style={{ position: 'absolute', bottom: 36, left: '50%', transform: 'translateX(-50%)', color: 'var(--text-muted)', fontSize: '1.1rem', zIndex: 10, cursor: 'pointer' }}
                onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}>
                <FaArrowDown />
            </motion.div>
        </section>
    );
};

export default Hero3D;
