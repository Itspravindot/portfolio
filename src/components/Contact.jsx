import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';

// ─── EmailJS credentials ──────────────────────────────────────────────────────
// 1. Sign up free at https://www.emailjs.com/
// 2. Add a Gmail service  → copy the Service ID below
// 3. Create an email template with variables: {{from_name}}, {{from_email}}, {{message}}
//    → copy the Template ID below
// 4. Go to Account → API Keys → copy your Public Key below
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  // e.g. 'template_xyz789'
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';    // e.g. 'aBcDeFgHiJkLmNoP'
// ─────────────────────────────────────────────────────────────────────────────

const contactInfo = [
    { icon: <FaEnvelope />, label: 'Email', value: 'pravinyadavv17@gmail.com', href: 'mailto:pravinyadavv17@gmail.com', bg: '#f0fdfa', color: '#0f766e', border: 'rgba(13,148,136,0.2)' },
    { icon: <FaPhone />, label: 'Phone', value: '+91 8779700496', href: 'tel:+918779700496', bg: '#fffbeb', color: '#b45309', border: 'rgba(217,119,6,0.2)' },
    { icon: <FaMapMarkerAlt />, label: 'Location', value: 'Navi Mumbai, MH, India', href: '#', bg: '#eff6ff', color: '#1d4ed8', border: 'rgba(37,99,235,0.2)' },
];

const socials = [
    { icon: <FaGithub />, href: 'https://github.com/Itspravindot', label: 'GitHub' },
    { icon: <FaLinkedin />, href: 'https://linkedin.com/in/pravin-yadav-a45235311', label: 'LinkedIn' },
    { icon: <FaEnvelope />, href: 'mailto:pravinyadavv17@gmail.com', label: 'Email' },
];

const Contact = () => {
    const formRef = useRef();
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('idle'); // idle | sending | sent | error

    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');
        try {
            await emailjs.sendForm(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                formRef.current,
                { publicKey: EMAILJS_PUBLIC_KEY }
            );
            setStatus('sent');
            setForm({ name: '', email: '', message: '' });
            setTimeout(() => setStatus('idle'), 5000);
        } catch (err) {
            console.error('EmailJS error:', err);
            setStatus('error');
            setTimeout(() => setStatus('idle'), 4000);
        }
    };

    return (
        <section id="contact" style={{ background: '#f0fdf4', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -80, left: '20%', width: 420, height: 420, borderRadius: '50%', background: 'radial-gradient(circle, rgba(22,163,74,0.07) 0%, transparent 65%)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', bottom: -60, right: -50, width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(13,148,136,0.08) 0%, transparent 65%)', pointerEvents: 'none' }} />

            <div className="section-container">
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} style={{ textAlign: 'center', marginBottom: 56 }}>
                    <span className="section-tag">✦ Say Hello</span>
                    <h2 className="section-heading gradient-text">Get In Touch</h2>
                    <p className="section-subheading" style={{ margin: '0 auto' }}>
                        Have a project in mind or just want to chat? I'm always open to new opportunities.
                    </p>
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 28, maxWidth: 960, margin: '0 auto' }}>
                    {/* Left: Info */}
                    <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                        {/* Let's work card */}
                        <div className="glass-card" style={{ padding: 30 }}>
                            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.35rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 10 }}>
                                Let's build something{' '}
                                <span style={{ color: 'var(--accent)' }}>great together</span>
                            </h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.75, marginBottom: 22 }}>
                                I'm currently open to internship opportunities, freelance projects, and collaborations. Whether you have a question or just want to say hi, my inbox is always open!
                            </p>

                            {/* Contact info list */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                                {contactInfo.map(item => (
                                    <a key={item.label} href={item.href}
                                        style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 14, padding: '11px 13px', borderRadius: 12, transition: 'var(--transition)' }}
                                        onMouseEnter={e => e.currentTarget.style.background = item.bg}
                                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                                        <div style={{ width: 40, height: 40, borderRadius: 10, background: item.bg, border: `1px solid ${item.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: item.color, fontSize: '0.9rem', flexShrink: 0 }}>
                                            {item.icon}
                                        </div>
                                        <div>
                                            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 2 }}>{item.label}</p>
                                            <p style={{ fontSize: '0.88rem', color: 'var(--text-primary)', fontWeight: 500 }}>{item.value}</p>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Social links */}
                        <div className="glass-card" style={{ padding: '18px 26px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 500 }}>Find me on</p>
                            <div style={{ display: 'flex', gap: 8 }}>
                                {socials.map(s => (
                                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label={s.label}>
                                        {s.icon}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: Form */}
                    <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                        <form ref={formRef} onSubmit={handleSubmit} className="glass-card" style={{ padding: 30, display: 'flex', flexDirection: 'column', gap: 16 }}>
                            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.08rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>
                                Send a Message
                            </h3>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>Your Name</label>
                                <input name="name" value={form.name} onChange={handleChange} required placeholder="John Doe" className="form-input" />
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>Email Address</label>
                                <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="john@example.com" className="form-input" />
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>Message</label>
                                <textarea name="message" value={form.message} onChange={handleChange} required rows={5} placeholder="Tell me about your project..." className="form-input" />
                            </div>

                            <motion.button type="submit" disabled={status === 'sending' || status === 'sent'}
                                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                                style={{
                                    width: '100%', padding: '13px',
                                    background: status === 'sent' ? 'linear-gradient(135deg, #16a34a, #22c55e)' : status === 'error' ? '#dc2626' : 'var(--accent)',
                                    border: 'none', borderRadius: 'var(--radius-md)', color: 'white',
                                    fontSize: '0.93rem', fontWeight: 600, cursor: status === 'idle' ? 'pointer' : 'default',
                                    fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                                    boxShadow: '0 4px 14px rgba(13,148,136,0.28)', opacity: status === 'sending' ? 0.75 : 1,
                                    transition: 'var(--transition)',
                                }}>
                                {status === 'idle' && <><FaPaperPlane style={{ fontSize: '0.85rem' }} /> Send Message</>}
                                {status === 'sending' && <>Sending...</>}
                                {status === 'sent' && <>✓ Message Sent!</>}
                                {status === 'error' && <>✕ Failed — Try Again</>}
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
