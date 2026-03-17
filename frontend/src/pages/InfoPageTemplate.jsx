import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const pageData = {
  'skill-development': {
    tag: 'Skill Development',
    title: 'Skill Development',
    subtitle: 'Programs',
    desc: 'Comprehensive skill-building programs designed to bridge the gap between academic learning and industry requirements.',
    programs: [
      { icon: '💻', title: 'Tech Bootcamps', desc: 'Intensive coding bootcamps covering web dev, AI/ML, mobile development, and cloud computing over 4-8 weeks.' },
      { icon: '📊', title: 'Business Analytics', desc: 'Data-driven decision making, financial modelling, market research, and business intelligence workshops.' },
      { icon: '🎨', title: 'Design Thinking', desc: 'Human-centered design principles, UI/UX, prototyping, and product design masterclasses.' },
      { icon: '🗣️', title: 'Communication & Leadership', desc: 'Public speaking, negotiation, team management, and leadership development programs.' },
      { icon: '💰', title: 'Financial Literacy', desc: 'Investment basics, startup funding models, accounting, and financial planning for entrepreneurs.' },
      { icon: '🌐', title: 'Digital Marketing', desc: 'SEO, social media strategy, content marketing, and growth hacking workshops.' },
    ],
    stats: [{ val: '200+', label: 'Students Trained' }, { val: '30+', label: 'Workshops' }, { val: '15+', label: 'Expert Trainers' }, { val: '95%', label: 'Satisfaction Rate' }],
  },
  'csr-activities': {
    tag: 'CSR Activities',
    title: 'Corporate Social',
    subtitle: 'Responsibility',
    desc: 'Creating meaningful impact in the community through education, sustainability, and social entrepreneurship initiatives.',
    programs: [
      { icon: '📚', title: 'Digital Literacy Drive', desc: 'Teaching digital skills to underserved communities, bridging the digital divide.' },
      { icon: '🌱', title: 'Green Campus Initiative', desc: 'Sustainability projects, tree plantation drives, and eco-friendly entrepreneurship.' },
      { icon: '🏥', title: 'Health Awareness Camps', desc: 'Free health check-ups, mental wellness workshops, and medical startup showcases.' },
      { icon: '🎓', title: 'Scholarship Programs', desc: 'Supporting deserving students with grants, mentorship, and career counseling.' },
      { icon: '🤝', title: 'NGO Partnerships', desc: 'Collaborating with NGOs to channel student skills towards social impact projects.' },
      { icon: '♻️', title: 'Waste Management', desc: 'Student-led waste management and upcycling initiatives across campus.' },
    ],
    stats: [{ val: '5000+', label: 'Lives Impacted' }, { val: '25+', label: 'CSR Projects' }, { val: '10+', label: 'NGO Partners' }, { val: '₹15L', label: 'Resources Mobilized' }],
  },
  'women-empowerment': {
    tag: 'Women Empowerment',
    title: 'Empowering Women',
    subtitle: 'Entrepreneurs',
    desc: 'Breaking barriers and building platforms for women to lead, innovate, and create impactful ventures.',
    programs: [
      { icon: '👩‍💼', title: 'She Leads Program', desc: 'Exclusive mentorship and leadership program connecting aspiring women entrepreneurs with successful female leaders.' },
      { icon: '🏆', title: 'Women Startup Challenge', desc: 'Annual competition exclusively for women founders with seed funding and incubation opportunities.' },
      { icon: '🌟', title: 'STEM for Women', desc: 'Workshops and bootcamps encouraging women to pursue careers in technology and innovation.' },
      { icon: '💬', title: 'Networking Events', desc: 'Curated networking sessions connecting women professionals, investors, and entrepreneurs.' },
      { icon: '📖', title: 'Success Stories', desc: 'Monthly speaker series featuring inspiring women founders sharing their entrepreneurship journeys.' },
      { icon: '🤝', title: 'Industry Mentoring', desc: 'One-on-one mentoring with women leaders from top companies for career and business guidance.' },
    ],
    stats: [{ val: '300+', label: 'Women Participants' }, { val: '20+', label: 'Women Startups' }, { val: '15+', label: 'Mentors' }, { val: '8+', label: 'Annual Events' }],
  },
  'mou-partnerships': {
    tag: 'MoU Partnerships',
    title: 'Our MoU',
    subtitle: 'Network',
    desc: 'A robust network of memorandums of understanding with leading institutions, corporations, and organizations globally.',
    programs: [
      { icon: '🏭', title: 'Industry Partners', desc: 'MoUs with Fortune 500 companies providing internships, live projects, and placement opportunities.' },
      { icon: '🎓', title: 'Academic Institutions', desc: 'Collaborations with IITs, NITs, and international universities for joint research and exchange programs.' },
      { icon: '🏛️', title: 'Government Bodies', desc: 'Partnerships with MSME, Startup India, DPIIT for policy support and government funding access.' },
      { icon: '💼', title: 'VC & Angel Networks', desc: 'Connections with top venture capital firms and angel investors for startup funding.' },
      { icon: '🌍', title: 'International Partners', desc: 'Global partnerships enabling student exchange, international exposure, and cross-border collaborations.' },
      { icon: '🔬', title: 'R&D Centers', desc: 'Access to cutting-edge research facilities and technology transfer from leading R&D organizations.' },
    ],
    stats: [{ val: '40+', label: 'Active MoUs' }, { val: '15+', label: 'Industry Partners' }, { val: '8+', label: 'Academic MoUs' }, { val: '5+', label: 'International' }],
  },
  'industrial-collaboration': {
    tag: 'Industrial Collaboration',
    title: 'Industry',
    subtitle: 'Collaboration',
    desc: 'Bridging the academia-industry gap through real-world projects, guest lectures, and collaborative research.',
    programs: [
      { icon: '🔧', title: 'Live Projects', desc: 'Students work on real industry problems under the guidance of company experts.' },
      { icon: '🎤', title: 'Guest Lecture Series', desc: 'Weekly talks from industry professionals, CEOs, and domain experts.' },
      { icon: '🏢', title: 'Industry Visits', desc: 'Organized visits to manufacturing plants, tech companies, and startups.' },
      { icon: '📑', title: 'Internship Programs', desc: 'Structured internship placements at partner companies for hands-on experience.' },
      { icon: '🔬', title: 'Joint Research', desc: 'Collaborative research projects between faculty, students, and industry experts.' },
      { icon: '🚀', title: 'Incubation Support', desc: 'Industry mentors guiding startups from ideation to market launch.' },
    ],
    stats: [{ val: '50+', label: 'Industry Partners' }, { val: '200+', label: 'Internships' }, { val: '100+', label: 'Guest Lectures' }, { val: '30+', label: 'Live Projects' }],
  },
  'outreach-programs': {
    tag: 'Outreach Programs',
    title: 'Community',
    subtitle: 'Outreach',
    desc: 'Taking entrepreneurship beyond campus walls through awareness campaigns, school programs, and rural outreach.',
    programs: [
      { icon: '🏫', title: 'School Entrepreneurship', desc: 'Inspiring young minds in schools with basic entrepreneurship and innovation workshops.' },
      { icon: '🌾', title: 'Rural Startup Initiative', desc: 'Supporting agritech and rural innovation by connecting student innovators with farmers.' },
      { icon: '📡', title: 'Awareness Campaigns', desc: 'City-wide campaigns promoting entrepreneurship culture and government startup schemes.' },
      { icon: '🎪', title: 'Startup Fairs', desc: 'Annual fairs showcasing student startups to investors, media, and the general public.' },
      { icon: '📻', title: 'Media Outreach', desc: 'Podcasts, YouTube series, and press coverage highlighting student entrepreneurship success stories.' },
      { icon: '🤲', title: 'Community Volunteering', desc: 'Student volunteers engaging communities in skill-building and entrepreneurship education.' },
    ],
    stats: [{ val: '10,000+', label: 'People Reached' }, { val: '50+', label: 'Schools Covered' }, { val: '20+', label: 'Events' }, { val: '100+', label: 'Volunteers' }],
  },
};

export function createInfoPage(pageKey) {
  return function InfoPage() {
    const data = pageData[pageKey];
    return (
      <div>
        <div className="page-header">
          <div className="page-header-bg" />
          <div className="container" style={{ position: 'relative', zIndex: 2 }}>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
              <span className="section-tag">{data.tag}</span>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem,6vw,4rem)', fontWeight: 800, marginBottom: 16 }}>
                {data.title}<br />
                <span style={{ background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  {data.subtitle}
                </span>
              </h1>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: 600, margin: '0 auto' }}>{data.desc}</p>
            </motion.div>
          </div>
        </div>

        {/* Stats bar */}
        <div style={{ background: 'rgba(108,99,255,0.05)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)', padding: '40px 0' }}>
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: 24 }}>
              {data.stats.map(s => (
                <motion.div key={s.label} style={{ textAlign: 'center' }}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 800, background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{s.val}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontFamily: 'var(--font-display)', marginTop: 4 }}>{s.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Programs */}
        <section className="section">
          <div className="container">
            <motion.div className="section-header" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <span className="section-tag">Our Initiatives</span>
              <h2 className="section-title">Key <span>Programs</span></h2>
            </motion.div>
            <div className="grid-3">
              {data.programs.map((p, i) => (
                <motion.div key={p.title} className="glass-card"
                  style={{ padding: '32px 28px' }}
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                  <div style={{ fontSize: 40, marginBottom: 16, display: 'block' }}>{p.icon}</div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, marginBottom: 10 }}>{p.title}</h3>
                  <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{p.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <motion.div
              className="glass-card"
              style={{ textAlign: 'center', padding: '60px 40px' }}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            >
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 700, marginBottom: 16 }}>
                Get <span style={{ background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Involved</span>
              </h2>
              <p style={{ color: 'var(--text-secondary)', maxWidth: 480, margin: '0 auto 32px', lineHeight: 1.7 }}>
                Interested in participating or collaborating in our {data.tag} programs? Reach out today.
              </p>
              <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link to="/contact" className="btn btn-primary btn-lg">Contact Us</Link>
                <Link to="/events" className="btn btn-outline btn-lg">View Events</Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    );
  };
}

export default createInfoPage;
