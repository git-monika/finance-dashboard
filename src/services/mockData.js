/**
 * Mock Data
 * Sample data for development and testing
 */

export const mockTransactions = [
  {
    id: 1,
    date: '2024-01-15',
    description: 'Monthly Salary',
    category: 'Income',
    amount: 3000,
    type: 'income',
  },
  {
    id: 2,
    date: '2024-01-16',
    description: 'Grocery Store',
    category: 'Food',
    amount: 120.50,
    type: 'expense',
  },
  {
    id: 3,
    date: '2024-01-17',
    description: 'Gas Station',
    category: 'Transport',
    amount: 45,
    type: 'expense',
  },
  {
    id: 4,
    date: '2024-01-18',
    description: 'Netflix Subscription',
    category: 'Entertainment',
    amount: 15.99,
    type: 'expense',
  },
  {
    id: 5,
    date: '2024-01-20',
    description: 'Freelance Project',
    category: 'Income',
    amount: 500,
    type: 'income',
  },
];

export const mockUser = {
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
  role: 'admin',
  avatar: 'https://avatars.example.com/johndoe',
};

export const mockStats = {
  totalIncome: 3500,
  totalExpense: 180.49,
  balance: 3319.51,
  transactions: 5,
};

export const mockCategories = [
  'Food',
  'Transport',
  'Entertainment',
  'Utilities',
  'Healthcare',
  'Shopping',
  'Income',
  'Other',
];

export default {
  mockTransactions,
  mockUser,
  mockStats,
  mockCategories,
};
