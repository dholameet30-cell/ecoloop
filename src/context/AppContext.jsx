import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  ROLES,
  WASTE_CATEGORIES,
  INITIAL_PICKUPS,
  INITIAL_SEGREGATION_LOGS,
  INITIAL_MARKETPLACE,
  REWARDS_CATALOG,
  INITIAL_VEHICLES,
} from '../data/seedData';

const STORAGE_KEY = 'ecoloop_state_v1';

const AppContext = createContext(null);

function getDefaultState() {
  return {
    user: null, // null = landing page; object = logged in dashboard
    pointsBalance: 1240,
    lifetimePoints: 1890,
    totalCo2SavedKg: 146.8,
    streakDays: 12,
    pickups: INITIAL_PICKUPS,
    segregationLogs: INITIAL_SEGREGATION_LOGS,
    marketplace: INITIAL_MARKETPLACE,
    orders: [
      {
        id: 'ORD-501',
        itemTitle: 'Enriched Organic Vermicompost',
        qtyKg: 20,
        totalPrice: 280,
        co2SavedKg: 30,
        date: '2026-12-16',
        status: 'Delivered',
      },
    ],
    redemptions: [
      {
        id: 'RD-901',
        rewardTitle: 'Plant 2 Native Trees Certificate',
        pointsCost: 200,
        code: 'ECO-TREE-8421',
        date: '2026-12-14',
      },
    ],
    vehicles: INITIAL_VEHICLES,
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw);
    return {
      ...getDefaultState(),
      ...parsed,
      vehicles: parsed.vehicles?.length ? parsed.vehicles : INITIAL_VEHICLES,
    };
  } catch {
    return getDefaultState();
  }
}

export function AppProvider({ children }) {
  const [state, setState] = useState(loadState);
  const [activePage, setActivePage] = useState('dashboard');
  const [toasts, setToasts] = useState([]);
  const [isTrackingPaused, setIsTrackingPaused] = useState(false);

  // Persist to localStorage automatically
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [state]);

  // Real-time truck GPS simulation (moves smoothly along route every 2.8s)
  useEffect(() => {
    if (isTrackingPaused) return;
    const timer = setInterval(() => {
      setState((prev) => ({
        ...prev,
        vehicles: prev.vehicles.map((v) => ({
          ...v,
          routeIndex: (v.routeIndex + 1) % v.waypoints.length,
        })),
      }));
    }, 2800);
    return () => clearInterval(timer);
  }, [isTrackingPaused]);

  const notify = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  // Auth & Role Actions
  const loginAsRole = useCallback(
    (roleId, customInfo = {}) => {
      const roleMeta = ROLES.find((r) => r.id === roleId) || ROLES[0];
      const userObj = {
        role: roleMeta.id,
        roleLabel: roleMeta.label,
        name: customInfo.name?.trim() || roleMeta.demoName,
        email: customInfo.email?.trim() || roleMeta.demoEmail,
        zone: customInfo.zone?.trim() || roleMeta.demoZone,
      };
      setState((prev) => ({ ...prev, user: userObj }));
      setActivePage('dashboard');
      notify(`Welcome back, ${userObj.name}! (${roleMeta.shortLabel})`);
    },
    [notify]
  );

  const switchRole = useCallback(
    (roleId) => {
      const roleMeta = ROLES.find((r) => r.id === roleId);
      if (!roleMeta) return;
      setState((prev) => ({
        ...prev,
        user: {
          role: roleMeta.id,
          roleLabel: roleMeta.label,
          name: roleMeta.demoName,
          email: roleMeta.demoEmail,
          zone: roleMeta.demoZone,
        },
      }));
      setActivePage('dashboard');
      notify(`Switched view to ${roleMeta.label}`);
    },
    [notify]
  );

  const logout = useCallback(() => {
    setState((prev) => ({ ...prev, user: null }));
    setActivePage('dashboard');
    notify('Signed out safely');
  }, [notify]);

  // Feature 2: Waste Pickup Scheduling with Geo-location
  const schedulePickup = useCallback(
    (payload) => {
      const cat = WASTE_CATEGORIES.find((c) => c.id === payload.wasteType) || WASTE_CATEGORIES[0];
      const weight = Number(payload.weightKg) || 1;
      const estimatedPoints = Math.round(weight * cat.pointsPerKg + (payload.segregated ? 20 : 0));
      const newPickup = {
        id: `PK-${Math.floor(1050 + Math.random() * 8900)}`,
        userName: state.user?.name || 'Household User',
        zone: payload.zone || state.user?.zone || 'Navrangpura (Zone A)',
        address: payload.address,
        lat: payload.lat,
        lng: payload.lng,
        wasteType: payload.wasteType,
        weightKg: weight,
        date: payload.date,
        timeSlot: payload.timeSlot,
        segregated: Boolean(payload.segregated),
        segregationScore: payload.segregated ? 94 : 65,
        status: 'Scheduled',
        assignedTruck: payload.wasteType === 'ewaste' ? 'TRK-03' : 'TRK-01',
        pointsAwarded: estimatedPoints,
        notes: payload.notes || '',
      };

      setState((prev) => ({
        ...prev,
        pickups: [newPickup, ...prev.pickups],
        pointsBalance: prev.pointsBalance + 25,
        lifetimePoints: prev.lifetimePoints + 25,
      }));
      notify(`Pickup ${newPickup.id} scheduled! +25 booking bonus pts`);
      return newPickup;
    },
    [state.user, notify]
  );

  // Collector / Admin updates pickup status
  const updatePickupStatus = useCallback(
    (pickupId, newStatus) => {
      let earnedText = '';
      setState((prev) => {
        const updated = prev.pickups.map((p) => {
          if (p.id !== pickupId) return p;
          return { ...p, status: newStatus };
        });

        const target = prev.pickups.find((p) => p.id === pickupId);
        let addPts = 0;
        let addCo2 = 0;
        if (target && newStatus === 'Verified' && target.status !== 'Verified') {
          const cat = WASTE_CATEGORIES.find((c) => c.id === target.wasteType) || WASTE_CATEGORIES[0];
          addPts = target.pointsAwarded;
          addCo2 = Number((target.weightKg * cat.co2SavedPerKg).toFixed(1));
          earnedText = ` (+${addPts} pts & ${addCo2} kg CO₂ credited!)`;
        }

        return {
          ...prev,
          pickups: updated,
          pointsBalance: prev.pointsBalance + addPts,
          lifetimePoints: prev.lifetimePoints + addPts,
          totalCo2SavedKg: Number((prev.totalCo2SavedKg + addCo2).toFixed(1)),
        };
      });
      notify(`Pickup ${pickupId} marked as ${newStatus}${earnedText}`);
    },
    [notify]
  );

  // Feature 3: Segregation Tracking & Points
  const logSegregation = useCallback(
    ({ dryKg, wetKg, ewasteKg }) => {
      const d = Number(dryKg) || 0;
      const w = Number(wetKg) || 0;
      const e = Number(ewasteKg) || 0;
      const total = d + w + e;
      if (total <= 0) {
        notify('Please enter at least one waste weight (kg).', 'error');
        return;
      }
      const points = Math.round(d * 12 + w * 8 + e * 30);
      const co2 = Number((d * 2.1 + w * 1.4 + e * 5.8).toFixed(1));
      const score = Math.min(99, Math.round(84 + (e > 0 ? 8 : 4) + (d > 0 && w > 0 ? 5 : 0)));
      const entry = {
        id: `SG-${Date.now().toString().slice(-4)}`,
        date: new Date().toISOString().slice(0, 10),
        dryKg: d,
        wetKg: w,
        ewasteKg: e,
        score,
        points,
      };
      setState((prev) => ({
        ...prev,
        segregationLogs: [entry, ...prev.segregationLogs],
        pointsBalance: prev.pointsBalance + points,
        lifetimePoints: prev.lifetimePoints + points,
        totalCo2SavedKg: Number((prev.totalCo2SavedKg + co2).toFixed(1)),
        streakDays: prev.streakDays + 1,
      }));
      notify(`Segregation logged! Score ${score}% • +${points} EcoPoints`);
    },
    [notify]
  );

  // Feature 4: Recycling Marketplace (Add Listing & Buy)
  const addMarketplaceListing = useCallback(
    (payload) => {
      const accents = {
        Plastic: 'linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)',
        Paper: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
        Metal: 'linear-gradient(135deg, #0d9488 0%, #0f766e 100%)',
        'E-Waste': 'linear-gradient(135deg, #7c3aed 0%, #5b21b6 100%)',
        Compost: 'linear-gradient(135deg, #10b981 0%, #047857 100%)',
        Glass: 'linear-gradient(135deg, #06b6d4 0%, #0284c7 100%)',
      };
      const emojis = {
        Plastic: '🧴',
        Paper: '📦',
        Metal: '🔩',
        'E-Waste': '💻',
        Compost: '🌱',
        Glass: '🫙',
      };
      const newItem = {
        id: `MK-${Math.floor(210 + Math.random() * 780)}`,
        title: payload.title,
        category: payload.category,
        seller: state.user?.name || 'Verified Seller',
        location: payload.location || state.user?.zone || 'Ahmedabad',
        pricePerKg: Number(payload.pricePerKg),
        stockKg: Number(payload.stockKg),
        minOrderKg: Number(payload.minOrderKg) || 5,
        purity: payload.purity || '95% Sorted',
        co2SavedPerKg: 2.2,
        verified: true,
        accent: accents[payload.category] || accents.Plastic,
        emoji: emojis[payload.category] || '♻️',
        description: payload.description || 'Quality sorted recyclable material ready for dispatch.',
      };
      setState((prev) => ({
        ...prev,
        marketplace: [newItem, ...prev.marketplace],
        pointsBalance: prev.pointsBalance + 40,
        lifetimePoints: prev.lifetimePoints + 40,
      }));
      notify(`Listed "${newItem.title}" on marketplace! +40 pts`);
    },
    [state.user, notify]
  );

  const purchaseListing = useCallback(
    (itemId, qtyKg) => {
      const qty = Number(qtyKg);
      const item = state.marketplace.find((m) => m.id === itemId);
      if (!item || qty <= 0 || qty > item.stockKg) {
        notify('Invalid order quantity.', 'error');
        return false;
      }
      const totalPrice = Math.round(qty * item.pricePerKg);
      const co2SavedKg = Number((qty * item.co2SavedPerKg).toFixed(1));
      const bonusPts = Math.round(qty * 2);
      const order = {
        id: `ORD-${Math.floor(510 + Math.random() * 480)}`,
        itemTitle: item.title,
        qtyKg: qty,
        totalPrice,
        co2SavedKg,
        date: new Date().toISOString().slice(0, 10),
        status: 'Confirmed',
      };
      setState((prev) => ({
        ...prev,
        marketplace: prev.marketplace.map((m) =>
          m.id === itemId ? { ...m, stockKg: m.stockKg - qty } : m
        ),
        orders: [order, ...prev.orders],
        pointsBalance: prev.pointsBalance + bonusPts,
        lifetimePoints: prev.lifetimePoints + bonusPts,
        totalCo2SavedKg: Number((prev.totalCo2SavedKg + co2SavedKg).toFixed(1)),
      }));
      notify(`Order ${order.id} confirmed (${qty} kg)! Saved ${co2SavedKg} kg CO₂`);
      return true;
    },
    [state.marketplace, notify]
  );

  // Feature 8: Incentive & Redemption System
  const redeemReward = useCallback(
    (rewardId) => {
      const reward = REWARDS_CATALOG.find((r) => r.id === rewardId);
      if (!reward) return null;
      if (state.pointsBalance < reward.pointsCost) {
        notify(`Need ${reward.pointsCost - state.pointsBalance} more EcoPoints to redeem.`, 'error');
        return null;
      }
      const code = `ECO-${reward.category.slice(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const entry = {
        id: `RD-${Date.now().toString().slice(-4)}`,
        rewardTitle: reward.title,
        pointsCost: reward.pointsCost,
        code,
        date: new Date().toISOString().slice(0, 10),
      };
      setState((prev) => ({
        ...prev,
        pointsBalance: prev.pointsBalance - reward.pointsCost,
        redemptions: [entry, ...prev.redemptions],
      }));
      notify(`Redeemed! Voucher Code: ${code}`);
      return entry;
    },
    [state.pointsBalance, notify]
  );

  const resetDemoData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(getDefaultState());
    notify('Demo data reset to fresh defaults');
  }, [notify]);

  return (
    <AppContext.Provider
      value={{
        ...state,
        activePage,
        setActivePage,
        toasts,
        notify,
        isTrackingPaused,
        setIsTrackingPaused,
        loginAsRole,
        switchRole,
        logout,
        schedulePickup,
        updatePickupStatus,
        logSegregation,
        addMarketplaceListing,
        purchaseListing,
        redeemReward,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}