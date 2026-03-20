import { useTransactions } from '../../context/TransactionContext';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import './ExpenseChart.css';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#f43f5e', '#8b5cf6', '#0ea5e9', '#ec4899'];

export default function ExpenseChart({ height = 300 }) {
  const { transactions } = useTransactions();
  
  // Filter for expenses only and group by category
  const expenseData = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, curr) => {
      const existing = acc.find(item => item.name === curr.category);
      if (existing) {
        existing.value += parseFloat(curr.amount);
      } else {
        acc.push({ name: curr.category, value: parseFloat(curr.amount) });
      }
      return acc;
    }, [])
    .sort((a, b) => b.value - a.value);

  if (expenseData.length === 0) {
    return (
      <div className="empty-chart">
        <p>No expense data to visualize yet.</p>
      </div>
    );
  }

  const isMobile = height < 300;
  const innerR = isMobile ? 60 : 80;
  const outerR = isMobile ? 85 : 110;

  return (
    <div className="chart-container">
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie
            data={expenseData}
            cx="50%"
            cy="50%"
            innerRadius={innerR}
            outerRadius={outerR}
            paddingAngle={5}
            dataKey="value"
          >
            {expenseData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            formatter={(value) => `$${value.toFixed(2)}`}
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Legend verticalAlign="bottom" height={36} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
