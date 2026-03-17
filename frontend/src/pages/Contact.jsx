import { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { submitContact } from '../utils/api';
import './Contact.css';

const contactInfo = [
  { icon: '📍', title: 'Address', detail: 'EDC Office, Main Building, Room 101\nYour College Campus, City - 000000' },
  { icon: '📞', title: 'Phone', detail: '+91 98765 43210\n+91 87654 32109' },
  { icon: '📧', title: 'Email', detail: 'edc@college.edu\nstartups@edc.college.edu' },
  { icon: '⏰', title: 'Office Hours', detail: 'Mon - Fri: 10:00 AM - 5:00 PM\nSat: 10:00 AM - 1:00 PM' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '', category: 'general' });
  const [loading, setLoading] = useState(false);

  const update = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await submitContact(form);
      toast.success('✅ Message sent! We will reply within 24 hours.');
      setForm({ name: '', email: '', phone: '', subject: '', message: '', category: 'general' });
    } catch (err) {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      <div className="page-header">
        <div className="page-header-bg" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="section-tag">Get In Touch</span>
            <h1>Let's <span className="gradient-text">Connect</span></h1>
            <p>Have a question, partnership idea, or just want to say hello? We'd love to hear from you.</p>
          </motion.div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="contact-layout">
            {/* Info cards */}
            <motion.div
              className="contact-info"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="contact-info-title">Find Us</h2>
              {contactInfo.map(info => (
                <div key={info.title} className="info-card glass-card">
                  <div className="info-icon">{info.icon}</div>
                  <div>
                    <div className="info-title">{info.title}</div>
                    <div className="info-detail">{info.detail}</div>
                  </div>
                </div>
              ))}

              <div className="social-connect glass-card">
                <h3>Follow Us</h3>
                <div className="social-links">
                  {['LinkedIn', 'Twitter / X', 'Instagram', 'YouTube'].map(s => (
                    <a key={s} href="#" className="social-btn">{s}</a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <form onSubmit={handleSubmit} className="contact-form glass-card">
                <h2 className="form-heading">Send a Message</h2>
                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Your Name *</label>
                    <input className="form-input" name="name" value={form.name} onChange={update} required placeholder="Full Name" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input className="form-input" type="email" name="email" value={form.email} onChange={update} required placeholder="you@example.com" />
                  </div>
                </div>
                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Phone</label>
                    <input className="form-input" name="phone" value={form.phone} onChange={update} placeholder="+91 XXXXXXXXXX" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Category</label>
                    <select className="form-select" name="category" value={form.category} onChange={update}>
                      <option value="general">General Inquiry</option>
                      <option value="partnership">Partnership</option>
                      <option value="mou">MoU Discussion</option>
                      <option value="collaboration">Industrial Collaboration</option>
                      <option value="event">Event Related</option>
                      <option value="startup">Startup Support</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Subject *</label>
                  <input className="form-input" name="subject" value={form.subject} onChange={update} required placeholder="What is this about?" />
                </div>
                <div className="form-group">
                  <label className="form-label">Message *</label>
                  <textarea className="form-textarea" name="message" value={form.message} onChange={update} required rows={5} placeholder="Write your message here..." />
                </div>
                <button type="submit" className="btn btn-primary btn-lg" disabled={loading} style={{ width: '100%', justifyContent: 'center' }}>
                  {loading ? 'Sending...' : '📩 Send Message'}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
