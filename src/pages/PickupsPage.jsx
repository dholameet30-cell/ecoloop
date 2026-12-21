import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import {
  MapPin,
  Crosshair,
  CalendarCheck,
  CheckCircle2,
  Truck,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MAP_CENTER, WASTE_CATEGORIES } from '../data/seedData';

const STATUS_BADGE = {
  Scheduled: 'badge-amber',
  'En Route': 'badge-blue',
  Collected: 'badge-teal',
  Verified: 'badge-green',
};

const pinIcon = L.divIcon({
  className: '',
  html: `<div style="width:28px;height:28px;border-radius:50%;background:#059669;border:4px solid #fff;box-shadow:0 4px 14px rgba(0,0,0,0.3);display:grid;place-items:center;color:#fff;font-size:13px;">📍</div>`,
  iconSize: [28, 28],
  iconAnchor: [14, 14],
});

export default function PickupsPage() {
  const { user, pickups, schedulePickup, updatePickupStatus, notify } = useApp();

  const [coords, setCoords] = useState({ lat: MAP_CENTER[0] + 0.011, lng: MAP_CENTER[1] - 0.01 });
  const [address, setAddress] = useState('Near Navrangpura Cross Road, Ahmedabad');
  const [zone, setZone] = useState('Navrangpura (Zone A)');
  const [wasteType, setWasteType] = useState('dry');
  const [weightKg, setWeightKg] = useState(6);
  const [date, setDate] = useState('2026-12-21');
  const [timeSlot, setTimeSlot] = useState('09:00 AM - 11:00 AM');
  const [segregated, setSegregated] = useState(true);
  const [notes, setNotes] = useState('');

  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current).setView([coords.lat, coords.lng], 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    const marker = L.marker([coords.lat, coords.lng], { icon: pinIcon }).addTo(map);
    marker.bindPopup('<b>Pickup Location</b><br/>Click anywhere on map to move pin').openPopup();

    map.on('click', (e) => {
      const next = {
        lat: Number(e.latlng.lat.toFixed(5)),
        lng: Number(e.latlng.lng.toFixed(5)),
      };
      setCoords(next);
      marker.setLatLng([next.lat, next.lng]);
    });

    mapRef.current = map;
    markerRef.current = marker;

    const t = setTimeout(() => map.invalidateSize(), 250);
    return () => {
      clearTimeout(t);
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (markerRef.current && mapRef.current) {
      markerRef.current.setLatLng([coords.lat, coords.lng]);
    }
  }, [coords]);

  function handleUseGps() {
    if (!navigator.geolocation) {
      notify('Geolocation is not supported by this browser.', 'error');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const next = {
          lat: Number(pos.coords.latitude.toFixed(5)),
          lng: Number(pos.coords.longitude.toFixed(5)),
        };
        setCoords(next);
        mapRef.current?.setView([next.lat, next.lng], 15);
        notify('Current GPS location pinned on map!');
      },
      () => {
        notify('GPS permission denied — please click directly on the map.', 'error');
      }
    );
  }

  const activeCategory = WASTE_CATEGORIES.find((c) => c.id === wasteType) || WASTE_CATEGORIES[0];
  const estimatedPoints = Math.round(
    (Number(weightKg) || 0) * activeCategory.pointsPerKg + (segregated ? 20 : 0)
  );
  const estimatedCo2 = ((Number(weightKg) || 0) * activeCategory.co2SavedPerKg).toFixed(1);

  function handleSubmit(e) {
    e.preventDefault();
    schedulePickup({
      address,
      zone,
      lat: coords.lat,
      lng: coords.lng,
      wasteType,
      weightKg,
      date,
      timeSlot,
      segregated,
      notes,
    });
    setNotes('');
  }

  return (
    <div className="flex-col gap-6">
      <div className="page-header">
        <div>
          <h1 className="page-title">Waste Pickup Scheduling</h1>
          <p className="page-subtitle">
            Pin your exact geo-location on the map and schedule doorstep recyclable pickup
          </p>
        </div>
        <button className="btn btn-secondary" onClick={handleUseGps}>
          <Crosshair size={17} /> Use My GPS
        </button>
      </div>

      {/* Form + Map */}
      <div className="grid-2" style={{ alignItems: 'start' }}>
        <form onSubmit={handleSubmit} className="card flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 style={{ fontSize: '1.15rem' }}>Book New Pickup</h2>
            <span className="badge badge-green">
              <Sparkles size={13} /> +{estimatedPoints} Est. pts
            </span>
          </div>

          <div className="form-group">
            <label className="form-label">Waste Category</label>
            <div className="chip-row">
              {WASTE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`chip ${wasteType === cat.id ? 'active' : ''}`}
                  onClick={() => setWasteType(cat.id)}
                >
                  {cat.icon} {cat.name}
                </button>
              ))}
            </div>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Examples: {activeCategory.examples}
            </span>
          </div>

          <div className="form-group">
            <label className="form-label">Street Address / Landmark</label>
            <input
              required
              className="input"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House/Flat No, Society, Area"
            />
          </div>

          <div className="grid-2" style={{ gap: 12 }}>
            <div className="form-group">
              <label className="form-label">Municipal Zone</label>
              <select className="select" value={zone} onChange={(e) => setZone(e.target.value)}>
                <option>Navrangpura (Zone A)</option>
                <option>Vastrapur (Zone B)</option>
                <option>Satellite (Zone B)</option>
                <option>Maninagar (Zone C)</option>
                <option>Bopal (Zone D)</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Estimated Weight ({weightKg} kg)</label>
              <input
                type="number"
                min="1"
                max="500"
                step="0.5"
                className="input"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
              />
            </div>
          </div>

          <div className="grid-2" style={{ gap: 12 }}>
            <div className="form-group">
              <label className="form-label">Pickup Date</label>
              <input
                type="date"
                className="input"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Time Slot</label>
              <select className="select" value={timeSlot} onChange={(e) => setTimeSlot(e.target.value)}>
                <option>07:00 AM - 09:00 AM</option>
                <option>09:00 AM - 11:00 AM</option>
                <option>11:00 AM - 01:00 PM</option>
                <option>02:00 PM - 04:00 PM</option>
                <option>04:00 PM - 06:00 PM</option>
              </select>
            </div>
          </div>

          <label
            className="flex items-center gap-2"
            style={{
              background: 'var(--bg-soft)',
              padding: '10px 14px',
              borderRadius: 12,
              fontSize: '0.88rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <input
              type="checkbox"
              checked={segregated}
              onChange={(e) => setSegregated(e.target.checked)}
              style={{ width: 17, height: 17, accentColor: '#059669' }}
            />
            Waste is properly segregated (+20 bonus EcoPoints)
          </label>

          <div className="form-group">
            <label className="form-label">Instructions (optional)</label>
            <textarea
              className="textarea"
              placeholder="Gate code, bag color, heavy item note..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              style={{ minHeight: 68 }}
            />
          </div>

          <div
            className="flex items-center justify-between"
            style={{
              background: '#ecfdf5',
              border: '1px solid #a7f3d0',
              borderRadius: 12,
              padding: '10px 14px',
              fontSize: '0.86rem',
              color: '#065f46',
            }}
          >
            <span>Estimated CO₂ Saved: <strong>{estimatedCo2} kg</strong></span>
            <span>Coords: <strong>{coords.lat.toFixed(4)}, {coords.lng.toFixed(4)}</strong></span>
          </div>

          <button type="submit" className="btn btn-primary btn-lg">
            <CalendarCheck size={18} /> Confirm Pickup Booking
          </button>
        </form>

        {/* Interactive Leaflet Map */}
        <div className="card flex-col gap-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 style={{ fontSize: '1.15rem' }}>Geo-Location Picker</h2>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Click anywhere on the map to place your exact pickup pin
              </p>
            </div>
            <span className="badge badge-teal">
              <MapPin size={13} /> OpenStreetMap
            </span>
          </div>

          <div
            ref={mapContainerRef}
            style={{ width: '100%', height: 420, borderRadius: 16, overflow: 'hidden', border: '1px solid var(--border)' }}
          />

          <div className="flex items-center justify-between flex-wrap gap-2" style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            <span>Lat: <strong>{coords.lat}</strong></span>
            <span>Lng: <strong>{coords.lng}</strong></span>
            <span className="badge badge-green">Assigned Fleet: {wasteType === 'ewaste' ? 'TRK-03 (E-Waste)' : 'TRK-01 (EV)'}</span>
          </div>
        </div>
      </div>

      {/* Pickup History / Collector Queue */}
      <div className="card">
        <div className="flex items-center justify-between" style={{ marginBottom: 14 }}>
          <h2 style={{ fontSize: '1.2rem' }}>All Scheduled Pickups ({pickups.length})</h2>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            Status: Collector &amp; Admin can advance workflow live
          </span>
        </div>

        <div className="table-wrap">
          <table className="eco-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>User &amp; Address</th>
                <th>Category</th>
                <th>Slot</th>
                <th>Weight</th>
                <th>Points</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {pickups.map((p) => {
                const cat = WASTE_CATEGORIES.find((c) => c.id === p.wasteType) || WASTE_CATEGORIES[0];
                const canManage = user?.role === 'collector' || user?.role === 'admin';
                return (
                  <tr key={p.id}>
                    <td><strong>{p.id}</strong></td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{p.userName}</div>
                      <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)' }}>{p.address}</div>
                    </td>
                    <td>
                      <span className={`badge ${cat.badgeClass}`}>{cat.icon} {cat.name}</span>
                    </td>
                    <td>
                      <div>{p.date}</div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{p.timeSlot}</div>
                    </td>
                    <td>{p.weightKg} kg</td>
                    <td><strong style={{ color: 'var(--primary-dark)' }}>+{p.pointsAwarded}</strong></td>
                    <td>
                      <span className={`badge ${STATUS_BADGE[p.status] || 'badge-gray'}`}>{p.status}</span>
                    </td>
                    <td>
                      {p.status === 'Scheduled' && (
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => updatePickupStatus(p.id, 'En Route')}
                          disabled={!canManage}
                          title={canManage ? 'Dispatch truck' : 'Switch to Collector/Admin to update'}
                        >
                          <Truck size={14} /> Dispatch
                        </button>
                      )}
                      {p.status === 'En Route' && (
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => updatePickupStatus(p.id, 'Collected')}
                        >
                          Collected
                        </button>
                      )}
                      {p.status === 'Collected' && (
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => updatePickupStatus(p.id, 'Verified')}
                        >
                          <CheckCircle2 size={14} /> Verify &amp; Pay
                        </button>
                      )}
                      {p.status === 'Verified' && (
                        <span className="badge badge-green">Done</span>
                      )}
                    </td>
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