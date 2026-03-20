import { useTransactions } from '../../context/TransactionContext';
import { formatCurrency } from '../../utils/financeUtils';
import { Trash2, Edit2 } from 'lucide-react';
import './TransactionList.css';

export default function TransactionList() {
  const { transactions, deleteTransaction, setEditingTransaction, seedTransactions } = useTransactions();

  if (transactions.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📝</div>
        <p style={{ marginBottom: '1rem' }}>Get started by adding your first transaction</p>
        <button 
          onClick={seedTransactions}
          className="submit-btn" 
          style={{ padding: '0.6rem 1.2rem', width: 'auto' }}
        >
          Load Sample Data
        </button>
      </div>
    );
  }

  return (
    <div className="transaction-list">
      {transactions.map(t => (
        <div key={t.id} className="transaction-item">
          <div className="t-info">
            <h4>{t.title}</h4>
            <span className="t-category">{t.category}</span>
          </div>
          <div className="t-actions">
            <span className={`t-amount ${t.type}`}>
              {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
            </span>
            <div className="t-buttons">
              <button 
                className="action-btn edit" 
                onClick={() => setEditingTransaction(t)}
                aria-label="Edit transaction"
              >
                <Edit2 size={16} />
              </button>
              <button 
                className="action-btn delete" 
                onClick={() => deleteTransaction(t.id)}
                aria-label="Delete transaction"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
