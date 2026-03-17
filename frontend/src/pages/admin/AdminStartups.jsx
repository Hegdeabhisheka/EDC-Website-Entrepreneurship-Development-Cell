import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { getStartups, updateStartupStatus, deleteStartup } from '../../utils/api';
import AdminSidebar from './AdminSidebar';
import './Admin.css';

export default function AdminStartups() {
  const [startups, setStartups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');

  const load = () => {
    setLoading(true);
    const params = { limit: 50 };
    if (statusFilter !== 'all') params.status = statusFilter;
    getStartups(params).then(r => setStartups(r.data.data)).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, [statusFilter]);

  const handleStatus = async (id, status) => {
    try {
      await updateStartupStatus(id, { status });
      toast.success(`Startup marked as ${status}`);
      load();
      setSelected(null);
    } catch { toast.error('Update failed'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this startup?')) return;
    try {
      await deleteStartup(id);
      toast.success('Startup deleted');
      load();
      setSelected(null);
    } catch { toast.error('Delete failed'); }
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-main">
        <div className="admin-header">
          <div>
            <h1 className="admin-page-title">Startups</h1>
            <p className="admin-page-sub">Review and manage startup submissions</p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {['all','pending','under-review','approved','rejected','incubated'].map(s => (
              <button key={s} className={`filter-pill ${statusFilter === s ? 'active' : ''}`} onClick={() => setStatusFilter(s)}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="page-loader"><div className="spinner" /></div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 380px' : '1fr', gap: 24 }}>
            <div className="glass-card" style={{ overflow: 'hidden' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Startup</th>
                    <th>Founder</th>
                    <th>Domain</th>
                    <th>Stage</th>
                    <th>Status</th>
                    <th>Submitted</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {startups.length === 0 ? (
                    <tr><td colSpan={7} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 40 }}>No startup submissions found.</td></tr>
                  ) : startups.map(s => (
                    <tr key={s._id} onClick={() => setSelected(s)} style={{ cursor: 'pointer' }}>
                      <td style={{ fontWeight: 600 }}>{s.startupName}</td>
                      <td>{s.founderName}</td>
                      <td><span className="badge badge-upcoming">{s.domain}</span></td>
                      <td style={{ color: 'var(--text-secondary)', fontSize: 12 }}>{s.stage}</td>
                      <td><span className={`badge badge-${s.status === 'approved' || s.status === 'incubated' ? 'approved' : s.status === 'rejected' ? 'rejected' : 'pending'}`}>{s.status}</span></td>
                      <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>{new Date(s.submittedAt).toLocaleDateString('en-IN')}</td>
                      <td onClick={e => e.stopPropagation()}>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(s._id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {selected && (
              <motion.div className="glass-card startup-detail" style={{ padding: 28 }}
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem' }}>{selected.startupName}</h2>
                  <button className="btn btn-ghost btn-sm" onClick={() => setSelected(null)}>✕</button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {[
                    ['Founder', selected.founderName],
                    ['Email', selected.email],
                    ['Phone', selected.phone],
                    ['Domain', selected.domain],
                    ['Stage', selected.stage],
                    ['Team Size', selected.teamSize],
                    ['Website', selected.website || 'N/A'],
                    ['Funding Needed', selected.fundingRequired ? `Yes — ₹${selected.fundingAmount || 'TBD'}` : 'No'],
                  ].map(([l, v]) => (
                    <div key={l}>
                      <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontFamily: 'var(--font-display)', marginBottom: 2 }}>{l}</div>
                      <div style={{ fontSize: 13, color: 'var(--text-primary)', textTransform: 'capitalize' }}>{v}</div>
                    </div>
                  ))}
                  {selected.description && (
                    <div>
                      <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontFamily: 'var(--font-display)', marginBottom: 4 }}>Description</div>
                      <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{selected.description}</p>
                    </div>
                  )}
                  <div>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontFamily: 'var(--font-display)', marginBottom: 8 }}>Update Status</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {['pending','under-review','approved','rejected','incubated'].map(st => (
                        <button key={st} className={`filter-pill ${selected.status === st ? 'active' : ''}`}
                          onClick={() => handleStatus(selected._id, st)} style={{ fontSize: 11 }}>
                          {st}
                        </button>
                      ))}
                    </div>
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
