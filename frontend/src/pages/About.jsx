import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './About.css';

const values = [
  { icon: '🎯', title: 'Innovation First', desc: 'We prioritize creative thinking and disruptive ideas that challenge the status quo.' },
  { icon: '🤝', title: 'Collaboration', desc: 'Building a culture where students, faculty, and industry experts grow together.' },
  { icon: '💪', title: 'Resilience', desc: 'Empowering entrepreneurs to embrace failure as a stepping stone to success.' },
  { icon: '🌱', title: 'Impact', desc: 'Creating ventures that solve real-world problems and drive social change.' },
];

const milestones = [
  { year: '2018', title: 'EDC Founded', desc: 'Established with a vision to nurture student entrepreneurs.' },
  { year: '2019', title: 'First Cohort', desc: 'Launched first startup incubation cohort with 10 startups.' },
  { year: '2020', title: 'Digital Pivot', desc: 'Moved programs online, expanded reach nationally.' },
  { year: '2021', title: 'Industry MoUs', desc: 'Signed 15+ MoUs with leading companies and institutions.' },
  { year: '2022', title: 'Funding Milestone', desc: 'Portfolio startups raised ₹5 Crore in total funding.' },
  { year: '2023', title: 'National Recognition', desc: 'Ranked among Top 10 college EDCs in India.' },
  { year: '2024', title: 'Scale Up', desc: '₹10Cr+ in funding, 50+ startups incubated and growing.' },
];

export default function About() {
  return (
    <div className="about-page">
      {/* Header */}
      <div className="page-header">
        <div className="page-header-bg" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="section-tag">About Us</span>
            <h1>Entrepreneurship<br /><span className="gradient-text">Development Cell</span></h1>
            <p>Building the entrepreneurial ecosystem for the next generation of innovators and industry leaders.</p>
          </motion.div>
        </div>
      </div>

      {/* Mission & Vision */}
      <section className="section">
        <div className="container">
          <div className="grid-2">
            <motion.div
              className="mv-card glass-card"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="mv-icon">🎯</div>
              <h2>Our Mission</h2>
              <p>To foster a culture of innovation and entrepreneurship among students by providing mentorship, resources, networking opportunities, and a supportive ecosystem that empowers them to transform their ideas into sustainable ventures that create value for society.</p>
            </motion.div>
            <motion.div
              className="mv-card glass-card"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="mv-icon">🔭</div>
              <h2>Our Vision</h2>
              <p>To be the premier student entrepreneurship hub in India, recognized for producing world-class startups, industry-ready innovators, and socially responsible business leaders who drive economic growth and social progress through technology and creativity.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section" style={{ background: 'rgba(108,99,255,0.03)' }}>
        <div className="container">
          <motion.div className="section-header" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="section-tag">Core Values</span>
            <h2 className="section-title">What <span>Drives Us</span></h2>
          </motion.div>
          <div className="grid-4">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                className="value-card glass-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="value-icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section">
        <div className="container">
          <motion.div className="section-header" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="section-tag">Our Journey</span>
            <h2 className="section-title">EDC <span>Timeline</span></h2>
          </motion.div>
          <div className="timeline">
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="tl-dot" />
                <div className="tl-content glass-card">
                  <span className="tl-year">{m.year}</span>
                  <h3>{m.title}</h3>
                  <p>{m.desc}</p>
                </div>
              </motion.div>
            ))}
            <div className="tl-line" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <motion.div
            className="about-cta glass-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', padding: '60px 40px' }}
          >
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 700, marginBottom: 16 }}>
              Be Part of Our <span className="gradient-text">Story</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 32, maxWidth: 480, margin: '0 auto 32px' }}>
              Join EDC and be part of a movement that is reshaping the future of entrepreneurship in India.
            </p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/startup-submission" className="btn btn-primary btn-lg">Submit Your Startup</Link>
              <Link to="/contact" className="btn btn-outline btn-lg">Get Involved</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
