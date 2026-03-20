import SummaryCards from './SummaryCards';
import TransactionFilter from './TransactionFilter';
import TransactionForm from './TransactionForm';
import TransactionList from './TransactionList';
import ExpenseChart from './ExpenseChart';
import BudgetProgress from './BudgetProgress';
import './Dashboard.css';

export default function Dashboard() {
  return (
    <main className="dashboard-layout">
      {/* Top: Summary Cards */}
      <section className="dashboard-summary">
        <SummaryCards />
      </section>

      {/* Middle: Budget & Filters */}
      <BudgetProgress />
      <TransactionFilter />

      {/* Bottom Layout */}
      <div className="dashboard-grid">
        {/* Chart */}
        <section className="glass-panel padding-box">
          <h2>Expense Breakdown</h2>
          <ExpenseChart />
        </section>

        {/* Transaction Form */}
        <section className="glass-panel padding-box form-panel">
          <h2>Add Transaction</h2>
          <TransactionForm />
        </section>

        {/* Transaction List */}
        <section className="glass-panel padding-box full-width">
          <h2>Recent Transactions</h2>
          <TransactionList />
        </section>
      </div>
    </main>
  );
}
