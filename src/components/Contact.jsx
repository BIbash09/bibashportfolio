import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { HiMail, HiPhone, HiLocationMarker, HiPaperAirplane } from 'react-icons/hi';
import './Contact.css';

// 1) Paste your Formspree form ID here (the part after /f/ in your endpoint).
const FORMSPREE_ID = 'YOUR_FORM_ID';
// 2) The one email address shown on the page.
const EMAIL = 'bibashgautam.official@gmail.com';

const contactInfo = [
  { icon: <HiMail />, label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: <HiPhone />, label: 'Phone', value: '+1 289-969-5617', href: 'tel:+12899695617' },
  { icon: <HiLocationMarker />, label: 'Location', value: 'Niagara Falls, ON, Canada', href: 'https://www.google.com/maps/search/?api=1&query=Niagara+Falls%2C+Ontario%2C+Canada' },
  { icon: <FaLinkedin />, label: 'LinkedIn', value: 'linkedin.com/in/bibash-gautam', href: 'https://www.linkedin.com/in/bibash-gautam/' },
  { icon: <FaGithub />, label: 'GitHub', value: 'github.com/BIbash09', href: 'https://github.com/BIbash09' },
];

const emptyForm = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('sent');
        setForm(emptyForm);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <motion.div
          ref={ref}
          className="section-header"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <p className="section-label">Contact</p>
          <h2 className="section-title">
            Let's work<br />
            <span className="gradient-text">together</span>
          </h2>
          <p className="section-subtitle">
            Open to data analyst, business analyst, BI, internship, and collaborative opportunities.
          </p>
        </motion.div>

        <div className="contact-grid">
          {/* Info */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
          >
            <div className="contact-intro">
              <img src="/logo.png" alt="logo" className="contact-logo" />
              <div>
                <h3 className="contact-name">Bibash Gautam</h3>
                <p className="contact-tagline">Data Analyst · BI · Software Development</p>
              </div>
            </div>
            <p className="contact-desc">
              Have a role, project, or analytics problem to discuss? Send me a message with the
              form, or contact me directly through the links below.
            </p>
            <div className="contact-items">
              {contactInfo.map((c, i) => (
                <motion.a
                  key={c.label}
                  href={c.href}
                  className="contact-item"
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -16 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.15 + i * 0.05 }}
                >
                  <div className="ci-icon">{c.icon}</div>
                  <div>
                    <p className="ci-label">{c.label}</p>
                    <p className="ci-value">{c.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.15 }}
          >
            {status === 'sent' ? (
              <div className="form-success card">
                <span className="success-icon">✉️</span>
                <h3>Message sent</h3>
                <p>Thank you. I will reply to the email address you gave.</p>
                <button className="btn btn-outline" onClick={() => setStatus('idle')}>
                  Send another message
                </button>
              </div>
            ) : (
              <form className="contact-form card" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="contact-name">Your Name</label>
                    <input id="contact-name" type="text" name="name" value={form.name} onChange={handleChange} placeholder="Your name" autoComplete="name" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-email">Email Address</label>
                    <input id="contact-email" type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" autoComplete="email" required />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="contact-subject">Subject</label>
                  <input id="contact-subject" type="text" name="subject" value={form.subject} onChange={handleChange} placeholder="Job opportunity or project discussion" required />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-message">Message</label>
                  <textarea id="contact-message" name="message" rows={5} value={form.message} onChange={handleChange} placeholder="Tell me about the role, project, or question..." required />
                </div>
                <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                  <HiPaperAirplane /> {status === 'sending' ? 'Sending...' : 'Send Message'}
                </button>
                {status === 'error' && (
                  <p role="alert">Something went wrong. Please email me directly at {EMAIL}.</p>
                )}
                <p className="form-note">Your message is sent to my email. I use it only to reply.</p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}