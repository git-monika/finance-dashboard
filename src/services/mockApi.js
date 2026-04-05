/**
 * Mock API Service
 * Simulates API calls with realistic delay
 */

const API_DELAY = 500; // Simulate network delay

const mockDatabase = {
  transactions: [
    { id: 1, date: '2024-01-15', description: 'Monthly Salary', category: 'Income', amount: 5000, type: 'income' },
    { id: 2, date: '2024-01-16', description: 'Grocery Store', category: 'Food', amount: 150.50, type: 'expense' },
    { id: 3, date: '2024-01-17', description: 'Gas Station', category: 'Transport', amount: 45, type: 'expense' },
    { id: 4, date: '2024-01-18', description: 'Netflix Subscription', category: 'Entertainment', amount: 15.99, type: 'expense' },
    { id: 5, date: '2024-01-20', description: 'Freelance Project', category: 'Income', amount: 500, type: 'income' },
    { id: 6, date: '2024-01-21', description: 'Restaurant', category: 'Food', amount: 75, type: 'expense' },
    { id: 7, date: '2024-01-22', description: 'Electricity Bill', category: 'Utilities', amount: 120, type: 'expense' },
    { id: 8, date: '2024-01-23', description: 'Bonus Payment', category: 'Income', amount: 800, type: 'income' },
    { id: 9, date: '2024-01-24', description: 'Shopping Mall', category: 'Shopping', amount: 250, type: 'expense' },
    { id: 10, date: '2024-01-25', description: 'Doctor Visit', category: 'Healthcare', amount: 100, type: 'expense' },
  ],
  user: {
    id: 1,
    name: 'Monika Choudhary',
    email: 'monika@example.com',
    role: 'admin',
  },
};

// Simulate API delay
const delay = (ms = API_DELAY) => new Promise(resolve => setTimeout(resolve, ms));

export const mockApi = {
  // Transaction endpoints
  getTransactions: async () => {
    await delay();
    return { success: true, data: mockDatabase.transactions };
  },

  getTransaction: async (id) => {
    await delay();
    const transaction = mockDatabase.transactions.find((t) => t.id === id);
    return transaction ? { success: true, data: transaction } : { success: false, error: 'Not found' };
  },

  createTransaction: async (transaction) => {
    await delay();
    const newTransaction = { ...transaction, id: Date.now() };
    mockDatabase.transactions.push(newTransaction);
    return { success: true, data: newTransaction };
  },

  updateTransaction: async (id, updates) => {
    await delay();
    const index = mockDatabase.transactions.findIndex((t) => t.id === id);
    if (index !== -1) {
      mockDatabase.transactions[index] = { ...mockDatabase.transactions[index], ...updates };
      return { success: true, data: mockDatabase.transactions[index] };
    }
    return { success: false, error: 'Not found' };
  },

  deleteTransaction: async (id) => {
    await delay();
    mockDatabase.transactions = mockDatabase.transactions.filter((t) => t.id !== id);
    return { success: true, data: { id } };
  },

  // User endpoints
  getUser: async () => {
    await delay();
    return { success: true, data: mockDatabase.user };
  },

  updateUser: async (updates) => {
    await delay();
    mockDatabase.user = { ...mockDatabase.user, ...updates };
    return { success: true, data: mockDatabase.user };
  },

  // Search and filter
  searchTransactions: async (query) => {
    await delay();
    const results = mockDatabase.transactions.filter(
      (t) =>
        t.description.toLowerCase().includes(query.toLowerCase()) ||
        t.category.toLowerCase().includes(query.toLowerCase())
    );
    return { success: true, data: results };
  },

  filterTransactions: async (filters) => {
    await delay();
    let results = [...mockDatabase.transactions];

    if (filters.category) {
      results = results.filter((t) => t.category === filters.category);
    }
    if (filters.type) {
      results = results.filter((t) => t.type === filters.type);
    }
    if (filters.minAmount) {
      results = results.filter((t) => t.amount >= filters.minAmount);
    }
    if (filters.maxAmount) {
      results = results.filter((t) => t.amount <= filters.maxAmount);
    }
    if (filters.dateFrom) {
      results = results.filter((t) => new Date(t.date) >= new Date(filters.dateFrom));
    }
    if (filters.dateTo) {
      results = results.filter((t) => new Date(t.date) <= new Date(filters.dateTo));
    }

    return { success: true, data: results };
  },
};

export default mockApi;
