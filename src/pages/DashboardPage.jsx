import {
  Coins,
  Globe2,
  CalendarCheck,
  Flame,
  ArrowRight,
  Truck,
  Recycle,
  BarChart3,
  CheckCircle2,
  Clock,
  Award,
  Package,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { WASTE_CATEGORIES, ROLES } from '../data/seedData';

const STATUS_BADGE = {
  Scheduled: 'badge-amber',
  'En Route': 'badge-blue',
  Collected: 'badge-teal',
  Verified: 'badge-green',
};

export default function DashboardPage() {
  const {
    user,
    pointsBalance,
    lifetimePoints,
    totalCo2SavedKg,
    streakDays,
    pickups,
    marketplace,
    orders,
    vehicles,
    setActivePage,
    updatePickupStatus,
  } = useApp();

  const roleMeta = ROLES.find((r) => r.id === user?.role) || ROLES[0];
  const pendingPickups = pickups.filter((p) => p.status === 'Scheduled' || p.status === 'En Route');
  const verifiedPickups = pickups.filter((p) => p.status === 'Verified');
  const totalStockKg = marketplace.reduce((acc, m) => acc + m.stockKg, 0);

  return (
    <div className="flex-col gap-6">
      {/* Welcome Banner */}
      <div
        className="dark-card flex items-center justify-between flex-wrap gap-4"
        style={{ padding: '28px 30px', position: 'relative', overflow: 'hidden' }}
      >
        <div style={{ position: 'relative', zIndex: 2 }}>
          <span
            className="badge"
            style={{ background: 'rgba(52,211,153,0.2)', color: '#6ee7b7', marginBottom: 10 }}
          >
            {roleMeta.label} Portal
          </span>
          <h1 style={{ fontSize: '1.9rem', color: '#fff', marginBottom: 6 }}>
            Namaste, {user?.name} 👋
          </h1>
          <p style={{ color: '#b4d3c3', maxWidth: 560, fontSize: '0.95rem' }}>
            {user?.role === 'household' &&
              'Track your daily waste segregation, book geo-located pickups, and redeem EcoPoints for real rewards.'}
            {user?.role === 'collector' &&
              'View live pickup assignments, verify household segregation quality, and update collection status in real time.'}
            {user?.role === 'recycler' &&
              'Manage circular material listings, fulfill bulk B2B recycling orders, and monitor CO₂ recovery.'}
            {user?.role === 'admin' &&
              'Monitor municipal fleet routes, zone segregation compliance, pickup completion, and city sustainability KPIs.'}
          </p>
        </div>

        <div className="flex gap-2 flex-wrap" style={{ position: 'relative', zIndex: 2 }}>
          {user?.role === 'collector' ? (
            <button className="btn btn-primary" onClick={() => setActivePage('pickups')}>
              <Truck size={17} /> Manage Pickups
            </button>
          ) : user?.role === 'recycler' ? (
            <button className="btn btn-primary" onClick={() => setActivePage('marketplace')}>
              <Recycle size={17} /> Open Marketplace
            </button>
          ) : user?.role === 'admin' ? (
            <button className="btn btn-primary" onClick={() => setActivePage('analytics')}>
              <BarChart3 size={17} /> View Analytics
            </button>
          ) : (
            <button className="btn btn-primary" onClick={() => setActivePage('pickups')}>
              <CalendarCheck size={17} /> Schedule Pickup
            </button>
          )}
          <button
            className="btn"
            style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)' }}
            onClick={() => setActivePage('tracking')}
          >
            Live Trucks <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid-4">
        <div className="card card-hover stat-card">
          <div className="flex items-center justify-between">
            <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              EcoPoints Balance
            </span>
            <div className="stat-icon" style={{ background: '#fef3c7', color: '#b45309' }}>
              <Coins size={21} />
            </div>
          </div>
          <div className="stat-value">{pointsBalance.toLocaleString()}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--primary-dark)', fontWeight: 600 }}>
            Lifetime: {lifetimePoints.toLocaleString()} pts
          </div>
        </div>

        <div className="card card-hover stat-card">
          <div className="flex items-center justify-between">
            <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              CO₂ Emissions Saved
            </span>
            <div className="stat-icon" style={{ background: '#dcfce7', color: '#15803d' }}>
              <Globe2 size={21} />
            </div>
          </div>
          <div className="stat-value">{totalCo2SavedKg} kg</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--primary-dark)', fontWeight: 600 }}>
            ≈ {Math.max(1, Math.round(totalCo2SavedKg / 21))} trees / year impact
          </div>
        </div>

        <div className="card card-hover stat-card">
          <div className="flex items-center justify-between">
            <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              {user?.role === 'recycler' ? 'Material Stock' : 'Active Pickups'}
            </span>
            <div className="stat-icon" style={{ background: '#dbeafe', color: '#1d4ed8' }}>
              {user?.role === 'recycler' ? <Package size={21} /> : <Clock size={21} />}
            </div>
          </div>
          <div className="stat-value">
            {user?.role === 'recycler' ? `${totalStockKg} kg` : pendingPickups.length}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            {user?.role === 'recycler'
              ? `${orders.length} circular orders completed`
              : `${verifiedPickups.length} verified pickups`}
          </div>
        </div>

        <div className="card card-hover stat-card">
          <div className="flex items-center justify-between">
            <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              {user?.role === 'admin' ? 'Active Fleet' : 'Segregation Streak'}
            </span>
            <div className="stat-icon" style={{ background: '#ffe4e6', color: '#be123c' }}>
              {user?.role === 'admin' ? <Truck size={21} /> : <Flame size={21} />}
            </div>
          </div>
          <div className="stat-value">
            {user?.role === 'admin' ? `${vehicles.length} Trucks` : `${streakDays} Days`}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--primary-dark)', fontWeight: 600 }}>
            {user?.role === 'admin' ? 'All GPS transponders online' : 'Avg compliance score: 94%'}
          </div>
        </div>
      </div>

      {/* Quick Action Cards */}
      <div className="grid-3">
        <button
          className="card card-hover flex items-center gap-3"
          style={{ textAlign: 'left' }}
          onClick={() => setActivePage('segregation')}
        >
          <div className="stat-icon" style={{ background: '#ecfdf5', color: '#059669' }}>
            <Award size={22} />
          </div>
          <div>
            <div style={{ fontWeight: 700 }}>Log Today&apos;s Segregation</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              Earn +50 to +120 EcoPoints
            </div>
          </div>
        </button>

        <button
          className="card card-hover flex items-center gap-3"
          style={{ textAlign: 'left' }}
          onClick={() => setActivePage('marketplace')}
        >
          <div className="stat-icon" style={{ background: '#f5f3ff', color: '#7c3aed' }}>
            <Recycle size={22} />
          </div>
          <div>
            <div style={{ fontWeight: 700 }}>Browse Recycling Market</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              {marketplace.length} verified recyclable lots
            </div>
          </div>
        </button>

        <button
          className="card card-hover flex items-center gap-3"
          style={{ textAlign: 'left' }}
          onClick={() => setActivePage('carbon')}
        >
          <div className="stat-icon" style={{ background: '#f0fdfa', color: '#0d9488' }}>
            <Globe2 size={22} />
          </div>
          <div>
            <div style={{ fontWeight: 700 }}>Carbon Footprint Calculator</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              Simulate monthly CO₂ savings
            </div>
          </div>
        </button>
      </div>

      {/* Recent Pickups Table */}
      <div className="card">
        <div className="flex items-center justify-between flex-wrap gap-2" style={{ marginBottom: 16 }}>
          <div>
            <h2 style={{ fontSize: '1.2rem' }}>Recent Waste Pickups</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Live geo-tagged requests across Ahmedabad municipal zones
            </p>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={() => setActivePage('pickups')}>
            View All / Schedule <ArrowRight size={15} />
          </button>
        </div>

        <div className="table-wrap">
          <table className="eco-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Location</th>
                <th>Waste Type</th>
                <th>Weight</th>
                <th>Reward</th>
                <th>Status</th>
                {(user?.role === 'collector' || user?.role === 'admin') && <th>Quick Action</th>}
              </tr>
            </thead>
            <tbody>
              {pickups.slice(0, 5).map((p) => {
                const cat = WASTE_CATEGORIES.find((c) => c.id === p.wasteType) || WASTE_CATEGORIES[0];
                return (
                  <tr key={p.id}>
                    <td><strong>{p.id}</strong></td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{p.userName}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{p.zone}</div>
                    </td>
                    <td>
                      <span className={`badge ${cat.badgeClass}`}>
                        {cat.icon} {cat.name}
                      </span>
                    </td>
                    <td>{p.weightKg} kg</td>
                    <td><strong style={{ color: 'var(--primary-dark)' }}>+{p.pointsAwarded} pts</strong></td>
                    <td>
                      <span className={`badge ${STATUS_BADGE[p.status] || 'badge-gray'}`}>
                        {p.status}
                      </span>
                    </td>
                    {(user?.role === 'collector' || user?.role === 'admin') && (
                      <td>
                        {p.status !== 'Verified' ? (
                          <button
                            className="btn btn-primary btn-sm"
                            onClick={() => updatePickupStatus(p.id, 'Verified')}
                          >
                            <CheckCircle2 size={14} /> Verify
                          </button>
                        ) : (
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-soft)' }}>Completed</span>
                        )}
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}