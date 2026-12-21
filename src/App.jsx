import { AppProvider, useApp } from './context/AppContext';
import LandingPage from './pages/LandingPage';
import AppShell from './components/AppShell';
import ToastContainer from './components/ToastContainer';
import DashboardPage from './pages/DashboardPage';
import PickupsPage from './pages/PickupsPage';
import SegregationPage from './pages/SegregationPage';
import RewardsPage from './pages/RewardsPage';
import MarketplacePage from './pages/MarketplacePage';
import CarbonCalculatorPage from './pages/CarbonCalculatorPage';
import TrackingPage from './pages/TrackingPage';
import AnalyticsPage from './pages/AnalyticsPage';

function EcoLoopRouter() {
  const { user, activePage } = useApp();

  if (!user) return <LandingPage />;

  let content;
  switch (activePage) {
    case 'dashboard':
      content = <DashboardPage />;
      break;
    case 'pickups':
      content = <PickupsPage />;
      break;
    case 'segregation':
      content = <SegregationPage />;
      break;
    case 'rewards':
      content = <RewardsPage />;
      break;
    case 'marketplace':
      content = <MarketplacePage />;
      break;
    case 'carbon':
      content = <CarbonCalculatorPage />;
      break;
    case 'tracking':
      content = <TrackingPage />;
      break;
    case 'analytics':
      content = <AnalyticsPage />;
      break;
    default:
      content = <DashboardPage />;
  }

  return <AppShell>{content}</AppShell>;
}

export default function App() {
  return (
    <AppProvider>
      <EcoLoopRouter />
      <ToastContainer />
    </AppProvider>
  );
}