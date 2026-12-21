import { useState } from 'react';
import {
  Leaf,
  LayoutDashboard,
  CalendarCheck,
  ListChecks,
  Store,
  Navigation,
  Calculator,
  Gift,
  BarChart3,
  LogOut,
  Menu,
  X,
  Coins,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ROLES } from '../data/seedData';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Overview', icon: LayoutDashboard, roles: ['household', 'collector', 'recycler', 'admin'] },
  { id: 'pickups', label: 'Schedule Pickup', icon: CalendarCheck, roles: ['household', 'collector', 'admin'] },
  { id: 'segregation', label: 'Segregation Tracker', icon: ListChecks, roles: ['household', 'collector', 'admin'] },
  { id: 'marketplace', label: 'Recycling Market', icon: Store, roles: ['household', 'recycler', 'admin'] },
  { id: 'tracking', label: 'Live Fleet Tracking', icon: Navigation, roles: ['household', 'collector', 'admin'] },
  { id: 'carbon', label: 'Carbon Calculator', icon: Calculator, roles: ['household', 'recycler', 'admin'] },
  { id: 'rewards', label: 'Rewards & Redeem', icon: Gift, roles: ['household', 'admin'] },
  { id: 'analytics', label: 'Municipal Analytics', icon: BarChart3, roles: ['admin', 'recycler'] },
];

export default function AppShell({ children }) {
  const { user, activePage, setActivePage, pointsBalance, switchRole, logout, resetDemoData } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const visibleNav = NAV_ITEMS.filter((item) => item.roles.includes(user?.role || 'household'));
  const roleMeta = ROLES.find((r) => r.id === user?.role) || ROLES[0];

  function handleNav(pageId) {
    setActivePage(pageId);
    setSidebarOpen(false);
  }

  return (
    <div className="app-shell">
      {/* Mobile Overlay */}
      <div
        className={`sidebar-overlay ${sidebarOpen ? 'open' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-brand justify-between">
          <div className="flex items-center gap-2">
            <div className="brand-icon">
              <Leaf size={21} />
            </div>
            <div>
              <div className="font-display" style={{ fontSize: '1.15rem', fontWeight: 700, color: '#fff' }}>
                EcoLoop
              </div>
              <div style={{ fontSize: '0.7rem', color: '#7ee2b4', fontWeight: 600 }}>
                Smart Waste Platform
              </div>
            </div>
          </div>
          <button
            className="mobile-menu-btn"
            onClick={() => setSidebarOpen(false)}
            style={{ color: '#9cb9ab' }}
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Active Role Pill */}
        <div
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(52,211,153,0.18)',
            borderRadius: 12,
            padding: '10px 12px',
            marginBottom: 16,
          }}
        >
          <div style={{ fontSize: '0.7rem', color: '#8ab19f', textTransform: 'uppercase', fontWeight: 700 }}>
            Active Portal
          </div>
          <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#fff', marginTop: 2 }}>
            {roleMeta.label}
          </div>
          <div style={{ fontSize: '0.76rem', color: '#9cb9ab', marginTop: 2 }}>{user?.zone}</div>
        </div>

        {/* Navigation Links */}
        <nav className="sidebar-nav">
          {visibleNav.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                className={`nav-item ${isActive ? 'active' : ''}`}
                onClick={() => handleNav(item.id)}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.08)',
            paddingTop: 14,
            marginTop: 14,
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
          }}
        >
          <button className="nav-item" onClick={resetDemoData} style={{ fontSize: '0.84rem' }}>
            <RotateCcw size={16} />
            <span>Reset Demo Data</span>
          </button>
          <button className="nav-item" onClick={logout} style={{ color: '#fda4af' }}>
            <LogOut size={17} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="main-area">
        <header className="topbar">
          <div className="flex items-center gap-3">
            <button
              className="mobile-menu-btn btn btn-secondary btn-sm"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>

            <div className="flex items-center gap-2">
              <span className="live-dot" />
              <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                Live GPS Sync Active
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            {/* Quick Role Switcher for Demo / Viva */}
            <select
              className="select"
              value={user?.role || 'household'}
              onChange={(e) => switchRole(e.target.value)}
              aria-label="Switch Role"
              style={{
                padding: '7px 12px',
                fontSize: '0.84rem',
                fontWeight: 600,
                width: 'auto',
                minWidth: 160,
                borderRadius: 10,
              }}
            >
              {ROLES.map((r) => (
                <option key={r.id} value={r.id}>
                  Role: {r.shortLabel}
                </option>
              ))}
            </select>

            {/* EcoPoints Pill */}
            <button
              onClick={() => handleNav('rewards')}
              className="flex items-center gap-2"
              style={{
                background: 'linear-gradient(135deg, #ecfdf5, #d1fae5)',
                border: '1px solid #a7f3d0',
                color: '#065f46',
                padding: '7px 14px',
                borderRadius: 999,
                fontWeight: 700,
                fontSize: '0.86rem',
              }}
            >
              <Coins size={16} />
              {pointsBalance.toLocaleString()} pts
            </button>
          </div>
        </header>

        <main className="page-content" key={activePage}>
          {children}
        </main>
      </div>
    </div>
  );
}