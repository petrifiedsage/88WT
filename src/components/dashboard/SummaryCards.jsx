import { useTransactions } from '../../context/TransactionContext';
import { calculateTotals, formatCurrency } from '../../utils/financeUtils';
import { ArrowUpRight, ArrowDownRight, Wallet } from 'lucide-react';
import './SummaryCards.css';

export default function SummaryCards() {
  const { transactions } = useTransactions();
  const { income, expense } = calculateTotals(transactions);
  const balance = income - expense;

  return (
    <>
      <div className="glass-panel summary-card income-card">
        <div className="card-header">
          <h3>Total Income</h3>
          <div className="icon-wrapper income">
            <ArrowUpRight size={24} />
          </div>
        </div>
        <div className="card-value">{formatCurrency(income)}</div>
      </div>

      <div className="glass-panel summary-card expense-card">
        <div className="card-header">
          <h3>Total Expenses</h3>
          <div className="icon-wrapper expense">
            <ArrowDownRight size={24} />
          </div>
        </div>
        <div className="card-value">{formatCurrency(expense)}</div>
      </div>

      <div className="glass-panel summary-card balance-card">
        <div className="card-header">
          <h3>Net Balance</h3>
          <div className="icon-wrapper balance">
            <Wallet size={24} />
          </div>
        </div>
        <div className="card-value">{formatCurrency(balance)}</div>
      </div>
    </>
  );
}
