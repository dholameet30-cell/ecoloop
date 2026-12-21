import { useState } from 'react';
import { Flame, Award, Plus, CheckCircle2, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function SegregationPage() {
  const { segregationLogs, streakDays, pointsBalance, logSegregation } = useApp();
  const [dryKg, setDryKg] = useState(2.5);
  const [wetKg, setWetKg] = useState(3.2);
  const [ewasteKg, setEwasteKg] = useState(0);

  const totalDry = segregationLogs.reduce((s, l) => s + l.dryKg, 0);
  const totalWet = segregationLogs.reduce((s, l) => s + l.wetKg, 0);
  const totalEwaste = segregationLogs.reduce((s, l) => s + l.ewasteKg, 0);
  const avgScore = segregationLogs.length
    ? Math.round(segregationLogs.reduce((s, l) => s + l.score, 0) / segregationLogs.length)
    : 0;
  const grandTotal = totalDry + totalWet + totalEwaste || 1;

  const previewPoints = Math.round(
    (Number(dryKg) || 0) * 12 + (Number(wetKg) || 0) * 8 + (Number(ewasteKg) || 0) * 30
  );

  function handleSubmit(e) {
    e.preventDefault();
    logSegregation({ dryKg, wetKg, ewasteKg });
    setEwasteKg(0);
  }

  return (
    <div className="flex-col gap-6">
      <div className="page-header">
        <div>
          <h1 className="page-title">Segregation Tracking &amp; Points</h1>
          <p className="page-subtitle">
            Log daily sorted waste categories and earn instant EcoPoints rewards
          </p>
        </div>
        <span className="badge badge-amber" style={{ fontSize: '0.88rem', padding: '8px 14px' }}>
          <Flame size={15} /> {streakDays} Day Green Streak
        </span>
      </div>

      {/* Top Metrics */}
      <div className="grid-3">
        <div className="card stat-card">
          <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            Avg Segregation Quality
          </div>
          <div className="stat-value" style={{ color: 'var(--primary-dark)' }}>{avgScore}%</div>
          <div className="progress-track" style={{ marginTop: 8 }}>
            <div className="progress-fill" style={{ width: `${avgScore}%` }} />
          </div>
        </div>

        <div className="card stat-card">
          <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            Total Waste Sorted
          </div>
          <div className="stat-value">{(totalDry + totalWet + totalEwaste).toFixed(1)} kg</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Across {segregationLogs.length} verified entries
          </div>
        </div>

        <div className="card stat-card">
          <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            Available Reward Points
          </div>
          <div className="stat-value">{pointsBalance.toLocaleString()}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--primary-dark)', fontWeight: 600 }}>
            Dry: 12pt/kg • Wet: 8pt/kg • E-Waste: 30pt/kg
          </div>
        </div>
      </div>

      {/* Logger + Breakdown */}
      <div className="grid-2" style={{ alignItems: 'start' }}>
        <form onSubmit={handleSubmit} className="card flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 style={{ fontSize: '1.15rem' }}>Log Today&apos;s Sorted Waste</h2>
            <span className="badge badge-green">
              <Sparkles size={13} /> +{previewPoints} pts
            </span>
          </div>

          <div className="form-group">
            <label className="form-label">♻️ Dry Recyclable — Paper, Plastic, Cans (kg)</label>
            <input
              type="number"
              min="0"
              step="0.1"
              className="input"
              value={dryKg}
              onChange={(e) => setDryKg(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">🌿 Wet Organic — Kitchen &amp; Garden Waste (kg)</label>
            <input
              type="number"
              min="0"
              step="0.1"
              className="input"
              value={wetKg}
              onChange={(e) => setWetKg(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">💻 E-Waste — Chargers, Cables, Batteries (kg)</label>
            <input
              type="number"
              min="0"
              step="0.1"
              className="input"
              value={ewasteKg}
              onChange={(e) => setEwasteKg(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary btn-lg">
            <Plus size={18} /> Log Segregation &amp; Claim Points
          </button>
        </form>

        {/* Visual Breakdown */}
        <div className="card flex-col gap-4">
          <h2 style={{ fontSize: '1.15rem' }}>Bin Distribution &amp; Sorting Guide</h2>

          {[
            { label: 'Blue Bin — Dry Recyclable', kg: totalDry, color: '#2563eb' },
            { label: 'Green Bin — Wet Organic', kg: totalWet, color: '#059669' },
            { label: 'Purple Bin — E-Waste', kg: totalEwaste, color: '#7c3aed' },
          ].map((b) => {
            const pct = Math.round((b.kg / grandTotal) * 100);
            return (
              <div key={b.label}>
                <div className="flex justify-between" style={{ fontSize: '0.88rem', marginBottom: 6 }}>
                  <span style={{ fontWeight: 600 }}>{b.label}</span>
                  <span><strong>{b.kg.toFixed(1)} kg</strong> ({pct}%)</span>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${pct}%`, background: b.color }}
                  />
                </div>
              </div>
            );
          })}

          <div
            style={{
              background: 'var(--bg-soft)',
              borderRadius: 14,
              padding: 16,
              marginTop: 6,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              fontSize: '0.85rem',
            }}
          >
            <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Award size={16} color="var(--primary)" /> Pro Tip for 95%+ Score:
            </div>
            <div className="flex items-center gap-2"><CheckCircle2 size={14} color="var(--primary)" /> Rinse milk packets &amp; plastic bottles before dry binning.</div>
            <div className="flex items-center gap-2"><CheckCircle2 size={14} color="var(--primary)" /> Keep batteries &amp; chargers separate from wet kitchen waste.</div>
            <div className="flex items-center gap-2"><CheckCircle2 size={14} color="var(--primary)" /> Avoid mixing greasy food wrappers with clean cardboard.</div>
          </div>
        </div>
      </div>

      {/* Log History */}
      <div className="card">
        <h2 style={{ fontSize: '1.2rem', marginBottom: 14 }}>Recent Segregation Logs</h2>
        <div className="table-wrap">
          <table className="eco-table">
            <thead>
              <tr>
                <th>Log ID</th>
                <th>Date</th>
                <th>Dry (kg)</th>
                <th>Wet (kg)</th>
                <th>E-Waste (kg)</th>
                <th>Quality Score</th>
                <th>Points Earned</th>
              </tr>
            </thead>
            <tbody>
              {segregationLogs.map((log) => (
                <tr key={log.id}>
                  <td><strong>{log.id}</strong></td>
                  <td>{log.date}</td>
                  <td>{log.dryKg} kg</td>
                  <td>{log.wetKg} kg</td>
                  <td>{log.ewasteKg} kg</td>
                  <td>
                    <span className={`badge ${log.score >= 92 ? 'badge-green' : 'badge-amber'}`}>
                      {log.score}%
                    </span>
                  </td>
                  <td><strong style={{ color: 'var(--primary-dark)' }}>+{log.points} pts</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}