import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { getEvents, createEvent, updateEvent, deleteEvent } from '../../utils/api';
import AdminSidebar from './AdminSidebar';
import './Admin.css';

const emptyEvent = { title: '', description: '', date: '', time: '', venue: '', category: 'workshop', status: 'upcoming', registrationLink: '', maxParticipants: '' };

export default function AdminEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(emptyEvent);

  const load = () => {
    setLoading(true);
    getEvents({ limit: 50 }).then(r => setEvents(r.data.data)).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  const update = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const openCreate = () => { setForm(emptyEvent); setEditItem(null); setShowForm(true); };
  const openEdit = (ev) => {
    setForm({ ...ev, date: ev.date ? new Date(ev.date).toISOString().split('T')[0] : '' });
    setEditItem(ev._id);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editItem) {
        await updateEvent(editItem, form);
        toast.success('Event updated');
      } else {
        await createEvent(form);
        toast.success('Event created');
      }
      setShowForm(false);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error saving event');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this event?')) return;
    try {
      await deleteEvent(id);
      toast.success('Event deleted');
      load();
    } catch { toast.error('Delete failed'); }
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-main">
        <div className="admin-header">
          <div>
            <h1 className="admin-page-title">Events</h1>
            <p className="admin-page-sub">Manage all EDC events</p>
          </div>
          <button className="btn btn-primary" onClick={openCreate}>+ Add Event</button>
        </div>

        {showForm && (
          <motion.div className="glass-card" style={{ padding: 32, marginBottom: 32 }}
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 24 }}>{editItem ? 'Edit Event' : 'Create Event'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Title *</label>
                  <input className="form-input" name="title" value={form.title} onChange={update} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select className="form-select" name="category" value={form.category} onChange={update}>
                    {['workshop','seminar','competition','networking','csr','women-empowerment','outreach','other'].map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Date *</label>
                  <input className="form-input" type="date" name="date" value={form.date} onChange={update} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Time</label>
                  <input className="form-input" name="time" value={form.time} onChange={update} placeholder="e.g. 10:00 AM" />
                </div>
                <div className="form-group">
                  <label className="form-label">Venue</label>
                  <input className="form-input" name="venue" value={form.venue} onChange={update} />
                </div>
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select className="form-select" name="status" value={form.status} onChange={update}>
                    <option value="upcoming">Upcoming</option>
                    <option value="ongoing">Ongoing</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Registration Link</label>
                  <input className="form-input" name="registrationLink" value={form.registrationLink} onChange={update} />
                </div>
                <div className="form-group">
                  <label className="form-label">Max Participants</label>
                  <input className="form-input" type="number" name="maxParticipants" value={form.maxParticipants} onChange={update} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Description *</label>
                <textarea className="form-textarea" name="description" value={form.description} onChange={update} required rows={4} />
              </div>
              <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                <button type="submit" className="btn btn-primary">{editItem ? 'Update' : 'Create'}</button>
                <button type="button" className="btn btn-outline" onClick={() => setShowForm(false)}>Cancel</button>
              </div>
            </form>
          </motion.div>
        )}

        <div className="glass-card" style={{ overflow: 'hidden' }}>
          {loading ? (
            <div className="page-loader"><div className="spinner" /></div>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Date</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.length === 0 ? (
                  <tr><td colSpan={5} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 40 }}>No events found. Create one!</td></tr>
                ) : events.map(ev => (
                  <tr key={ev._id}>
                    <td style={{ fontWeight: 600 }}>{ev.title}</td>
                    <td>{new Date(ev.date).toLocaleDateString('en-IN')}</td>
                    <td><span className="badge badge-upcoming">{ev.category}</span></td>
                    <td><span className={`badge badge-${ev.status}`}>{ev.status}</span></td>
                    <td>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button className="btn btn-ghost btn-sm" onClick={() => openEdit(ev)}>Edit</button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(ev._id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
