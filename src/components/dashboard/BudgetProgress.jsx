import { useState } from 'react';
import { useTransactions } from '../../context/TransactionContext';
import { calculateTotals, formatCurrency } from '../../utils/financeUtils';
import { Edit2, Check } from 'lucide-react';
import { useAnimatedValue } from '../../hooks/useAnimatedValue';
import './BudgetProgress.css';

export default function BudgetProgress() {
  const { allTransactions, monthlyBudget, setMonthlyBudget } = useTransactions();
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(monthlyBudget);

  const { expense } = calculateTotals(allTransactions);
  const animatedExpense = useAnimatedValue(expense);
  const animatedBudget = useAnimatedValue(monthlyBudget);

  const percentage = Math.min((animatedExpense / animatedBudget) * 100, 100) || 0;
  const isOverBudget = expense > monthlyBudget;

  const handleSave = () => {
    const val = parseFloat(editValue);
    if (!isNaN(val) && val > 0) {
      setMonthlyBudget(val);
    }
    setIsEditing(false);
  };

  return (
    <div className="glass-panel budget-container">
      <div className="budget-header">
        <div className="budget-title">
          <h3>Monthly Budget Goal</h3>
          {isEditing ? (
            <div className="budget-edit-group">
              <input 
                type="number" 
                value={editValue} 
                onChange={(e) => setEditValue(e.target.value)}
                className="budget-input"
                autoFocus
              />
              <button className="action-btn" onClick={handleSave}><Check size={16}/></button>
            </div>
          ) : (
            <div className="budget-display">
              <span className="budget-amount">{formatCurrency(animatedBudget)}</span>
              <button className="action-btn edit" onClick={() => setIsEditing(true)}><Edit2 size={14}/></button>
            </div>
          )}
        </div>
        <div className="budget-stats">
          <span className={isOverBudget ? 'over-budget' : ''}>
            {formatCurrency(animatedExpense)} spent
          </span>
        </div>
      </div>
      
      <div className="progress-bar-bg">
        <div 
          className={`progress-fill ${isOverBudget ? 'danger' : ''}`} 
          style={{ width: `${percentage}%` }}
        />
      </div>
      
      {isOverBudget && <p className="over-budget-warning">You have exceeded your monthly budget limit!</p>}
    </div>
  );
}
