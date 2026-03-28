import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import Hero3D from './components/Hero3D';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import Projects from './components/Projects';
import Contact from './components/Contact';
import './Index.css';

const NAV_ITEMS = ['About', 'Skills', 'Experience', 'Education', 'Projects', 'Contact'];

const App = () => {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [active, setActive] = useState('');

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 60);
            const sections = NAV_ITEMS.map(item => {
                const el = document.querySelector(`#${item.toLowerCase()}`);
                if (!el) return { id: item, top: Infinity };
                return { id: item, top: Math.abs(el.getBoundingClientRect().top - 120) };
            });
            const closest = sections.reduce((a, b) => (a.top < b.top ? a : b));
            setActive(closest.id);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const handleNav = (item) => {
        const el = document.querySelector(`#${item.toLowerCase()}`);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        setMenuOpen(false);
    };

    return (
        <div style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)', minHeight: '100vh' }}>
            {/* Scroll progress */}
            <motion.div className="progress-bar" style={{ scaleX }} />

            {/* Navbar */}
            <motion.nav
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                style={{
                    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 90,
                    padding: scrolled ? '12px 0' : '20px 0',
                    background: scrolled ? 'rgba(255,255,255,0.92)' : 'transparent',
                    backdropFilter: scrolled ? 'blur(20px)' : 'none',
                    borderBottom: scrolled ? '1px solid rgba(0,0,0,0.07)' : 'none',
                    boxShadow: scrolled ? '0 2px 12px rgba(0,0,0,0.06)' : 'none',
                    transition: 'all 0.35s ease',
                }}
            >
                <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    {/* Logo */}
                    <a href="#" style={{ textDecoration: 'none' }} onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                        <span style={{
                            fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800,
                            fontSize: '1.35rem', letterSpacing: '-0.03em',
                            background: 'linear-gradient(135deg, #0d9488, #2563eb)',
                            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                        }}>PY</span>
                    </a>

                    {/* Desktop nav */}
                    <ul style={{ display: 'flex', gap: 34, listStyle: 'none', margin: 0, padding: 0 }} className="desktop-nav">
                        {NAV_ITEMS.map(item => (
                            <li key={item}>
                                <button
                                    onClick={() => handleNav(item)}
                                    className="nav-link"
                                    style={{
                                        background: 'none', border: 'none', cursor: 'pointer',
                                        fontFamily: 'inherit', padding: 0,
                                        color: active === item ? 'var(--text-primary)' : 'var(--text-secondary)',
                                        fontSize: '0.875rem', fontWeight: active === item ? 600 : 500,
                                    }}
                                >
                                    {item}
                                    {active === item && (
                                        <motion.span layoutId="nav-indicator" style={{ position: 'absolute', bottom: -2, left: 0, right: 0, height: 2, background: 'var(--accent)', borderRadius: 1 }} />
                                    )}
                                </button>
                            </li>
                        ))}
                    </ul>

                    {/* Hire Me CTA */}
                    <a href="https://mail.google.com/mail/?view=cm&to=pravinyadavv17@gmail.com&su=Hiring%20Inquiry" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ fontSize: '0.83rem', padding: '9px 20px' }} aria-label="Hire Me">
                        Hire Me ✦
                    </a>

                    {/* Mobile hamburger */}
                    <button
                        onClick={() => setMenuOpen(true)} aria-label="Open menu"
                        style={{ display: 'none', background: 'none', border: '1.5px solid var(--border)', borderRadius: 8, padding: '7px 12px', cursor: 'pointer', color: 'var(--text-primary)', fontSize: '1rem' }}
                        className="hamburger-btn"
                    >☰</button>
                </div>
            </motion.nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div className="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                        <button onClick={() => setMenuOpen(false)} style={{ position: 'absolute', top: 24, right: 24, background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: '1.5rem', cursor: 'pointer' }} aria-label="Close menu">✕</button>
                        {NAV_ITEMS.map((item, i) => (
                            <motion.button key={item} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} onClick={() => handleNav(item)}
                                style={{ background: 'none', border: 'none', color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif", fontSize: '2rem', fontWeight: 700, cursor: 'pointer', letterSpacing: '-0.02em' }}>
                                {item}
                            </motion.button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main */}
            <main>
                <Hero3D />
                <About />
                <Skills />
                <Experience />
                <Education />
                <Projects />
                <Contact />
            </main>

            {/* Footer */}
            <footer style={{ background: '#f0fdfa', borderTop: '1px solid rgba(13,148,136,0.12)', padding: '36px 24px', textAlign: 'center' }}>
                <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                    <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.25rem', marginBottom: 6, background: 'linear-gradient(135deg, #0d9488, #2563eb)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                        Pravin Yadav
                    </p>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: 18 }}>
                        Computer Engineering Student &amp; Web Developer — Navi Mumbai, India
                    </p>
                    <div className="divider" style={{ marginBottom: 18 }} />
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                        © {new Date().getFullYear()} Pravin Yadav · Built with React
                    </p>
                </div>
            </footer>

            <style>{`
                @media (max-width: 768px) {
                    .desktop-nav { display: none !important; }
                    .hamburger-btn { display: flex !important; }
                    nav a[href="mailto:pravinyadavv17@gmail.com"] { display: none; }
                }
                @media (min-width: 769px) {
                    .hamburger-btn { display: none !important; }
                }
            `}</style>
        </div>
    );
};

export default App;
