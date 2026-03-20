import { useState, useEffect } from 'react';
import { useTransactions } from '../../context/TransactionContext';
import { PlusCircle, Edit3, X } from 'lucide-react';
import './TransactionForm.css';

const CATEGORIES = ['Food', 'Rent', 'Salary', 'Entertainment', 'Shopping', 'Utilities', 'Other'];

export default function TransactionForm({ onSuccess } = {}) {
  const { addTransaction, updateTransaction, editingTransaction, setEditingTransaction } = useTransactions();

  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: CATEGORIES[0],
    type: 'expense'
  });

  const [error, setError] = useState('');

  useEffect(() => {
    if (editingTransaction) {
      setFormData({
        title: editingTransaction.title,
        amount: editingTransaction.amount,
        category: editingTransaction.category,
        type: editingTransaction.type
      });
      setError('');
    }
  }, [editingTransaction]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!formData.title.trim()) {
      return setError('Please enter a title');
    }

    const amountNum = parseFloat(formData.amount);
    if (!formData.amount || isNaN(amountNum) || amountNum <= 0) {
      return setError('Please enter a valid positive amount');
    }

    if (editingTransaction) {
      updateTransaction(editingTransaction.id, {
        title: formData.title.trim(),
        amount: amountNum.toFixed(2),
        category: formData.category,
        type: formData.type
      });
    } else {
      addTransaction({
        title: formData.title.trim(),
        amount: amountNum.toFixed(2),
        category: formData.category,
        type: formData.type
      });
    }

    resetForm();
  };

  const resetForm = () => {
    setFormData({
      title: '',
      amount: '',
      category: CATEGORIES[0],
      type: 'expense'
    });
    setEditingTransaction(null);
    setError('');
    if (onSuccess) onSuccess();
  };

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      {error && <div className="error-message">{error}</div>}

      <div className="form-group">
        <label>Title</label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="e.g. Groceries"
        />
      </div>

      <div className="form-group">
        <label>Amount</label>
        <input
          type="number"
          step="0.01"
          min="0.01"
          value={formData.amount}
          onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
          placeholder="0.00"
        />
      </div>

      <div className="form-row">
        <div className="form-group half">
          <label>Type</label>
          <select
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>

        <div className="form-group half">
          <label>Category</label>
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          >
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="submit-btn primary-action">
          {editingTransaction ? <Edit3 size={18} /> : <PlusCircle size={18} />}
          {editingTransaction ? 'Update' : 'Add'}
        </button>
        {editingTransaction && (
          <button type="button" className="cancel-btn" onClick={resetForm}>
            <X size={18} />
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
