import { TransactionProvider } from './context/TransactionContext';
import Header from './components/layout/Header';
import Dashboard from './components/dashboard/Dashboard';
import MobileDashboard from './components/mobile/MobileDashboard';
import { useMediaQuery } from './hooks/useMediaQuery';

function App() {
  const isMobile = useMediaQuery('(max-width: 768px)');

  return (
    <TransactionProvider>
      <div className="layout-container">
        <Header />
        {isMobile ? <MobileDashboard /> : <Dashboard />}
      </div>
    </TransactionProvider>
  );
}

export default App;
