import { useState } from 'react';
import { Gift, Coins, Copy, CheckCircle2, Ticket, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { REWARDS_CATALOG } from '../data/seedData';

export default function RewardsPage() {
  const { pointsBalance, lifetimePoints, redemptions, redeemReward, notify } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [latestVoucher, setLatestVoucher] = useState(null);

  const categories = ['All', 'Utility', 'Shopping', 'Transit', 'Impact', 'Gear', 'Cash'];
  const filtered =
    selectedCategory === 'All'
      ? REWARDS_CATALOG
      : REWARDS_CATALOG.filter((r) => r.category === selectedCategory);

  const nextTier = lifetimePoints < 2500 ? 2500 : 5000;
  const tierName = lifetimePoints >= 2500 ? 'Eco Champion' : 'Green Hero';
  const progressPct = Math.min(100, Math.round((lifetimePoints / nextTier) * 100));

  function handleRedeem(rewardId) {
    const res = redeemReward(rewardId);
    if (res) setLatestVoucher(res);
  }

  function copyCode(code) {
    navigator.clipboard?.writeText(code);
    notify(`Voucher code ${code} copied!`);
  }

  return (
    <div className="flex-col gap-6">
      {/* Wallet Banner */}
      <div className="dark-card" style={{ padding: '28px 30px' }}>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <span
              className="badge"
              style={{ background: 'rgba(52,211,153,0.2)', color: '#6ee7b7', marginBottom: 10 }}
            >
              <Sparkles size={13} /> Tier: {tierName}
            </span>
            <h1 style={{ fontSize: '2rem', color: '#fff' }}>
              {pointsBalance.toLocaleString()} EcoPoints
            </h1>
            <p style={{ color: '#b4d3c3', fontSize: '0.92rem', marginTop: 4 }}>
              Redeem points for utility rebates, eco-shopping vouchers, transit credits, or UPI cashout.
            </p>
          </div>

          <div style={{ minWidth: 240 }}>
            <div className="flex justify-between" style={{ fontSize: '0.82rem', color: '#cfe7da', marginBottom: 6 }}>
              <span>Next Badge Progress</span>
              <strong>{lifetimePoints} / {nextTier}</strong>
            </div>
            <div className="progress-track" style={{ background: 'rgba(255,255,255,0.14)' }}>
              <div className="progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="chip-row">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`chip ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Reward Cards */}
      <div className="grid-3">
        {filtered.map((reward) => {
          const canAfford = pointsBalance >= reward.pointsCost;
          return (
            <div key={reward.id} className="card card-hover flex-col justify-between" style={{ padding: 0, overflow: 'hidden' }}>
              <div>
                <div
                  style={{
                    background: reward.accent,
                    padding: '26px 22px',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span style={{ fontSize: '2.5rem' }}>{reward.emoji}</span>
                  <span
                    style={{
                      background: 'rgba(255,255,255,0.2)',
                      padding: '5px 12px',
                      borderRadius: 999,
                      fontWeight: 700,
                      fontSize: '0.82rem',
                    }}
                  >
                    {reward.category}
                  </span>
                </div>

                <div style={{ padding: '20px 22px 12px' }}>
                  <div style={{ fontSize: '0.78rem', color: 'var(--primary-dark)', fontWeight: 700 }}>
                    {reward.partner}
                  </div>
                  <h3 style={{ fontSize: '1.12rem', margin: '4px 0 8px' }}>{reward.title}</h3>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                    {reward.description}
                  </p>
                </div>
              </div>

              <div
                className="flex items-center justify-between"
                style={{ padding: '14px 22px 20px', borderTop: '1px solid #eef4f0' }}
              >
                <div className="flex items-center gap-1" style={{ fontWeight: 800, color: 'var(--text)' }}>
                  <Coins size={17} color="#d97706" /> {reward.pointsCost} pts
                </div>
                <button
                  className={canAfford ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm'}
                  disabled={!canAfford}
                  onClick={() => handleRedeem(reward.id)}
                >
                  <Gift size={15} /> {canAfford ? 'Redeem Now' : 'Need Points'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Redemption History */}
      <div className="card">
        <h2 style={{ fontSize: '1.2rem', marginBottom: 14 }}>Your Redeemed Vouchers ({redemptions.length})</h2>
        <div className="table-wrap">
          <table className="eco-table">
            <thead>
              <tr>
                <th>Reward</th>
                <th>Points Used</th>
                <th>Voucher Code</th>
                <th>Date</th>
                <th>Copy</th>
              </tr>
            </thead>
            <tbody>
              {redemptions.map((rd) => (
                <tr key={rd.id}>
                  <td><strong>{rd.rewardTitle}</strong></td>
                  <td>{rd.pointsCost} pts</td>
                  <td>
                    <span className="badge badge-green">
                      <Ticket size={13} /> {rd.code}
                    </span>
                  </td>
                  <td>{rd.date}</td>
                  <td>
                    <button className="btn btn-secondary btn-sm" onClick={() => copyCode(rd.code)}>
                      <Copy size={14} /> Copy
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Celebratory Voucher Modal */}
      {latestVoucher && (
        <div className="modal-backdrop" onClick={() => setLatestVoucher(null)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()} style={{ textAlign: 'center' }}>
            <div
              style={{
                width: 66,
                height: 66,
                borderRadius: '50%',
                background: '#dcfce7',
                color: '#15803d',
                display: 'grid',
                placeItems: 'center',
                margin: '0 auto 16px',
              }}
            >
              <CheckCircle2 size={36} />
            </div>
            <h2 style={{ fontSize: '1.6rem', marginBottom: 6 }}>Reward Unlocked! 🎉</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 18 }}>{latestVoucher.rewardTitle}</p>
            <div
              style={{
                background: 'var(--bg-soft)',
                border: '2px dashed var(--primary)',
                borderRadius: 14,
                padding: '16px 20px',
                fontFamily: 'var(--font-display)',
                fontSize: '1.45rem',
                fontWeight: 700,
                letterSpacing: '0.06em',
                color: 'var(--primary-dark)',
                marginBottom: 18,
              }}
            >
              {latestVoucher.code}
            </div>
            <div className="flex gap-2 justify-center">
              <button className="btn btn-primary" onClick={() => copyCode(latestVoucher.code)}>
                <Copy size={16} /> Copy Code
              </button>
              <button className="btn btn-outline" onClick={() => setLatestVoucher(null)}>
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}