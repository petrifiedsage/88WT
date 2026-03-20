import { TransactionProvider } from './context/TransactionContext';
import Header from './components/layout/Header';
import Dashboard from './components/dashboard/Dashboard';

function App() {
  return (
    <TransactionProvider>
      <div className="layout-container">
        <Header />
        <Dashboard />
      </div>
    </TransactionProvider>
  );
}

export default App;
