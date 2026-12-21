import { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  CartesianGrid,
} from 'recharts';
import { Globe2, TreePine, Fuel, Sparkles, Zap, RotateCcw } from 'lucide-react';

export default function CarbonCalculatorPage() {
  const [plasticKg, setPlasticKg] = useState(12);
  const [paperKg, setPaperKg] = useState(18);
  const [organicKg, setOrganicKg] = useState(30);
  const [ewasteKg, setEwasteKg] = useState(3);
  const [evKm, setEvKm] = useState(120);
  const [powerKwh, setPowerKwh] = useState(40);

  // Scientific approximate CO2 savings (kg CO2e / month)
  const plasticCo2 = plasticKg * 2.5;
  const paperCo2 = paperKg * 1.8;
  const organicCo2 = organicKg * 1.4;
  const ewasteCo2 = ewasteKg * 5.8;
  const transitCo2 = evKm * 0.19;
  const powerCo2 = powerKwh * 0.82;

  const monthlyCo2 = Number(
    (plasticCo2 + paperCo2 + organicCo2 + ewasteCo2 + transitCo2 + powerCo2).toFixed(1)
  );
  const yearlyCo2 = Number((monthlyCo2 * 12).toFixed(0));
  const treesEquivalent = Math.max(1, Math.round(yearlyCo2 / 21));
  const petrolSavedLiters = Math.round(yearlyCo2 / 2.31);
  const ecoScore = Math.min(100, Math.round((monthlyCo2 / 220) * 100));

  const chartData = [
    { name: 'Plastic', co2: Number(plasticCo2.toFixed(1)), color: '#2563eb' },
    { name: 'Paper', co2: Number(paperCo2.toFixed(1)), color: '#f59e0b' },
    { name: 'Organic', co2: Number(organicCo2.toFixed(1)), color: '#059669' },
    { name: 'E-Waste', co2: Number(ewasteCo2.toFixed(1)), color: '#7c3aed' },
    { name: 'Transit', co2: Number(transitCo2.toFixed(1)), color: '#0d9488' },
    { name: 'Power', co2: Number(powerCo2.toFixed(1)), color: '#16a34a' },
  ];

  function handleReset() {
    setPlasticKg(12);
    setPaperKg(18);
    setOrganicKg(30);
    setEwasteKg(3);
    setEvKm(120);
    setPowerKwh(40);
  }

  return (
    <div className="flex-col gap-6">
      <div className="page-header">
        <div>
          <h1 className="page-title">Carbon Footprint Calculator</h1>
          <p className="page-subtitle">
            Adjust your monthly recycling &amp; lifestyle sliders to calculate real CO₂ emissions saved
          </p>
        </div>
        <button className="btn btn-secondary btn-sm" onClick={handleReset}>
          <RotateCcw size={15} /> Reset Defaults
        </button>
      </div>

      {/* Live Impact Results */}
      <div className="grid-4">
        <div className="dark-card" style={{ padding: 22 }}>
          <div className="flex items-center justify-between" style={{ marginBottom: 6 }}>
            <span style={{ fontSize: '0.8rem', color: '#8ab19f', fontWeight: 600 }}>
              Monthly CO₂ Saved
            </span>
            <Globe2 size={20} color="#6ee7b7" />
          </div>
          <div className="font-display" style={{ fontSize: '2rem', fontWeight: 700, color: '#fff' }}>
            {monthlyCo2} kg
          </div>
          <div style={{ fontSize: '0.78rem', color: '#6ee7b7' }}>
            {yearlyCo2.toLocaleString()} kg / year impact
          </div>
        </div>

        <div className="card stat-card">
          <div className="flex items-center justify-between">
            <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              Trees Equivalent
            </span>
            <div className="stat-icon" style={{ background: '#dcfce7', color: '#15803d' }}>
              <TreePine size={21} />
            </div>
          </div>
          <div className="stat-value">{treesEquivalent} Trees</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Absorbed per year</div>
        </div>

        <div className="card stat-card">
          <div className="flex items-center justify-between">
            <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              Fuel Avoided
            </span>
            <div className="stat-icon" style={{ background: '#fef3c7', color: '#b45309' }}>
              <Fuel size={21} />
            </div>
          </div>
          <div className="stat-value">{petrolSavedLiters} L</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Petrol equivalent / year</div>
        </div>

        <div className="card stat-card">
          <div className="flex items-center justify-between">
            <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              Eco Impact Score
            </span>
            <div className="stat-icon" style={{ background: '#ede9fe', color: '#6d28d9' }}>
              <Sparkles size={21} />
            </div>
          </div>
          <div className="stat-value">{ecoScore}/100</div>
          <div className="progress-track" style={{ marginTop: 6 }}>
            <div className="progress-fill" style={{ width: `${ecoScore}%` }} />
          </div>
        </div>
      </div>

      {/* Sliders + Chart */}
      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div className="card flex-col gap-4">
          <h2 style={{ fontSize: '1.18rem' }}>Monthly Sustainability Inputs</h2>

          {[
            { label: 'Plastic Recycled (kg/mo)', value: plasticKg, set: setPlasticKg, max: 60, unit: 'kg', factor: '2.5 kg CO₂/kg' },
            { label: 'Paper & Cardboard Recycled (kg/mo)', value: paperKg, set: setPaperKg, max: 80, unit: 'kg', factor: '1.8 kg CO₂/kg' },
            { label: 'Organic Wet Waste Composted (kg/mo)', value: organicKg, set: setOrganicKg, max: 120, unit: 'kg', factor: '1.4 kg CO₂/kg' },
            { label: 'E-Waste Safely Recycled (kg/mo)', value: ewasteKg, set: setEwasteKg, max: 20, unit: 'kg', factor: '5.8 kg CO₂/kg' },
            { label: 'Metro / EV Travel (km/mo)', value: evKm, set: setEvKm, max: 500, unit: 'km', factor: '0.19 kg CO₂/km' },
            { label: 'Electricity Conserved (kWh/mo)', value: powerKwh, set: setPowerKwh, max: 200, unit: 'kWh', factor: '0.82 kg CO₂/kWh' },
          ].map((s) => (
            <div key={s.label}>
              <div className="flex justify-between items-center" style={{ marginBottom: 6 }}>
                <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>{s.label}</span>
                <span className="badge badge-green">
                  {s.value} {s.unit}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={s.max}
                value={s.value}
                onChange={(e) => s.set(Number(e.target.value))}
                className="eco-slider"
              />
              <div style={{ fontSize: '0.74rem', color: 'var(--text-soft)', marginTop: 3 }}>
                Impact Factor: {s.factor}
              </div>
            </div>
          ))}
        </div>

        <div className="flex-col gap-4">
          <div className="card">
            <h2 style={{ fontSize: '1.18rem', marginBottom: 4 }}>CO₂ Savings Breakdown (kg/mo)</h2>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 16 }}>
              Live chart updates instantly as you move the sliders
            </p>
            <div style={{ width: '100%', height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e6efe9" />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#52695e' }} />
                  <YAxis tick={{ fontSize: 12, fill: '#52695e' }} />
                  <Tooltip
                    formatter={(value) => [`${value} kg CO₂`, 'Saved']}
                    contentStyle={{ borderRadius: 12, border: '1px solid #d8e5dd' }}
                  />
                  <Bar dataKey="co2" radius={[8, 8, 0, 0]}>
                    {chartData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div
            className="card"
            style={{ background: 'linear-gradient(135deg, #ecfdf5 0%, #f0fdfa 100%)', borderColor: '#a7f3d0' }}
          >
            <div className="flex items-center gap-2" style={{ marginBottom: 8 }}>
              <Zap size={18} color="var(--primary)" />
              <strong style={{ fontSize: '1rem' }}>Personalized Eco Recommendation</strong>
            </div>
            <p style={{ fontSize: '0.88rem', color: '#065f46' }}>
              {ecoScore >= 80
                ? 'Outstanding! You are in the top 10% of low-carbon households. Keep logging segregation to unlock Eco Champion rewards.'
                : ecoScore >= 45
                ? 'Great momentum! Increasing organic composting by 15 kg/mo or shifting 50 km to Metro transit can boost your yearly savings past 1.5 tons CO₂.'
                : 'Quick win: start recycling clean plastic and dry cardboard weekly — just 10 kg/mo saves over 300 kg CO₂ annually.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}