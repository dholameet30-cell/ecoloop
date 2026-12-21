import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { Download, TrendingUp, Recycle, Users, Globe2 } from 'lucide-react';
import {
  MONTHLY_ANALYTICS,
  ZONE_COMPLIANCE,
  WASTE_COMPOSITION,
} from '../data/seedData';
import { useApp } from '../context/AppContext';

export default function AnalyticsPage() {
  const { notify, totalCo2SavedKg, pickups } = useApp();

  const totalCollected = MONTHLY_ANALYTICS.reduce((s, m) => s + m.collected, 0);
  const totalRecycled = MONTHLY_ANALYTICS.reduce((s, m) => s + m.recycled, 0);
  const recyclingRate = Math.round((totalRecycled / totalCollected) * 100);
  const totalHouseholds = ZONE_COMPLIANCE.reduce((s, z) => s + z.households, 0);
  const totalCityCo2 = MONTHLY_ANALYTICS.reduce((s, m) => s + m.co2Saved, 0);

  function exportCsv() {
    const header = 'Month,Collected (Tons),Recycled (Tons),CO2 Saved (Tons)\n';
    const rows = MONTHLY_ANALYTICS.map(
      (m) => `${m.month},${m.collected},${m.recycled},${m.co2Saved}`
    ).join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ecoloop-municipal-report-2026.csv';
    link.click();
    URL.revokeObjectURL(url);
    notify('Municipal analytics report downloaded (CSV)!');
  }

  return (
    <div className="flex-col gap-6">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Municipal Sustainability Analytics</h1>
          <p className="page-subtitle">
            Executive waste diversion, segregation compliance &amp; carbon offset insights for city bodies
          </p>
        </div>
        <button className="btn btn-primary" onClick={exportCsv}>
          <Download size={17} /> Export CSV Report
        </button>
      </div>

      {/* Executive KPIs */}
      <div className="grid-4">
        <div className="card stat-card">
          <div className="flex items-center justify-between">
            <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              6-Month Collected
            </span>
            <div className="stat-icon" style={{ background: '#dbeafe', color: '#1d4ed8' }}>
              <TrendingUp size={21} />
            </div>
          </div>
          <div className="stat-value">{totalCollected.toLocaleString()} T</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--primary-dark)', fontWeight: 600 }}>
            +28.7% growth Jul → Dec
          </div>
        </div>

        <div className="card stat-card">
          <div className="flex items-center justify-between">
            <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              Recycling Rate
            </span>
            <div className="stat-icon" style={{ background: '#dcfce7', color: '#15803d' }}>
              <Recycle size={21} />
            </div>
          </div>
          <div className="stat-value">{recyclingRate}%</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            {totalRecycled.toLocaleString()} Tons diverted from landfill
          </div>
        </div>

        <div className="card stat-card">
          <div className="flex items-center justify-between">
            <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              Enrolled Households
            </span>
            <div className="stat-icon" style={{ background: '#ede9fe', color: '#6d28d9' }}>
              <Users size={21} />
            </div>
          </div>
          <div className="stat-value">{totalHouseholds.toLocaleString()}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            {pickups.length} active demo pickup records
          </div>
        </div>

        <div className="dark-card" style={{ padding: 22 }}>
          <div className="flex items-center justify-between" style={{ marginBottom: 4 }}>
            <span style={{ fontSize: '0.8rem', color: '#8ab19f', fontWeight: 600 }}>
              City CO₂ Offset
            </span>
            <Globe2 size={20} color="#6ee7b7" />
          </div>
          <div className="font-display" style={{ fontSize: '1.9rem', fontWeight: 700, color: '#fff' }}>
            {totalCityCo2.toLocaleString()} T
          </div>
          <div style={{ fontSize: '0.78rem', color: '#6ee7b7' }}>
            +{totalCo2SavedKg} kg live session delta
          </div>
        </div>
      </div>

      {/* Area Chart + Donut Chart */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.5fr) minmax(290px, 1fr)',
          gap: 20,
        }}
        className="analytics-grid"
      >
        <div className="card">
          <h2 style={{ fontSize: '1.15rem', marginBottom: 4 }}>
            Waste Collected vs Recycled Trend (Tons)
          </h2>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 14 }}>
            Steady increase in recycling efficiency over the last 6 months
          </p>
          <div style={{ width: '100%', height: 310 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MONTHLY_ANALYTICS} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="colGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="recGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e6efe9" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#52695e' }} />
                <YAxis tick={{ fontSize: 12, fill: '#52695e' }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #d8e5dd' }} />
                <Legend />
                <Area type="monotone" dataKey="collected" name="Collected (T)" stroke="#2563eb" strokeWidth={2.5} fill="url(#colGrad)" />
                <Area type="monotone" dataKey="recycled" name="Recycled (T)" stroke="#10b981" strokeWidth={2.5} fill="url(#recGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.15rem', marginBottom: 4 }}>Waste Composition (%)</h2>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 14 }}>
            Municipal material stream share
          </p>
          <div style={{ width: '100%', height: 310 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={WASTE_COMPOSITION}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={62}
                  outerRadius={98}
                  paddingAngle={4}
                >
                  {WASTE_COMPOSITION.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(val) => `${val}%`} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Zone Segregation Compliance Bar Chart */}
      <div className="card">
        <h2 style={{ fontSize: '1.15rem', marginBottom: 4 }}>Zone-Wise Segregation Compliance (%)</h2>
        <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 16 }}>
          Compare sorting accuracy across active smart wards
        </p>
        <div style={{ width: '100%', height: 280 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={ZONE_COMPLIANCE} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e6efe9" />
              <XAxis dataKey="zone" tick={{ fontSize: 12, fill: '#52695e' }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#52695e' }} />
              <Tooltip formatter={(val) => [`${val}%`, 'Segregation Rate']} />
              <Bar dataKey="segregation" radius={[8, 8, 0, 0]} fill="#059669" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Zone Leaderboard Table */}
      <div className="card">
        <h2 style={{ fontSize: '1.15rem', marginBottom: 14 }}>Smart Zone Performance Leaderboard</h2>
        <div className="table-wrap">
          <table className="eco-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Municipal Zone</th>
                <th>Households</th>
                <th>Monthly Tons</th>
                <th>Segregation Rate</th>
                <th>Rating</th>
              </tr>
            </thead>
            <tbody>
              {[...ZONE_COMPLIANCE]
                .sort((a, b) => b.segregation - a.segregation)
                .map((z, idx) => (
                  <tr key={z.zone}>
                    <td><strong>#{idx + 1}</strong></td>
                    <td><strong>{z.zone}</strong></td>
                    <td>{z.households.toLocaleString()}</td>
                    <td>{z.tons} T</td>
                    <td style={{ minWidth: 160 }}>
                      <div className="flex items-center gap-2">
                        <div className="progress-track" style={{ height: 8, flex: 1 }}>
                          <div className="progress-fill" style={{ width: `${z.segregation}%` }} />
                        </div>
                        <strong>{z.segregation}%</strong>
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${z.segregation >= 88 ? 'badge-green' : z.segregation >= 80 ? 'badge-teal' : 'badge-amber'}`}>
                        {z.segregation >= 88 ? 'Grade A+' : z.segregation >= 80 ? 'Grade A' : 'Needs Focus'}
                      </span>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        @media (max-width: 980px) {
          .analytics-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}