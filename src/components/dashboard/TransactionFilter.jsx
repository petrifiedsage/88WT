import { useTransactions } from '../../context/TransactionContext';
import { Search, Filter } from 'lucide-react';
import './TransactionFilter.css';

const CATEGORIES = ['All', 'Food', 'Rent', 'Salary', 'Entertainment', 'Shopping', 'Utilities', 'Other'];

export default function TransactionFilter() {
  const { 
    searchQuery, setSearchQuery, 
    filterType, setFilterType, 
    filterCategory, setFilterCategory 
  } = useTransactions();

  return (
    <div className="glass-panel filter-bar">
      <div className="search-input-wrapper">
        <Search size={18} className="search-icon" />
        <input 
          type="text" 
          placeholder="Search transactions..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
      </div>
      
      <div className="filter-dropdowns">
        <div className="select-wrapper">
          <Filter size={14} className="filter-icon" />
          <select 
            value={filterType} 
            onChange={(e) => setFilterType(e.target.value)}
            className="filter-select"
          >
            <option value="All">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>

        <div className="select-wrapper">
          <Filter size={14} className="filter-icon" />
          <select 
            value={filterCategory} 
            onChange={(e) => setFilterCategory(e.target.value)}
            className="filter-select"
          >
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
