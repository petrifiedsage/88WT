export const formatCurrency = (amount) => {
  const number = parseFloat(amount);
  if (isNaN(number)) return '$0.00';
  
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(number);
};

export const calculateTotals = (transactions) => {
  return transactions.reduce((acc, curr) => {
    const amount = parseFloat(curr.amount) || 0;
    if (curr.type === 'income') {
      acc.income += amount;
    } else if (curr.type === 'expense') {
      acc.expense += amount;
    }
    return acc;
  }, { income: 0, expense: 0 });
};
