import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { login } from '../../utils/api';
import { useAuth } from '../../context/AuthContext';
import './Admin.css';

export default function AdminLogin() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await login(form);
      if (res.data.user.role !== 'admin') {
        toast.error('Admin access only');
        return;
      }
      loginUser(res.data.token, res.data.user);
      toast.success('Welcome back, Admin!');
      navigate('/admin');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-bg">
        <div className="gradient-orb" style={{ width: 500, height: 500, background: 'radial-gradient(circle, rgba(108,99,255,0.2) 0%, transparent 70%)', top: '20%', left: '30%' }} />
      </div>

      <Link to="/" className="back-home">← Back to Website</Link>

      <motion.div
        className="admin-login-box glass-card"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="login-header">
          <div className="login-logo">
            <div style={{
              width: 56, height: 56,
              background: 'var(--gradient-primary)',
              borderRadius: 14,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-display)',
              fontSize: 24, fontWeight: 800, color: '#fff'
            }}>E</div>
          </div>
          <h1>Admin Portal</h1>
          <p>EDC Dashboard — Authorized Access Only</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              className="form-input"
              type="email"
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              required
              placeholder="admin@edc.com"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              className="form-input"
              type="password"
              value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              required
              placeholder="••••••••"
            />
          </div>
          <button type="submit" className="btn btn-primary btn-lg" disabled={loading} style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}>
            {loading ? 'Signing In...' : '🔐 Sign In'}
          </button>
        </form>

        <div className="seed-hint">
          <p>First time? Run <code>POST /api/auth/seed-admin</code> to create the admin account.</p>
        </div>
      </motion.div>
    </div>
  );
}
