import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Footer.css';

const footerLinks = {
  'Quick Links': [
    { to: '/about', label: 'About EDC' },
    { to: '/events', label: 'Events' },
    { to: '/startup-submission', label: 'Submit Startup' },
    { to: '/contact', label: 'Contact Us' },
  ],
  'Programs': [
    { to: '/skill-development', label: 'Skill Development' },
    { to: '/csr-activities', label: 'CSR Activities' },
    { to: '/women-empowerment', label: 'Women Empowerment' },
    { to: '/outreach-programs', label: 'Outreach Programs' },
  ],
  'Partnerships': [
    { to: '/mou-partnerships', label: 'MoU Partnerships' },
    { to: '/industrial-collaboration', label: 'Industrial Collaboration' },
  ]
};

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-glow" />
      <div className="container">
        <div className="footer-top">
          <motion.div
            className="footer-brand"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="footer-logo">
              <div className="logo-icon">E</div>
              <div>
                <div className="logo-title">EDC</div>
                <div className="logo-sub">Entrepreneurship Development Cell</div>
              </div>
            </div>
            <p className="footer-tagline">
              Nurturing innovation, fostering entrepreneurship, and building tomorrow's industry leaders through education, mentorship, and real-world experience.
            </p>
            <div className="footer-social">
              <a href="#" className="social-link" aria-label="LinkedIn">in</a>
              <a href="#" className="social-link" aria-label="Twitter">𝕏</a>
              <a href="#" className="social-link" aria-label="Instagram">◎</a>
              <a href="#" className="social-link" aria-label="YouTube">▶</a>
            </div>
          </motion.div>

          {Object.entries(footerLinks).map(([group, links], i) => (
            <motion.div
              key={group}
              className="footer-col"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i + 1) * 0.1 }}
            >
              <h4 className="footer-col-title">{group}</h4>
              <ul className="footer-links">
                {links.map(link => (
                  <li key={link.to}>
                    <Link to={link.to} className="footer-link">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Entrepreneurship Development Cell. All rights reserved.</p>
          <p>Built with ❤️ to empower student entrepreneurs.</p>
        </div>
      </div>
    </footer>
  );
}
