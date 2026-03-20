import SummaryCards from './SummaryCards';
import TransactionForm from './TransactionForm';
import TransactionList from './TransactionList';
import ExpenseChart from './ExpenseChart';
import './Dashboard.css';

export default function Dashboard() {
  return (
    <main className="dashboard-layout">
      {/* Top: Summary Cards */}
      <section className="dashboard-summary">
        <SummaryCards />
      </section>

      {/* Bottom Layout */}
      <div className="dashboard-grid">
        <div className="dashboard-column-left">
          {/* Chart */}
          <section className="glass-panel padding-box">
            <h2>Expense Breakdown</h2>
            <ExpenseChart />
          </section>
        </div>

        <div className="dashboard-column-right">
          {/* Transaction Form */}
          <section className="glass-panel padding-box">
            <h2>Add Transaction</h2>
            <TransactionForm />
          </section>

          {/* Transaction List */}
          <section className="glass-panel padding-box">
            <h2>Recent Transactions</h2>
            <TransactionList />
          </section>
        </div>
      </div>
    </main>
  );
}
