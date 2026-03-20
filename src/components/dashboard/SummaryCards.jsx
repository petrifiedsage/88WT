import { useTransactions } from '../../context/TransactionContext';
import { calculateTotals, formatCurrency } from '../../utils/financeUtils';
import { ArrowUpRight, ArrowDownRight, Wallet } from 'lucide-react';
import { useAnimatedValue } from '../../hooks/useAnimatedValue';
import './SummaryCards.css';

export default function SummaryCards() {
  const { transactions } = useTransactions();
  const { income, expense } = calculateTotals(transactions);
  const balance = income - expense;

  const animatedIncome = useAnimatedValue(income);
  const animatedExpense = useAnimatedValue(expense);
  const animatedBalance = useAnimatedValue(balance);

  return (
    <>
      <div className="glass-panel summary-card income-card">
        <div className="card-header">
          <h3>Total Income</h3>
          <div className="icon-wrapper income">
            <ArrowUpRight size={24} />
          </div>
        </div>
        <div className="card-value">{formatCurrency(animatedIncome)}</div>
      </div>

      <div className="glass-panel summary-card expense-card">
        <div className="card-header">
          <h3>Total Expenses</h3>
          <div className="icon-wrapper expense">
            <ArrowDownRight size={24} />
          </div>
        </div>
        <div className="card-value">{formatCurrency(animatedExpense)}</div>
      </div>

      <div className="glass-panel summary-card balance-card">
        <div className="card-header">
          <h3>Net Balance</h3>
          <div className="icon-wrapper balance">
            <Wallet size={24} />
          </div>
        </div>
        <div className="card-value">{formatCurrency(animatedBalance)}</div>
      </div>
    </>
  );
}
