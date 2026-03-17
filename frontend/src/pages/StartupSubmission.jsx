import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { submitStartup } from '../utils/api';
import './StartupSubmission.css';

const steps = ['Founder Info', 'Startup Details', 'Business Model', 'Review & Submit'];

export default function StartupSubmission() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    founderName: '', email: '', phone: '', college: '',
    startupName: '', domain: '', stage: '', description: '',
    problem: '', solution: '', targetMarket: '', businessModel: '',
    teamSize: 1, website: '', linkedIn: '', fundingRequired: false, fundingAmount: ''
  });

  const update = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const next = () => setStep(s => Math.min(s + 1, steps.length - 1));
  const prev = () => setStep(s => Math.max(s - 1, 0));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await submitStartup(form);
      toast.success('🎉 Startup submitted successfully! We will review and contact you soon.');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Submission failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="startup-page">
      <div className="page-header">
        <div className="page-header-bg" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="section-tag">Submit Your Idea</span>
            <h1>Launch Your <span className="gradient-text">Startup</span></h1>
            <p>Take the first step towards turning your idea into a successful venture.</p>
          </motion.div>
        </div>
      </div>

      <section className="section">
        <div className="container-sm">
          {/* Step indicators */}
          <motion.div
            className="steps-indicator"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {steps.map((s, i) => (
              <div key={s} className={`step-dot ${i <= step ? 'active' : ''} ${i < step ? 'done' : ''}`}>
                <div className="step-num">{i < step ? '✓' : i + 1}</div>
                <div className="step-label">{s}</div>
              </div>
            ))}
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            className="startup-form glass-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {/* Step 0: Founder Info */}
            {step === 0 && (
              <div className="form-step">
                <h2 className="step-title">Founder Information</h2>
                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input className="form-input" name="founderName" value={form.founderName} onChange={update} required placeholder="Your full name" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input className="form-input" type="email" name="email" value={form.email} onChange={update} required placeholder="your@email.com" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone Number *</label>
                    <input className="form-input" name="phone" value={form.phone} onChange={update} required placeholder="+91 XXXXXXXXXX" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">College / University</label>
                    <input className="form-input" name="college" value={form.college} onChange={update} placeholder="Your institution" />
                  </div>
                </div>
              </div>
            )}

            {/* Step 1: Startup Details */}
            {step === 1 && (
              <div className="form-step">
                <h2 className="step-title">Startup Details</h2>
                <div className="form-group">
                  <label className="form-label">Startup Name *</label>
                  <input className="form-input" name="startupName" value={form.startupName} onChange={update} required placeholder="Your startup name" />
                </div>
                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Domain / Sector *</label>
                    <select className="form-select" name="domain" value={form.domain} onChange={update} required>
                      <option value="">Select Domain</option>
                      <option value="tech">Technology</option>
                      <option value="social">Social Impact</option>
                      <option value="health">Healthcare</option>
                      <option value="education">Education</option>
                      <option value="fintech">FinTech</option>
                      <option value="agritech">AgriTech</option>
                      <option value="ecommerce">E-Commerce</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Current Stage *</label>
                    <select className="form-select" name="stage" value={form.stage} onChange={update} required>
                      <option value="">Select Stage</option>
                      <option value="idea">Idea Stage</option>
                      <option value="prototype">Prototype</option>
                      <option value="mvp">MVP Built</option>
                      <option value="growth">Growth Stage</option>
                      <option value="scaling">Scaling</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Brief Description *</label>
                  <textarea className="form-textarea" name="description" value={form.description} onChange={update} required placeholder="Describe your startup in 2-3 sentences..." rows={4} />
                </div>
                <div className="form-group">
                  <label className="form-label">Problem You're Solving</label>
                  <textarea className="form-textarea" name="problem" value={form.problem} onChange={update} placeholder="What problem does your startup solve?" rows={3} />
                </div>
                <div className="form-group">
                  <label className="form-label">Your Solution</label>
                  <textarea className="form-textarea" name="solution" value={form.solution} onChange={update} placeholder="How does your product/service solve it?" rows={3} />
                </div>
              </div>
            )}

            {/* Step 2: Business Model */}
            {step === 2 && (
              <div className="form-step">
                <h2 className="step-title">Business Model & Team</h2>
                <div className="form-group">
                  <label className="form-label">Target Market</label>
                  <input className="form-input" name="targetMarket" value={form.targetMarket} onChange={update} placeholder="Who are your primary customers?" />
                </div>
                <div className="form-group">
                  <label className="form-label">Business Model</label>
                  <textarea className="form-textarea" name="businessModel" value={form.businessModel} onChange={update} placeholder="How does your startup make money?" rows={3} />
                </div>
                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Team Size</label>
                    <input className="form-input" type="number" name="teamSize" value={form.teamSize} onChange={update} min={1} max={100} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Website (if any)</label>
                    <input className="form-input" name="website" value={form.website} onChange={update} placeholder="https://yourstartup.com" />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">LinkedIn Profile</label>
                  <input className="form-input" name="linkedIn" value={form.linkedIn} onChange={update} placeholder="https://linkedin.com/in/yourprofile" />
                </div>
                <div className="form-group funding-group">
                  <label className="checkbox-label">
                    <input type="checkbox" name="fundingRequired" checked={form.fundingRequired} onChange={update} />
                    <span>Looking for funding?</span>
                  </label>
                </div>
                {form.fundingRequired && (
                  <div className="form-group">
                    <label className="form-label">Funding Amount Required (₹)</label>
                    <input className="form-input" type="number" name="fundingAmount" value={form.fundingAmount} onChange={update} placeholder="e.g. 500000" />
                  </div>
                )}
              </div>
            )}

            {/* Step 3: Review */}
            {step === 3 && (
              <div className="form-step">
                <h2 className="step-title">Review & Submit</h2>
                <div className="review-grid">
                  {[
                    { label: 'Founder', value: form.founderName },
                    { label: 'Email', value: form.email },
                    { label: 'Startup', value: form.startupName },
                    { label: 'Domain', value: form.domain },
                    { label: 'Stage', value: form.stage },
                    { label: 'Team Size', value: form.teamSize },
                    { label: 'Website', value: form.website || 'Not provided' },
                    { label: 'Funding Needed', value: form.fundingRequired ? `Yes — ₹${form.fundingAmount || 'TBD'}` : 'No' },
                  ].map(item => (
                    <div key={item.label} className="review-item">
                      <span className="review-label">{item.label}</span>
                      <span className="review-value">{item.value}</span>
                    </div>
                  ))}
                </div>
                <div className="review-desc glass-card" style={{ padding: 20, marginTop: 20 }}>
                  <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>{form.description}</p>
                </div>
                <div className="submit-notice">
                  <p>✅ By submitting, you agree that the information provided is accurate. Our team will review your application and contact you within 5-7 business days.</p>
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="form-navigation">
              {step > 0 && (
                <button type="button" className="btn btn-outline" onClick={prev}>← Previous</button>
              )}
              <div style={{ flex: 1 }} />
              {step < steps.length - 1 ? (
                <button type="button" className="btn btn-primary" onClick={next}>Next Step →</button>
              ) : (
                <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
                  {loading ? 'Submitting...' : '🚀 Submit Startup'}
                </button>
              )}
            </div>
          </motion.form>
        </div>
      </section>
    </div>
  );
}
