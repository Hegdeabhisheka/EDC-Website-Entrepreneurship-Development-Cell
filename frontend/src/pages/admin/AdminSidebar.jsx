import { NavLink } from 'react-router-dom';
import './Admin.css';

const navItems = [
  { to: '/admin', label: '📊 Dashboard', exact: true },
  { to: '/admin/events', label: '📅 Events' },
  { to: '/admin/startups', label: '🚀 Startups' },
  { to: '/admin/contacts', label: '📩 Messages' },
];

export default function AdminSidebar() {
  return (
    <aside className="admin-sidebar">
      <div className="sidebar-logo">
        <div style={{
          width: 38, height: 38,
          background: 'var(--gradient-primary)',
          borderRadius: 9,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'var(--font-display)',
          fontSize: 15, fontWeight: 800, color: '#fff',
          flexShrink: 0
        }}>E</div>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14 }}>EDC Admin</div>
          <div style={{ fontSize: 10, color: 'var(--text-muted)', letterSpacing: '1px' }}>DASHBOARD</div>
        </div>
      </div>
      <nav className="sidebar-nav">
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.exact}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
