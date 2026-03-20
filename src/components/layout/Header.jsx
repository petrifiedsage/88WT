import { Moon, Sun } from 'lucide-react';
import { useTransactions } from '../../context/TransactionContext';
import './Header.css';

export default function Header() {
  const { darkMode, toggleTheme } = useTransactions();

  return (
    <header className="app-header">
      <div className="header-content">
        <h1 className="logo">
          <span className="logo-icon"><img src="/favicon.svg" alt="Logo" /></span>
          WealthTracker
        </h1>
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </header>
  );
}
