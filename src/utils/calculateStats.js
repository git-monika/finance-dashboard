/**
 * Calculate Stats Utility
 * Utility functions for calculating financial statistics
 */

export const calculateTotalIncome = (transactions) => {
  return transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
};

export const calculateTotalExpense = (transactions) => {
  return transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
};

export const calculateBalance = (transactions) => {
  return calculateTotalIncome(transactions) - calculateTotalExpense(transactions);
};

export const calculateByCategory = (transactions) => {
  const byCategory = {};
  transactions.forEach((t) => {
    if (!byCategory[t.category]) {
      byCategory[t.category] = 0;
    }
    byCategory[t.category] += t.amount;
  });
  return byCategory;
};

export const calculateAverageTransaction = (transactions) => {
  if (transactions.length === 0) return 0;
  const total = transactions.reduce((sum, t) => sum + t.amount, 0);
  return total / transactions.length;
};

export default {
  calculateTotalIncome,
  calculateTotalExpense,
  calculateBalance,
  calculateByCategory,
  calculateAverageTransaction,
};
