import { useState } from 'react';
import {
  Leaf,
  ArrowRight,
  MapPin,
  Recycle,
  Truck,
  Calculator,
  BarChart3,
  Gift,
  Award,
  Users,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Home,
  Globe2,
  TrendingUp,
} from 'lucide-react';
import { ROLES } from '../data/seedData';
import AuthModal from '../components/AuthModal';
import { useApp } from '../context/AppContext';

const FEATURES = [
  {
    icon: Users,
    title: '4 Multi-Role Portals',
    desc: 'Dedicated workflows for Households/Businesses, Waste Collectors, Recycling Units, and Municipal Admins.',
    color: '#059669',
    bg: '#ecfdf5',
  },
  {
    icon: MapPin,
    title: 'Geo-Location Pickup Booking',
    desc: 'Pin your exact home or shop location on an interactive map and schedule doorstep waste pickup slots.',
    color: '#2563eb',
    bg: '#eff6ff',
  },
  {
    icon: Award,
    title: 'Segregation Tracking & Points',
    desc: 'Track Dry, Wet, E-Waste, and Hazardous sorting quality and earn automatic EcoPoints on verification.',
    color: '#d97706',
    bg: '#fffbeb',
  },
  {
    icon: Recycle,
    title: 'Recyclable Marketplace',
    desc: 'Buy and sell sorted PET plastic, kraft cardboard, aluminum, e-waste PCBs, and organic compost directly.',
    color: '#7c3aed',
    bg: '#f5f3ff',
  },
  {
    icon: Truck,
    title: 'Real-Time Vehicle Tracking',
    desc: 'Watch live EV & CNG collection trucks move across city routes with ETA, speed, and load capacity.',
    color: '#0d9488',
    bg: '#f0fdfa',
  },
  {
    icon: Calculator,
    title: 'Carbon Footprint Calculator',
    desc: 'Estimate exact CO₂ emissions saved, equivalent trees planted, and monthly eco-impact interactively.',
    color: '#16a34a',
    bg: '#f0fdf4',
  },
  {
    icon: BarChart3,
    title: 'Municipal Analytics',
    desc: 'Actionable zone-wise segregation compliance, waste composition, and monthly diversion trend charts.',
    color: '#0284c7',
    bg: '#f0f9ff',
  },
  {
    icon: Gift,
    title: 'Incentive & Redemption Store',
    desc: 'Redeem EcoPoints for electricity rebates, metro passes, organic groceries, or direct UPI cashout.',
    color: '#e11d48',
    bg: '#fff1f2',
  },
];

const IMPACT_STATS = [
  { label: 'Waste Diverted', value: '2,768 Tons', sub: '+24% vs last quarter' },
  { label: 'Active Households', value: '21,750+', sub: 'Across 5 smart zones' },
  { label: 'CO₂ Emissions Saved', value: '1,533 Tons', sub: 'Verified impact ledger' },
  { label: 'Rewards Redeemed', value: '₹18.4 Lakh', sub: 'Vouchers & bill rebates' },
];

const ROLE_ICON_MAP = {
  household: Home,
  collector: Truck,
  recycler: Recycle,
  admin: ShieldCheck,
};

export default function LandingPage() {
  const { loginAsRole } = useApp();
  const [authOpen, setAuthOpen] = useState(false);
  const [modalRole, setModalRole] = useState('household');

  function openPortal(roleId = 'household') {
    setModalRole(roleId);
    setAuthOpen(true);
  }

  return (
    <div style={{ minHeight: '100vh', background: '#fff' }}>
      {/* Top Navbar */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          background: 'rgba(255,255,255,0.82)',
          backdropFilter: 'blur(14px)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div
          className="container flex items-center justify-between"
          style={{ height: 74 }}
        >
          <div className="flex items-center gap-2">
            <div className="brand-icon">
              <Leaf size={22} />
            </div>
            <div>
              <span className="font-display" style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                Eco<span className="gradient-text">Loop</span>
              </span>
            </div>
          </div>

          <nav className="flex items-center gap-6" style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--text-muted)' }}>
            <a href="#features" style={{ transition: 'color 0.2s' }}>Features</a>
            <a href="#roles">Portals</a>
            <a href="#impact">Impact</a>
          </nav>

          <div className="flex items-center gap-2">
            <button className="btn btn-outline btn-sm" onClick={() => openPortal('household')}>
              Sign In
            </button>
            <button className="btn btn-primary btn-sm" onClick={() => loginAsRole('household')}>
              Live Demo <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-bg" style={{ padding: '78px 0 92px' }}>
        <div className="orb orb-1" />
        <div className="orb orb-2" />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 48,
              alignItems: 'center',
            }}
          >
            {/* Left Copy */}
            <div className="animate-fade-up">
              <span className="badge badge-green" style={{ marginBottom: 18, padding: '6px 14px' }}>
                <span className="live-dot" /> Sustainable Waste &amp; Recycling Ecosystem
              </span>

              <h1 style={{ fontSize: 'clamp(2.35rem, 4.6vw, 3.65rem)', fontWeight: 800, marginBottom: 18 }}>
                Turn Everyday Waste Into{' '}
                <span className="gradient-text">Circular Value</span>
              </h1>

              <p style={{ fontSize: '1.08rem', color: 'var(--text-muted)', maxWidth: 540, marginBottom: 30 }}>
                Smart geo-located pickups, segregation rewards, real-time EV truck tracking,
                B2B recyclable marketplace, carbon calculator, and municipal analytics — all in
                one unified platform.
              </p>

              <div className="flex gap-3 flex-wrap" style={{ marginBottom: 28 }}>
                <button className="btn btn-primary btn-lg" onClick={() => openPortal('household')}>
                  Launch Platform <ArrowRight size={19} />
                </button>
                <button className="btn btn-secondary btn-lg" onClick={() => loginAsRole('admin')}>
                  <BarChart3 size={18} /> View Admin Analytics
                </button>
              </div>

              <div className="flex items-center gap-4 flex-wrap" style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                <span className="flex items-center gap-1">
                  <CheckCircle2 size={16} color="var(--primary)" /> Free Geo-Maps
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 size={16} color="var(--primary)" /> Live GPS Simulation
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 size={16} color="var(--primary)" /> 4 Role Dashboards
                </span>
              </div>
            </div>

            {/* Right Animated Visual Cards */}
            <div className="animate-fade-up delay-2" style={{ position: 'relative', minHeight: 390 }}>
              <div
                className="dark-card"
                style={{
                  padding: 28,
                  position: 'relative',
                  overflow: 'hidden',
                  animation: 'floatSlow 7s ease-in-out infinite',
                }}
              >
                <div className="flex items-center justify-between" style={{ marginBottom: 20 }}>
                  <div>
                    <div style={{ fontSize: '0.78rem', color: '#8ab19f', fontWeight: 600 }}>
                      CITY DIVERSION RATE
                    </div>
                    <div className="font-display" style={{ fontSize: '2.4rem', fontWeight: 700, color: '#fff' }}>
                      78.4%
                    </div>
                  </div>
                  <span className="badge" style={{ background: 'rgba(52,211,153,0.2)', color: '#6ee7b7' }}>
                    <TrendingUp size={14} /> +14.2%
                  </span>
                </div>

                <div className="flex-col gap-3">
                  <div>
                    <div className="flex justify-between" style={{ fontSize: '0.84rem', marginBottom: 6, color: '#cfe7da' }}>
                      <span>Dry Recyclables Sorted</span>
                      <strong>91%</strong>
                    </div>
                    <div className="progress-track" style={{ background: 'rgba(255,255,255,0.12)' }}>
                      <div className="progress-fill" style={{ width: '91%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between" style={{ fontSize: '0.84rem', marginBottom: 6, color: '#cfe7da' }}>
                      <span>Organic Compost Recovery</span>
                      <strong>84%</strong>
                    </div>
                    <div className="progress-track" style={{ background: 'rgba(255,255,255,0.12)' }}>
                      <div className="progress-fill" style={{ width: '84%' }} />
                    </div>
                  </div>
                </div>

                <div
                  className="flex items-center justify-between"
                  style={{
                    marginTop: 22,
                    paddingTop: 18,
                    borderTop: '1px solid rgba(255,255,255,0.1)',
                    fontSize: '0.85rem',
                    color: '#b7d4c5',
                  }}
                >
                  <span className="flex items-center gap-2">
                    <span className="live-dot" /> 3 EV/CNG Trucks Active
                  </span>
                  <span style={{ color: '#6ee7b7', fontWeight: 700 }}>Ahmedabad Smart Grid</span>
                </div>
              </div>

              {/* Floating EcoPoints Card */}
              <div
                className="glass-card"
                style={{
                  padding: '14px 18px',
                  position: 'absolute',
                  bottom: 16,
                  left: -14,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  animation: 'floatReverse 6s ease-in-out infinite',
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 14,
                    background: 'linear-gradient(135deg, #f59e0b, #ea580c)',
                    color: '#fff',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <Gift size={22} />
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                    Segregation Reward
                  </div>
                  <div className="font-display" style={{ fontSize: '1.1rem', fontWeight: 700 }}>
                    +120 EcoPoints
                  </div>
                </div>
              </div>

              {/* Floating CO2 Badge */}
              <div
                className="glass-card"
                style={{
                  padding: '12px 16px',
                  position: 'absolute',
                  top: -18,
                  right: 12,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <Globe2 size={20} color="var(--primary)" />
                <span style={{ fontWeight: 700, fontSize: '0.88rem' }}>
                  146.8 kg CO₂ Saved
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Metrics Strip */}
      <section id="impact" style={{ padding: '44px 0', background: 'var(--bg-dark)', color: '#fff' }}>
        <div className="container">
          <div className="grid-4">
            {IMPACT_STATS.map((s) => (
              <div key={s.label} style={{ textAlign: 'center', padding: '10px 8px' }}>
                <div
                  className="font-display"
                  style={{ fontSize: '2rem', fontWeight: 700, color: '#6ee7b7' }}
                >
                  {s.value}
                </div>
                <div style={{ fontWeight: 600, fontSize: '0.96rem', marginTop: 4 }}>{s.label}</div>
                <div style={{ fontSize: '0.8rem', color: '#8ab19f', marginTop: 2 }}>{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8 Core Features Section */}
      <section id="features" style={{ padding: '86px 0', background: 'var(--bg)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 660, margin: '0 auto 50px' }}>
            <span className="badge badge-teal" style={{ marginBottom: 12 }}>
              <Sparkles size={14} /> Complete 8-Module Architecture
            </span>
            <h2 style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.5rem)', marginBottom: 12 }}>
              Everything Needed for Smart City Recycling
            </h2>
            <p style={{ color: 'var(--text-muted)' }}>
              Built end-to-end with location services, reward economics, multi-role logistics,
              circular marketplace trading, and live analytics.
            </p>
          </div>

          <div className="grid-4">
            {FEATURES.map((f, idx) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className={`card card-hover animate-fade-up delay-${(idx % 4) + 1}`}
                  style={{ padding: 24 }}
                >
                  <div
                    className="stat-icon"
                    style={{ background: f.bg, color: f.color, marginBottom: 16 }}
                  >
                    <Icon size={23} />
                  </div>
                  <h3 style={{ fontSize: '1.08rem', marginBottom: 8 }}>{f.title}</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                    {f.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4 Role Portals Section */}
      <section id="roles" style={{ padding: '82px 0', background: '#fff' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 620, margin: '0 auto 44px' }}>
            <span className="badge badge-green" style={{ marginBottom: 12 }}>
              Multi-Role Ecosystem
            </span>
            <h2 style={{ fontSize: 'clamp(1.85rem, 3vw, 2.4rem)', marginBottom: 10 }}>
              Choose Your Portal &amp; Explore Live
            </h2>
            <p style={{ color: 'var(--text-muted)' }}>
              Click any role below to jump straight into its live interactive dashboard.
            </p>
          </div>

          <div className="grid-4">
            {ROLES.map((role) => {
              const Icon = ROLE_ICON_MAP[role.id] || Home;
              return (
                <div key={role.id} className="card card-hover flex-col justify-between" style={{ gap: 18 }}>
                  <div>
                    <div
                      className="stat-icon"
                      style={{ background: role.color, color: '#fff', marginBottom: 14 }}
                    >
                      <Icon size={22} />
                    </div>
                    <h3 style={{ fontSize: '1.12rem', marginBottom: 8 }}>{role.label}</h3>
                    <p style={{ fontSize: '0.87rem', color: 'var(--text-muted)' }}>
                      {role.description}
                    </p>
                  </div>

                  <button
                    className="btn btn-secondary btn-sm"
                    style={{ width: '100%' }}
                    onClick={() => loginAsRole(role.id)}
                  >
                    Enter {role.shortLabel} <ArrowRight size={15} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: 'var(--bg-dark)', color: '#a5c0b2', padding: '40px 0' }}>
        <div className="container flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <div className="brand-icon" style={{ width: 34, height: 34, borderRadius: 10 }}>
              <Leaf size={18} />
            </div>
            <strong style={{ color: '#fff', fontSize: '1.05rem' }}>EcoLoop</strong>
            <span style={{ fontSize: '0.85rem' }}>— Sustainable Waste Management &amp; Recycling Marketplace</span>
          </div>
          <div style={{ fontSize: '0.82rem' }}>
            Built for BCA 6th Semester Capstone Project • 2026
          </div>
        </div>
      </footer>

      <AuthModal isOpen={authOpen} initialRole={modalRole} onClose={() => setAuthOpen(false)} />
    </div>
  );
}