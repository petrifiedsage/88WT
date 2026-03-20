import { useState, useEffect } from 'react';
import { Home, List, Plus, X } from 'lucide-react';
import { useTransactions } from '../../context/TransactionContext';
import SummaryCards from '../dashboard/SummaryCards';
import BudgetProgress from '../dashboard/BudgetProgress';
import TransactionFilter from '../dashboard/TransactionFilter';
import TransactionList from '../dashboard/TransactionList';
import ExpenseChart from '../dashboard/ExpenseChart';
import TransactionForm from '../dashboard/TransactionForm';
import './MobileDashboard.css';

export default function MobileDashboard() {
  const { editingTransaction, setEditingTransaction } = useTransactions();
  const [activeTab, setActiveTab] = useState('home'); 
  const [isAddOpen, setIsAddOpen] = useState(false);

  useEffect(() => {
    if (editingTransaction) setIsAddOpen(true);
  }, [editingTransaction]);

  const handleClose = () => {
    setIsAddOpen(false);
    setTimeout(() => {
      if (editingTransaction) setEditingTransaction(null);
    }, 400); 
  };

  return (
    <main className="mobile-layout">
      <div className="mobile-content">
        {activeTab === 'home' && (
          <div className="mobile-tab-view animate-fade-in">
            <BudgetProgress />
            <div className="mobile-summary-row">
              <SummaryCards />
            </div>
            <div className="mobile-chart-view">
              <h2 className="mobile-view-title">Expense Breakdown</h2>
              <ExpenseChart height={220} />
            </div>
          </div>
        )}
        
        {activeTab === 'history' && (
          <div className="mobile-tab-view animate-fade-in history-view">
            <div className="mobile-list-wrapper">
              <TransactionList />
            </div>
            <div className="mobile-filter-wrapper">
              <TransactionFilter />
            </div>
          </div>
        )}
      </div>

      {/* Full Screen Add/Edit Transaction Modal */}
      <div className={`mobile-modal ${isAddOpen ? 'open' : ''}`}>
        <div className="mobile-modal-header">
          <h2>{editingTransaction ? 'Edit Transaction' : 'Add Transaction'}</h2>
          <button className="mobile-close-btn" onClick={handleClose}>
            <X size={24} />
          </button>
        </div>
        <div className="mobile-modal-body">
          <TransactionForm onSuccess={handleClose} />
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="mobile-bottom-nav">
        <button 
          className={`nav-item ${activeTab === 'home' ? 'active' : ''}`}
          onClick={() => setActiveTab('home')}
        >
          <Home size={20} />
          <span>Home</span>
        </button>
        
        <button 
          className="nav-fab"
          onClick={() => setIsAddOpen(true)}
        >
          <div className="fab-inner">
            <Plus size={24} />
          </div>
        </button>

        <button 
          className={`nav-item ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          <List size={20} />
          <span>History</span>
        </button>
      </nav>
    </main>
  );
}
