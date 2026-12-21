import { useState } from 'react';
import { X, Home, Truck, Recycle, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
import { ROLES } from '../data/seedData';
import { useApp } from '../context/AppContext';

const ROLE_ICONS = {
  household: Home,
  collector: Truck,
  recycler: Recycle,
  admin: ShieldCheck,
};

export default function AuthModal({ isOpen, initialRole = 'household', onClose }) {
  const { loginAsRole } = useApp();
  const [selectedRole, setSelectedRole] = useState(initialRole);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [zone, setZone] = useState('');

  if (!isOpen) return null;

  const currentRole = ROLES.find((r) => r.id === selectedRole) || ROLES[0];

  function handleSubmit(e) {
    e.preventDefault();
    loginAsRole(selectedRole, { name, email, zone });
    onClose();
  }

  function handleQuickDemo(roleId) {
    loginAsRole(roleId);
    onClose();
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 620 }}>
        <div className="flex items-center justify-between" style={{ marginBottom: 18 }}>
          <div>
            <span className="badge badge-green" style={{ marginBottom: 8 }}>
              <Sparkles size={13} /> Multi-Role Access
            </span>
            <h2 style={{ fontSize: '1.55rem' }}>Enter EcoLoop Platform</h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            style={{
              width: 38,
              height: 38,
              borderRadius: 12,
              background: 'var(--bg-soft)',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <X size={20} />
          </button>
        </div>

        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: 14 }}>
          Select your role to launch instantly with demo data — or customize your profile below:
        </p>

        {/* 4 Role Cards */}
        <div className="grid-2" style={{ gap: 12, marginBottom: 20 }}>
          {ROLES.map((role) => {
            const Icon = ROLE_ICONS[role.id] || Home;
            const active = selectedRole === role.id;
            return (
              <button
                key={role.id}
                type="button"
                onClick={() => setSelectedRole(role.id)}
                style={{
                  textAlign: 'left',
                  padding: 14,
                  borderRadius: 14,
                  border: active ? `2px solid ${role.color}` : '1.5px solid var(--border)',
                  background: active ? 'rgba(16, 185, 129, 0.06)' : '#fff',
                  transition: 'all 0.2s ease',
                }}
              >
                <div className="flex items-center gap-2" style={{ marginBottom: 6 }}>
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 10,
                      background: role.color,
                      color: '#fff',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <Icon size={16} />
                  </div>
                  <strong style={{ fontSize: '0.92rem' }}>{role.label}</strong>
                </div>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                  {role.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Optional Profile Form */}
        <form onSubmit={handleSubmit} className="flex-col gap-3">
          <div className="grid-2" style={{ gap: 12 }}>
            <div className="form-group">
              <label className="form-label">Your Name (optional)</label>
              <input
                className="input"
                placeholder={currentRole.demoName}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Zone / City Area</label>
              <input
                className="input"
                placeholder={currentRole.demoZone}
                value={zone}
                onChange={(e) => setZone(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Email Address (optional)</label>
            <input
              type="email"
              className="input"
              placeholder={currentRole.demoEmail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="flex gap-2 flex-wrap" style={{ marginTop: 8 }}>
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
              Launch {currentRole.shortLabel} Portal <ArrowRight size={17} />
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => handleQuickDemo(selectedRole)}
            >
              1-Click Demo
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}