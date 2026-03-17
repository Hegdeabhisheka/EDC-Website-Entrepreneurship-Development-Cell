import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { getContacts, updateContact } from '../../utils/api';
import AdminSidebar from './AdminSidebar';
import './Admin.css';

export default function AdminContacts() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('all');

  const load = () => {
    setLoading(true);
    const params = { limit: 50 };
    if (filter !== 'all') params.status = filter;
    getContacts(params).then(r => setContacts(r.data.data)).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, [filter]);

  const markStatus = async (id, status) => {
    try {
      await updateContact(id, { status });
      toast.success(`Marked as ${status}`);
      load();
    } catch { toast.error('Update failed'); }
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-main">
        <div className="admin-header">
          <div>
            <h1 className="admin-page-title">Messages</h1>
            <p className="admin-page-sub">Manage contact form submissions</p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {['all','new','read','replied'].map(s => (
              <button key={s} className={`filter-pill ${filter === s ? 'active' : ''}`} onClick={() => setFilter(s)}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="page-loader"><div className="spinner" /></div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 340px' : '1fr', gap: 24 }}>
            <div className="glass-card" style={{ overflow: 'hidden' }}>
              <table className="data-table">
                <thead>
                  <tr><th>Name</th><th>Email</th><th>Subject</th><th>Category</th><th>Status</th><th>Date</th></tr>
                </thead>
                <tbody>
                  {contacts.length === 0 ? (
                    <tr><td colSpan={6} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 40 }}>No messages.</td></tr>
                  ) : contacts.map(c => (
                    <tr key={c._id} onClick={() => { setSelected(c); markStatus(c._id, 'read'); }} style={{ cursor: 'pointer' }}>
                      <td style={{ fontWeight: 600 }}>{c.name}</td>
                      <td style={{ color: 'var(--text-secondary)', fontSize: 12 }}>{c.email}</td>
                      <td>{c.subject}</td>
                      <td><span className="badge badge-upcoming">{c.category}</span></td>
                      <td><span className={`badge badge-${c.status === 'new' ? 'upcoming' : c.status === 'replied' ? 'approved' : 'completed'}`}>{c.status}</span></td>
                      <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>{new Date(c.createdAt).toLocaleDateString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {selected && (
              <motion.div className="glass-card" style={{ padding: 28 }}
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem' }}>{selected.subject}</h2>
                  <button className="btn btn-ghost btn-sm" onClick={() => setSelected(null)}>✕</button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {[['From', selected.name], ['Email', selected.email], ['Phone', selected.phone || 'N/A'], ['Category', selected.category]].map(([l, v]) => (
                    <div key={l}>
                      <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontFamily: 'var(--font-display)', marginBottom: 2 }}>{l}</div>
                      <div style={{ fontSize: 13 }}>{v}</div>
                    </div>
                  ))}
                  <div>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontFamily: 'var(--font-display)', marginBottom: 8 }}>Message</div>
                    <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7, background: 'var(--color-surface)', padding: 16, borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }}>{selected.message}</p>
                  </div>
                  <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                    <button className="btn btn-success btn-sm" onClick={() => markStatus(selected._id, 'replied')}>✓ Mark Replied</button>
                    <a href={`mailto:${selected.email}?subject=Re: ${selected.subject}`} className="btn btn-primary btn-sm">Reply via Email</a>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
