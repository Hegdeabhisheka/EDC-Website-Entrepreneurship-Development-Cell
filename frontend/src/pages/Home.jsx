import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { getPublicStats, getEvents } from '../utils/api';
import './Home.css';

const features = [
  { icon: '🚀', title: 'Startup Incubation', desc: 'Transform your idea into a funded venture with mentorship from industry leaders.' },
  { icon: '🤝', title: 'Industry Connect', desc: 'Bridge the gap between academia and industry through live projects and internships.' },
  { icon: '💡', title: 'Skill Development', desc: 'Workshops, bootcamps, and hands-on training to sharpen your entrepreneurial skills.' },
  { icon: '🌍', title: 'CSR Initiatives', desc: 'Impactful social responsibility programs that create meaningful community change.' },
  { icon: '👩‍💼', title: 'Women Empowerment', desc: 'Dedicated programs fostering women entrepreneurs and breaking barriers.' },
  { icon: '📋', title: 'MoU Network', desc: 'Global partnerships with top institutions and corporations for maximum exposure.' },
];

const journeySteps = [
  { num: '01', title: 'Submit Your Idea', desc: 'Share your startup concept with our panel of experts.' },
  { num: '02', title: 'Get Mentored', desc: 'Work with experienced mentors and industry veterans.' },
  { num: '03', title: 'Build & Validate', desc: 'Develop your MVP with access to resources and lab.' },
  { num: '04', title: 'Launch & Grow', desc: 'Get funded and scale your startup to new heights.' },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
};

const stagger = { animate: { transition: { staggerChildren: 0.1 } } };

export default function Home() {
  const [stats, setStats] = useState({ events: 0, startups: 0, mous: 0, team: 0 });
  const [upcomingEvents, setUpcomingEvents] = useState([]);

  useEffect(() => {
    getPublicStats().then(r => setStats(r.data.data)).catch(() => {});
    getEvents({ status: 'upcoming', limit: 3 }).then(r => setUpcomingEvents(r.data.data)).catch(() => {});
  }, []);

  return (
    <div className="home">
      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-bg">
          <div className="gradient-orb orb-1" />
          <div className="gradient-orb orb-2" />
          <div className="gradient-orb orb-3" />
          <div className="hero-grid" />
        </div>

        <div className="container hero-content">
          <motion.div
            className="hero-text"
            variants={stagger}
            initial="initial"
            animate="animate"
          >
            <motion.div variants={fadeUp}>
              <span className="hero-badge">✦ Entrepreneurship Development Cell</span>
            </motion.div>
            <motion.h1 className="hero-title" variants={fadeUp}>
              Where <span className="gradient-text">Ideas</span> Become<br />
              <span className="gradient-text-2">Ventures</span>
            </motion.h1>
            <motion.p className="hero-desc" variants={fadeUp}>
              Join a community of passionate innovators, get mentored by industry experts,
              access funding opportunities, and launch your startup with the backing of EDC.
            </motion.p>
            <motion.div className="hero-actions" variants={fadeUp}>
              <Link to="/startup-submission" className="btn btn-primary btn-lg">
                Submit Your Startup ↗
              </Link>
              <Link to="/events" className="btn btn-outline btn-lg">
                Explore Events
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="hero-card-stack">
              <div className="hero-card hc-1 glass-card">
                <div className="hc-icon">🚀</div>
                <div className="hc-info">
                  <div className="hc-title">Startups Incubated</div>
                  <div className="hc-val">{stats.startups || '50'}+</div>
                </div>
              </div>
              <div className="hero-card hc-2 glass-card">
                <div className="hc-icon">🤝</div>
                <div className="hc-info">
                  <div className="hc-title">MoU Partners</div>
                  <div className="hc-val">{stats.mous || '25'}+</div>
                </div>
              </div>
              <div className="hero-card hc-3 glass-card">
                <div className="hc-icon">📅</div>
                <div className="hc-info">
                  <div className="hc-title">Events Hosted</div>
                  <div className="hc-val">{stats.events || '100'}+</div>
                </div>
              </div>
              <div className="hero-central glass-card">
                <div className="central-ring" />
                <div className="central-content">
                  <div className="central-icon">💡</div>
                  <div className="central-label">Innovation Hub</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="hero-stats container"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          {[
            { val: `${stats.startups || 50}+`, label: 'Startups Launched' },
            { val: `${stats.events || 100}+`, label: 'Events Conducted' },
            { val: `${stats.mous || 25}+`, label: 'MoU Partners' },
            { val: `${stats.team || 40}+`, label: 'Team Members' },
            { val: '₹10Cr+', label: 'Funding Raised' },
          ].map((s) => (
            <div key={s.label} className="hero-stat">
              <div className="hs-val">{s.val}</div>
              <div className="hs-label">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ── FEATURES ── */}
      <section className="section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-tag">What We Do</span>
            <h2 className="section-title">Empowering <span>Student Entrepreneurs</span></h2>
            <p className="section-subtitle">
              EDC provides a complete ecosystem for your entrepreneurial journey from ideation to incubation.
            </p>
          </motion.div>

          <div className="features-grid">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                className="feature-card glass-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="feature-icon">{f.icon}</div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
                <div className="feature-arrow">→</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── JOURNEY ── */}
      <section className="section journey-section">
        <div className="journey-bg">
          <div className="gradient-orb" style={{ width: 500, height: 500, background: 'radial-gradient(circle, rgba(67,233,123,0.08) 0%, transparent 70%)', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }} />
        </div>
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-tag">The Process</span>
            <h2 className="section-title">Your <span>Startup Journey</span></h2>
          </motion.div>

          <div className="journey-steps">
            {journeySteps.map((s, i) => (
              <motion.div
                key={s.num}
                className="journey-step"
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <div className="js-num">{s.num}</div>
                <div className="js-content glass-card">
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
                {i < journeySteps.length - 1 && <div className="js-line" />}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── UPCOMING EVENTS ── */}
      {upcomingEvents.length > 0 && (
        <section className="section">
          <div className="container">
            <motion.div
              className="section-header"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="section-tag">What's Coming</span>
              <h2 className="section-title">Upcoming <span>Events</span></h2>
            </motion.div>

            <div className="grid-3">
              {upcomingEvents.map((ev, i) => (
                <motion.div
                  key={ev._id}
                  className="event-preview glass-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="ep-category">
                    <span className="badge badge-upcoming">{ev.category}</span>
                  </div>
                  <h3 className="ep-title">{ev.title}</h3>
                  <p className="ep-desc">{ev.description?.substring(0, 100)}...</p>
                  <div className="ep-meta">
                    <span>📅 {new Date(ev.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    {ev.venue && <span>📍 {ev.venue}</span>}
                  </div>
                </motion.div>
              ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: 40 }}>
              <Link to="/events" className="btn btn-outline btn-lg">View All Events →</Link>
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      <section className="section cta-section">
        <div className="container">
          <motion.div
            className="cta-box glass-card"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="cta-glow" />
            <span className="section-tag">Ready to Begin?</span>
            <h2 className="cta-title">Turn Your Vision Into Reality</h2>
            <p className="cta-desc">
              Join hundreds of students who have transformed their ideas into successful startups with EDC's support.
            </p>
            <div className="cta-actions">
              <Link to="/startup-submission" className="btn btn-primary btn-lg">Launch Your Startup</Link>
              <Link to="/contact" className="btn btn-outline btn-lg">Get In Touch</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
