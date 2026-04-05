/**
 * App Reducer
 * Redux-style reducer for global state management
 */

export const initialState = {
  user: {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    role: 'admin', // 'admin', 'user', or 'viewer'
  },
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
  filters: {
    category: null,
    dateFrom: null,
    dateTo: null,
    searchTerm: '',
    type: null,
  },
  isLoading: false,
  error: null,
};

export const actionTypes = {
  SET_USER: 'SET_USER',
  SET_USER_ROLE: 'SET_USER_ROLE',
  SET_TRANSACTIONS: 'SET_TRANSACTIONS',
  ADD_TRANSACTION: 'ADD_TRANSACTION',
  DELETE_TRANSACTION: 'DELETE_TRANSACTION',
  UPDATE_TRANSACTION: 'UPDATE_TRANSACTION',
  SET_FILTERS: 'SET_FILTERS',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
};

export const reducer = (state, action) => {
  switch (action.type) {
    case actionTypes.SET_USER:
      return { ...state, user: action.payload };
    case actionTypes.SET_USER_ROLE:
      return { ...state, user: { ...state.user, role: action.payload } };
    case actionTypes.SET_TRANSACTIONS:
      return { ...state, transactions: action.payload };
    case actionTypes.ADD_TRANSACTION:
      return { ...state, transactions: [...state.transactions, action.payload] };
    case actionTypes.DELETE_TRANSACTION:
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      };
    case actionTypes.UPDATE_TRANSACTION:
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      };
    case actionTypes.SET_FILTERS:
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case actionTypes.SET_LOADING:
      return { ...state, isLoading: action.payload };
    case actionTypes.SET_ERROR:
      return { ...state, error: action.payload };
    default:
      return state;
  }
};

export default reducer;
