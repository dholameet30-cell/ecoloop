import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import {
  Play,
  Pause,
  Truck,
  Phone,
  Gauge,
  BatteryCharging,
  MapPin,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MAP_CENTER } from '../data/seedData';

const TRUCK_COLORS = {
  'TRK-01': '#059669',
  'TRK-02': '#2563eb',
  'TRK-03': '#7c3aed',
};

function makeTruckIcon(color, label) {
  return L.divIcon({
    className: '',
    html: `
      <div class="truck-marker-wrap" title="${label}">
        <div class="truck-marker-ring" style="background:${color}55;"></div>
        <div class="truck-marker-dot" style="background:${color};">🚚</div>
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
  });
}

const pickupDotIcon = L.divIcon({
  className: '',
  html: `<div style="width:14px;height:14px;border-radius:50%;background:#f59e0b;border:2.5px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,0.3);"></div>`,
  iconSize: [14, 14],
  iconAnchor: [7, 7],
});

export default function TrackingPage() {
  const { vehicles, pickups, isTrackingPaused, setIsTrackingPaused } = useApp();
  const [selectedId, setSelectedId] = useState(vehicles[0]?.id || 'TRK-01');

  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef({});

  // Initialize Leaflet Map, Routes & Pickup Pins once
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current).setView(MAP_CENTER, 12);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    // Draw planned route polylines
    vehicles.forEach((v) => {
      const color = TRUCK_COLORS[v.id] || '#059669';
      L.polyline([...v.waypoints, v.waypoints[0]], {
        color,
        weight: 3,
        opacity: 0.55,
        dashArray: '8 8',
      }).addTo(map);

      const pos = v.waypoints[v.routeIndex];
      const marker = L.marker(pos, { icon: makeTruckIcon(color, v.name) }).addTo(map);
      marker.bindPopup(
        `<b>${v.name}</b><br/>Driver: ${v.driver}<br/>Zone: ${v.zone}<br/>Speed: ${v.speedKmh} km/h`
      );
      markersRef.current[v.id] = marker;
    });

    // Plot active pickup locations as amber dots
    pickups
      .filter((p) => p.status !== 'Verified')
      .forEach((p) => {
        L.marker([p.lat, p.lng], { icon: pickupDotIcon })
          .addTo(map)
          .bindPopup(`<b>Pickup ${p.id}</b><br/>${p.userName}<br/>Status: ${p.status}`);
      });

    mapRef.current = map;
    const t = setTimeout(() => map.invalidateSize(), 250);
    return () => {
      clearTimeout(t);
      map.remove();
      mapRef.current = null;
      markersRef.current = {};
    };
  }, []);

  // Smoothly update moving truck positions every GPS tick
  useEffect(() => {
    vehicles.forEach((v) => {
      const marker = markersRef.current[v.id];
      const pos = v.waypoints[v.routeIndex];
      if (marker && pos) {
        marker.setLatLng(pos);
      }
    });
  }, [vehicles]);

  function focusTruck(vehicle) {
    setSelectedId(vehicle.id);
    const pos = vehicle.waypoints[vehicle.routeIndex];
    if (mapRef.current && pos) {
      mapRef.current.flyTo(pos, 14, { duration: 0.9 });
      markersRef.current[vehicle.id]?.openPopup();
    }
  }

  return (
    <div className="flex-col gap-6">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Real-Time Fleet Tracking</h1>
          <p className="page-subtitle">
            Monitor live EV &amp; CNG waste collection vehicles moving across Ahmedabad routes
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="badge badge-green" style={{ padding: '8px 12px' }}>
            <span className="live-dot" /> {isTrackingPaused ? 'GPS Paused' : 'Live Updating (2.8s)'}
          </span>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setIsTrackingPaused((p) => !p)}
          >
            {isTrackingPaused ? <Play size={15} /> : <Pause size={15} />}
            {isTrackingPaused ? 'Resume' : 'Pause'}
          </button>
        </div>
      </div>

      {/* Map + Vehicle Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.75fr) minmax(300px, 1fr)',
          gap: 20,
          alignItems: 'start',
        }}
        className="tracking-layout"
      >
        <div className="card" style={{ padding: 14 }}>
          <div
            ref={mapContainerRef}
            style={{ width: '100%', height: 520, borderRadius: 16, overflow: 'hidden' }}
          />
          <div
            className="flex items-center justify-between flex-wrap gap-2"
            style={{ marginTop: 12, padding: '0 6px', fontSize: '0.82rem', color: 'var(--text-muted)' }}
          >
            <div className="flex items-center gap-3 flex-wrap">
              <span className="flex items-center gap-1">
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#059669', display: 'inline-block' }} />
                EV Alpha
              </span>
              <span className="flex items-center gap-1">
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#2563eb', display: 'inline-block' }} />
                CNG Beta
              </span>
              <span className="flex items-center gap-1">
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#7c3aed', display: 'inline-block' }} />
                E-Waste Gamma
              </span>
              <span className="flex items-center gap-1">
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#f59e0b', display: 'inline-block' }} />
                Pending Pickup
              </span>
            </div>
            <span>Click any truck card to zoom →</span>
          </div>
        </div>

        {/* Fleet Status Cards */}
        <div className="flex-col gap-3">
          {vehicles.map((v) => {
            const color = TRUCK_COLORS[v.id] || '#059669';
            const pos = v.waypoints[v.routeIndex];
            const active = selectedId === v.id;
            return (
              <button
                key={v.id}
                onClick={() => focusTruck(v)}
                className="card card-hover flex-col gap-3"
                style={{
                  textAlign: 'left',
                  border: active ? `2px solid ${color}` : '1px solid var(--border)',
                  padding: 18,
                }}
              >
                <div className="flex items-center justify-between" style={{ width: '100%' }}>
                  <div className="flex items-center gap-2">
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 12,
                        background: color,
                        color: '#fff',
                        display: 'grid',
                        placeItems: 'center',
                      }}
                    >
                      <Truck size={19} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>{v.name}</div>
                      <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)' }}>{v.id} • {v.zone}</div>
                    </div>
                  </div>
                  <span className="badge badge-green">{v.status}</span>
                </div>

                <div className="flex items-center gap-4 flex-wrap" style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  <span className="flex items-center gap-1"><Gauge size={14} /> {v.speedKmh} km/h</span>
                  <span className="flex items-center gap-1"><BatteryCharging size={14} /> {v.fuelType}</span>
                  <span className="flex items-center gap-1"><Phone size={14} /> {v.driver}</span>
                </div>

                <div style={{ width: '100%' }}>
                  <div className="flex justify-between" style={{ fontSize: '0.78rem', marginBottom: 4 }}>
                    <span style={{ color: 'var(--text-muted)' }}>Load Capacity</span>
                    <strong>{v.capacityPct}% full</strong>
                  </div>
                  <div className="progress-track" style={{ height: 8 }}>
                    <div className="progress-fill" style={{ width: `${v.capacityPct}%`, background: color }} />
                  </div>
                </div>

                <div className="flex items-center justify-between" style={{ width: '100%', fontSize: '0.76rem', color: 'var(--text-soft)' }}>
                  <span className="flex items-center gap-1">
                    <MapPin size={12} /> {pos[0].toFixed(4)}, {pos[1].toFixed(4)}
                  </span>
                  <span>Stop {v.routeIndex + 1} / {v.waypoints.length}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 980px) {
          .tracking-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}