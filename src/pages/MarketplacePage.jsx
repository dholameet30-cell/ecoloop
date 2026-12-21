import { useState } from 'react';
import {
  Search,
  Plus,
  ShoppingBag,
  ShieldCheck,
  MapPin,
  X,
  Package,
  Globe2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const CATEGORIES = ['All', 'Plastic', 'Paper', 'Metal', 'E-Waste', 'Compost', 'Glass'];

export default function MarketplacePage() {
  const { marketplace, orders, addMarketplaceListing, purchaseListing } = useApp();

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [buyItem, setBuyItem] = useState(null);
  const [buyQty, setBuyQty] = useState(10);
  const [showAddModal, setShowAddModal] = useState(false);

  const [form, setForm] = useState({
    title: '',
    category: 'Plastic',
    pricePerKg: 35,
    stockKg: 200,
    minOrderKg: 10,
    purity: '96% Clean',
    location: 'Ahmedabad GIDC',
    description: '',
  });

  const filtered = marketplace.filter((item) => {
    const matchCat = category === 'All' || item.category === category;
    const matchSearch =
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.seller.toLowerCase().includes(query.toLowerCase()) ||
      item.location.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchSearch;
  });

  function openBuy(item) {
    setBuyItem(item);
    setBuyQty(Math.min(item.minOrderKg, item.stockKg || 1));
  }

  function handleConfirmBuy(e) {
    e.preventDefault();
    if (!buyItem) return;
    const ok = purchaseListing(buyItem.id, buyQty);
    if (ok) setBuyItem(null);
  }

  function handleCreateListing(e) {
    e.preventDefault();
    addMarketplaceListing(form);
    setShowAddModal(false);
    setForm({
      title: '',
      category: 'Plastic',
      pricePerKg: 35,
      stockKg: 200,
      minOrderKg: 10,
      purity: '96% Clean',
      location: 'Ahmedabad GIDC',
      description: '',
    });
  }

  return (
    <div className="flex-col gap-6">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Recycling Marketplace</h1>
          <p className="page-subtitle">
            Buy &amp; sell verified sorted recyclables directly between households, businesses &amp; units
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
          <Plus size={18} /> List Material
        </button>
      </div>

      {/* Search & Filters */}
      <div className="card flex items-center justify-between flex-wrap gap-3" style={{ padding: 16 }}>
        <div style={{ position: 'relative', flex: '1 1 260px', maxWidth: 380 }}>
          <Search
            size={17}
            color="var(--text-soft)"
            style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)' }}
          />
          <input
            className="input"
            style={{ paddingLeft: 40 }}
            placeholder="Search plastic, metal, seller, area..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="chip-row">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`chip ${category === cat ? 'active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Marketplace Cards */}
      {filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 48 }}>
          <Package size={36} color="var(--text-soft)" style={{ margin: '0 auto 10px' }} />
          <h3>No matching listings found</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: 4 }}>
            Try clearing your search or switching category filter.
          </p>
        </div>
      ) : (
        <div className="grid-3">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="card card-hover flex-col justify-between"
              style={{ padding: 0, overflow: 'hidden' }}
            >
              <div>
                <div
                  style={{
                    background: item.accent,
                    padding: '24px 20px',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span style={{ fontSize: '2.5rem' }}>{item.emoji}</span>
                  <div className="flex-col" style={{ alignItems: 'flex-end', gap: 6 }}>
                    <span
                      style={{
                        background: 'rgba(255,255,255,0.22)',
                        padding: '4px 10px',
                        borderRadius: 999,
                        fontSize: '0.76rem',
                        fontWeight: 700,
                      }}
                    >
                      {item.category}
                    </span>
                    {item.verified && (
                      <span
                        className="flex items-center gap-1"
                        style={{ fontSize: '0.74rem', fontWeight: 700 }}
                      >
                        <ShieldCheck size={14} /> Verified
                      </span>
                    )}
                  </div>
                </div>

                <div style={{ padding: '18px 20px 12px' }}>
                  <h3 style={{ fontSize: '1.08rem', marginBottom: 6 }}>{item.title}</h3>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: 12 }}>
                    {item.description}
                  </p>

                  <div className="flex items-center gap-2 flex-wrap" style={{ fontSize: '0.78rem', marginBottom: 10 }}>
                    <span className="badge badge-green">{item.purity}</span>
                    <span className="badge badge-teal">
                      <Globe2 size={12} /> {item.co2SavedPerKg} kg CO₂/kg
                    </span>
                  </div>

                  <div
                    className="flex items-center justify-between"
                    style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}
                  >
                    <span className="flex items-center gap-1">
                      <MapPin size={13} /> {item.location}
                    </span>
                    <span>
                      Stock: <strong style={{ color: 'var(--text)' }}>{item.stockKg} kg</strong>
                    </span>
                  </div>
                </div>
              </div>

              <div
                className="flex items-center justify-between"
                style={{ padding: '14px 20px 18px', borderTop: '1px solid #eef4f0' }}
              >
                <div>
                  <span className="font-display" style={{ fontSize: '1.35rem', fontWeight: 700 }}>
                    ₹{item.pricePerKg}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}> / kg</span>
                </div>

                <button
                  className="btn btn-primary btn-sm"
                  disabled={item.stockKg <= 0}
                  onClick={() => openBuy(item)}
                >
                  <ShoppingBag size={15} /> {item.stockKg > 0 ? 'Buy Lot' : 'Sold Out'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Orders Table */}
      <div className="card">
        <h2 style={{ fontSize: '1.2rem', marginBottom: 14 }}>
          Recent Marketplace Orders ({orders.length})
        </h2>
        <div className="table-wrap">
          <table className="eco-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Material</th>
                <th>Quantity</th>
                <th>Total Amount</th>
                <th>CO₂ Saved</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((ord) => (
                <tr key={ord.id}>
                  <td><strong>{ord.id}</strong></td>
                  <td>{ord.itemTitle}</td>
                  <td>{ord.qtyKg} kg</td>
                  <td><strong>₹{ord.totalPrice.toLocaleString()}</strong></td>
                  <td style={{ color: 'var(--primary-dark)', fontWeight: 600 }}>
                    {ord.co2SavedKg} kg
                  </td>
                  <td>{ord.date}</td>
                  <td><span className="badge badge-green">{ord.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Buy Modal */}
      {buyItem && (
        <div className="modal-backdrop" onClick={() => setBuyItem(null)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between" style={{ marginBottom: 14 }}>
              <h2 style={{ fontSize: '1.35rem' }}>Confirm Material Order</h2>
              <button onClick={() => setBuyItem(null)} aria-label="Close">
                <X size={20} />
              </button>
            </div>
            <p style={{ fontWeight: 700, marginBottom: 4 }}>{buyItem.title}</p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 16 }}>
              Seller: {buyItem.seller} • Available: {buyItem.stockKg} kg • ₹{buyItem.pricePerKg}/kg
            </p>

            <form onSubmit={handleConfirmBuy} className="flex-col gap-4">
              <div className="form-group">
                <label className="form-label">Order Quantity (kg)</label>
                <input
                  type="number"
                  min={1}
                  max={buyItem.stockKg}
                  className="input"
                  value={buyQty}
                  onChange={(e) => setBuyQty(Number(e.target.value))}
                  required
                />
              </div>

              <div
                style={{
                  background: 'var(--bg-soft)',
                  borderRadius: 14,
                  padding: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div className="flex justify-between">
                  <span>Total Payable</span>
                  <strong>₹{Math.round(buyQty * buyItem.pricePerKg).toLocaleString()}</strong>
                </div>
                <div className="flex justify-between" style={{ color: 'var(--primary-dark)' }}>
                  <span>Estimated CO₂ Saved</span>
                  <strong>{(buyQty * buyItem.co2SavedPerKg).toFixed(1)} kg</strong>
                </div>
                <div className="flex justify-between" style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  <span>EcoPoints Bonus</span>
                  <strong>+{Math.round(buyQty * 2)} pts</strong>
                </div>
              </div>

              <div className="flex gap-2">
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                  <ShoppingBag size={17} /> Place Order
                </button>
                <button type="button" className="btn btn-outline" onClick={() => setBuyItem(null)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Listing Modal */}
      {showAddModal && (
        <div className="modal-backdrop" onClick={() => setShowAddModal(false)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between" style={{ marginBottom: 16 }}>
              <h2 style={{ fontSize: '1.35rem' }}>List Recyclable Material</h2>
              <button onClick={() => setShowAddModal(false)} aria-label="Close">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateListing} className="flex-col gap-3">
              <div className="form-group">
                <label className="form-label">Listing Title</label>
                <input
                  required
                  className="input"
                  placeholder="e.g. Clean HDPE Plastic Drums"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
              </div>

              <div className="grid-2" style={{ gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select
                    className="select"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                  >
                    {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Purity Grade</label>
                  <input
                    className="input"
                    value={form.purity}
                    onChange={(e) => setForm({ ...form, purity: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid-2" style={{ gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">Price (₹ / kg)</label>
                  <input
                    type="number"
                    min="1"
                    required
                    className="input"
                    value={form.pricePerKg}
                    onChange={(e) => setForm({ ...form, pricePerKg: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Available Stock (kg)</label>
                  <input
                    type="number"
                    min="5"
                    required
                    className="input"
                    value={form.stockKg}
                    onChange={(e) => setForm({ ...form, stockKg: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Pickup Location</label>
                <input
                  required
                  className="input"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  className="textarea"
                  placeholder="Condition, moisture level, packing details..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </div>

              <button type="submit" className="btn btn-primary btn-lg" style={{ marginTop: 6 }}>
                <Plus size={18} /> Publish Listing (+40 EcoPoints)
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}