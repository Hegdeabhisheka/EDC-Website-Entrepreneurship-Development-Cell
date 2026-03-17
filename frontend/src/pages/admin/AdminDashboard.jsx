import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { getAdminStats } from '../../utils/api';
import AdminSidebar from './AdminSidebar';
import './Admin.css';

export default function AdminDashboard() {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAdminStats()
      .then(r => setStats(r.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const statCards = stats ? [
    { label: 'Total Events', val: stats.events.total, sub: `${stats.events.upcoming} upcoming`, icon: '📅', color: '#6c63ff' },
    { label: 'Total Startups', val: stats.startups.total, sub: `${stats.startups.pending} pending review`, icon: '🚀', color: '#ff6584' },
    { label: 'New Messages', val: stats.contacts.new, sub: `${stats.contacts.total} total messages`, icon: '📩', color: '#43e97b' },
    { label: 'Active MoUs', val: stats.mous, sub: 'Active partnerships', icon: '🤝', color: '#fa8231' },
  ] : [];

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-main">
        <div className="admin-header">
          <div>
            <h1 className="admin-page-title">Dashboard</h1>
            <p className="admin-page-sub">Welcome back, {user?.name}</p>
          </div>
          <div className="admin-header-actions">
            <Link to="/" className="btn btn-ghost btn-sm">← Website</Link>
            <button onClick={() => { logoutUser(); navigate('/'); }} className="btn btn-outline btn-sm">Logout</button>
          </div>
        </div>

        {loading ? (
          <div className="page-loader"><div className="spinner" /></div>
        ) : (
          <>
            {/* Stat Cards */}
            <div className="stat-cards">
              {statCards.map((card, i) => (
                <motion.div
                  key={card.label}
                  className="stat-card glass-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="sc-icon" style={{ background: `${card.color}20`, color: card.color }}>{card.icon}</div>
                  <div className="sc-val" style={{ color: card.color }}>{card.val}</div>
                  <div className="sc-label">{card.label}</div>
                  <div className="sc-sub">{card.sub}</div>
                </motion.div>
              ))}
            </div>

            <div className="admin-grid">
              {/* Recent Startups */}
              <motion.div
                className="admin-section glass-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className="as-header">
                  <h2>Recent Startups</h2>
                  <Link to="/admin/startups" className="btn btn-ghost btn-sm">View All</Link>
                </div>
                <div className="as-table">
                  {stats?.recent.startups.length === 0 ? (
                    <p className="empty-msg">No startup submissions yet</p>
                  ) : stats?.recent.startups.map(s => (
                    <div key={s._id} className="as-row">
                      <div className="as-info">
                        <div className="as-name">{s.startupName}</div>
                        <div className="as-meta">{s.founderName} • {s.domain}</div>
                      </div>
                      <span className={`badge badge-${s.status}`}>{s.status}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Upcoming Events */}
              <motion.div
                className="admin-section glass-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <div className="as-header">
                  <h2>Upcoming Events</h2>
                  <Link to="/admin/events" className="btn btn-ghost btn-sm">Manage</Link>
                </div>
                <div className="as-table">
                  {stats?.recent.upcomingEvents.length === 0 ? (
                    <p className="empty-msg">No upcoming events</p>
                  ) : stats?.recent.upcomingEvents.map(ev => (
                    <div key={ev._id} className="as-row">
                      <div className="as-info">
                        <div className="as-name">{ev.title}</div>
                        <div className="as-meta">{new Date(ev.date).toLocaleDateString('en-IN')} • {ev.venue || 'TBD'}</div>
                      </div>
                      <span className="badge badge-upcoming">{ev.category}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Recent Messages */}
              <motion.div
                className="admin-section glass-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                style={{ gridColumn: '1 / -1' }}
              >
                <div className="as-header">
                  <h2>Recent Messages</h2>
                  <Link to="/admin/contacts" className="btn btn-ghost btn-sm">View All</Link>
                </div>
                <div className="as-table">
                  {stats?.recent.contacts.length === 0 ? (
                    <p className="empty-msg">No messages yet</p>
                  ) : stats?.recent.contacts.map(c => (
                    <div key={c._id} className="as-row">
                      <div className="as-info">
                        <div className="as-name">{c.name} — {c.subject}</div>
                        <div className="as-meta">{c.email} • {new Date(c.createdAt).toLocaleDateString('en-IN')}</div>
                      </div>
                      <span className={`badge badge-${c.status === 'new' ? 'upcoming' : 'completed'}`}>{c.status}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
