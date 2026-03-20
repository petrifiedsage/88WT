import { createContext, useContext, useState, useEffect } from 'react';

const TransactionContext = createContext();

export function useTransactions() {
  const context = useContext(TransactionContext);
  if (!context) {
    throw new Error('useTransactions must be used within a TransactionProvider');
  }
  return context;
}

export function TransactionProvider({ children }) {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('wealth_transactions');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('wealth_theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [editingTransaction, setEditingTransaction] = useState(null);
  
  const [monthlyBudget, setMonthlyBudget] = useState(() => {
    const saved = localStorage.getItem('wealth_budget');
    return saved ? parseFloat(saved) : 2000;
  });

  useEffect(() => {
    localStorage.setItem('wealth_transactions', JSON.stringify(transactions));
  }, [transactions]);
  
  useEffect(() => {
    localStorage.setItem('wealth_budget', monthlyBudget.toString());
  }, [monthlyBudget]);

  useEffect(() => {
    localStorage.setItem('wealth_theme', darkMode ? 'dark' : 'light');
    if (darkMode) {
      document.body.setAttribute('data-theme', 'dark');
    } else {
      document.body.removeAttribute('data-theme');
    }
  }, [darkMode]);

  const addTransaction = (transaction) => {
    const newTx = {
      ...transaction,
      id: crypto.randomUUID(),
      date: new Date().toISOString()
    };
    setTransactions([newTx, ...transactions]);
  };

  const updateTransaction = (id, updatedData) => {
    setTransactions(transactions.map(t => t.id === id ? { ...t, ...updatedData } : t));
    setEditingTransaction(null);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
    if (editingTransaction?.id === id) {
      setEditingTransaction(null);
    }
  };

  const toggleTheme = () => setDarkMode(!darkMode);

  const seedTransactions = () => {
    const defaultData = [
      {
        id: crypto.randomUUID(),
        title: "Software Engineering Salary",
        amount: "5200.00",
        category: "Salary",
        type: "income",
        date: new Date(Date.now() - 86400000 * 5).toISOString()
      },
      {
        id: crypto.randomUUID(),
        title: "Monthly Rent",
        amount: "1850.00",
        category: "Rent",
        type: "expense",
        date: new Date(Date.now() - 86400000 * 3).toISOString()
      },
      {
        id: crypto.randomUUID(),
        title: "Whole Foods Groceries",
        amount: "145.20",
        category: "Food",
        type: "expense",
        date: new Date(Date.now() - 86400000 * 1).toISOString()
      },
      {
        id: crypto.randomUUID(),
        title: "Netflix Subscription",
        amount: "15.99",
        category: "Entertainment",
        type: "expense",
        date: new Date().toISOString()
      },
      {
        id: crypto.randomUUID(),
        title: "Uber Ride",
        amount: "24.50",
        category: "Other",
        type: "expense",
        date: new Date().toISOString()
      }
    ];
    setTransactions(defaultData);
  };

  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [filterCategory, setFilterCategory] = useState('All');

  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'All' || t.type === filterType;
    const matchesCategory = filterCategory === 'All' || t.category === filterCategory;
    return matchesSearch && matchesType && matchesCategory;
  });

  return (
    <TransactionContext.Provider value={{
      transactions: filteredTransactions,
      allTransactions: transactions,
      searchQuery, setSearchQuery,
      filterType, setFilterType,
      filterCategory, setFilterCategory,
      monthlyBudget, setMonthlyBudget,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      editingTransaction,
      setEditingTransaction,
      darkMode,
      toggleTheme,
      seedTransactions
    }}>
      {children}
    </TransactionContext.Provider>
  );
}
