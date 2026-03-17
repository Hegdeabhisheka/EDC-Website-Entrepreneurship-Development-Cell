import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getEvents } from '../utils/api';
import './Events.css';

const categories = ['all', 'workshop', 'seminar', 'competition', 'networking', 'csr', 'women-empowerment', 'outreach', 'other'];
const statuses = ['all', 'upcoming', 'ongoing', 'completed'];

export default function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('all');
  const [status, setStatus] = useState('all');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    setLoading(true);
    const params = { limit: 9, page };
    if (category !== 'all') params.category = category;
    if (status !== 'all') params.status = status;
    getEvents(params)
      .then(r => { setEvents(r.data.data); setTotal(r.data.total); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [category, status, page]);

  return (
    <div className="events-page">
      <div className="page-header">
        <div className="page-header-bg" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="section-tag">Events</span>
            <h1>Workshops, Seminars<br /><span className="gradient-text">& More</span></h1>
            <p>Expand your network and skills through our curated events designed for aspiring entrepreneurs.</p>
          </motion.div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Filters */}
          <motion.div
            className="events-filters"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="filter-group">
              <span className="filter-label">Category:</span>
              <div className="filter-pills">
                {categories.map(c => (
                  <button
                    key={c}
                    className={`filter-pill ${category === c ? 'active' : ''}`}
                    onClick={() => { setCategory(c); setPage(1); }}
                  >
                    {c.charAt(0).toUpperCase() + c.slice(1).replace('-', ' ')}
                  </button>
                ))}
              </div>
            </div>
            <div className="filter-group">
              <span className="filter-label">Status:</span>
              <div className="filter-pills">
                {statuses.map(s => (
                  <button
                    key={s}
                    className={`filter-pill ${status === s ? 'active' : ''}`}
                    onClick={() => { setStatus(s); setPage(1); }}
                  >
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {loading ? (
            <div className="page-loader"><div className="spinner" /></div>
          ) : events.length === 0 ? (
            <motion.div
              className="empty-state glass-card"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="es-icon">📅</div>
              <h3>No Events Found</h3>
              <p>No events match your current filters. Try adjusting the filters above.</p>
            </motion.div>
          ) : (
            <>
              <div className="events-count">Showing {events.length} of {total} events</div>
              <div className="grid-3">
                {events.map((ev, i) => (
                  <motion.div
                    key={ev._id}
                    className="event-card glass-card"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07 }}
                  >
                    <div className="ec-header">
                      <span className={`badge badge-${ev.status}`}>{ev.status}</span>
                      <span className="ec-category">{ev.category}</span>
                    </div>
                    <h3 className="ec-title">{ev.title}</h3>
                    <p className="ec-desc">{ev.description?.substring(0, 120)}...</p>
                    <div className="ec-meta">
                      <div className="ec-meta-item">
                        <span>📅</span>
                        <span>{new Date(ev.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                      </div>
                      {ev.time && (
                        <div className="ec-meta-item">
                          <span>⏰</span>
                          <span>{ev.time}</span>
                        </div>
                      )}
                      {ev.venue && (
                        <div className="ec-meta-item">
                          <span>📍</span>
                          <span>{ev.venue}</span>
                        </div>
                      )}
                      {ev.maxParticipants && (
                        <div className="ec-meta-item">
                          <span>👥</span>
                          <span>{ev.currentParticipants || 0}/{ev.maxParticipants} participants</span>
                        </div>
                      )}
                    </div>
                    {ev.registrationLink && ev.status === 'upcoming' && (
                      <a href={ev.registrationLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ marginTop: 20, display: 'block', textAlign: 'center' }}>
                        Register Now →
                      </a>
                    )}
                  </motion.div>
                ))}
              </div>

              {total > 9 && (
                <div className="pagination">
                  <button className="btn btn-outline btn-sm" onClick={() => setPage(p => p - 1)} disabled={page === 1}>← Prev</button>
                  <span className="page-info">Page {page} of {Math.ceil(total / 9)}</span>
                  <button className="btn btn-outline btn-sm" onClick={() => setPage(p => p + 1)} disabled={page >= Math.ceil(total / 9)}>Next →</button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
