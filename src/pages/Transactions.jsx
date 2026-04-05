/**
 * Transactions Page
 * Comprehensive transaction management with filtering, sorting, grouping, and export features
 */
import { useState, useContext, useMemo } from 'react';
import { AppContext } from '../context/AppContext';
import { actionTypes } from '../context/reducer';
import { exportToCSV, exportToJSON, exportCategorySummary } from '../utils/exportData';
import { ThemeContext } from '../context/ThemeContext';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Input from '../components/common/Input';

export const Transactions = () => {
  const { state, dispatch } = useContext(AppContext);
  const { isDark } = useContext(ThemeContext);
  const { transactions, user, filters } = state;

  const [localFilters, setLocalFilters] = useState(filters);
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [groupBy, setGroupBy] = useState('none'); // none, category, date, type
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: 'Food',
    date: new Date().toISOString().split('T')[0],
    type: 'expense',
  });

  // Filter and search transactions
  const filteredTransactions = useMemo(() => {
    let result = transactions.filter((transaction) => {
      const matchSearch =
        transaction.description.toLowerCase().includes(localFilters.searchTerm.toLowerCase()) ||
        transaction.category.toLowerCase().includes(localFilters.searchTerm.toLowerCase());

      const matchCategory = !localFilters.category || transaction.category === localFilters.category;
      const matchType = !localFilters.type || transaction.type === localFilters.type;

      const txDate = new Date(transaction.date);
      const matchDateFrom = !localFilters.dateFrom || txDate >= new Date(localFilters.dateFrom);
      const matchDateTo = !localFilters.dateTo || txDate <= new Date(localFilters.dateTo);

      return matchSearch && matchCategory && matchType && matchDateFrom && matchDateTo;
    });

    // Sort transactions
    result.sort((a, b) => {
      let aVal, bVal;
      if (sortBy === 'date') {
        aVal = new Date(a.date);
        bVal = new Date(b.date);
      } else if (sortBy === 'amount') {
        aVal = a.amount;
        bVal = b.amount;
      } else {
        aVal = a.description.toLowerCase();
        bVal = b.description.toLowerCase();
      }

      if (sortOrder === 'asc') {
        return aVal > bVal ? 1 : aVal < bVal ? -1 : 0;
      } else {
        return aVal < bVal ? 1 : aVal > bVal ? -1 : 0;
      }
    });

    return result;
  }, [transactions, localFilters, sortBy, sortOrder]);

  // Group transactions based on groupBy selection
  const groupedTransactions = useMemo(() => {
    if (groupBy === 'none') {
      return { 'All Transactions': filteredTransactions };
    }

    const grouped = {};
    filteredTransactions.forEach(tx => {
      let key;
      if (groupBy === 'category') {
        key = tx.category;
      } else if (groupBy === 'date') {
        key = new Date(tx.date).toLocaleDateString('en-US', { 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        });
      } else if (groupBy === 'type') {
        key = tx.type === 'income' ? '💰 Income' : '💸 Expense';
      }

      if (!grouped[key]) {
        grouped[key] = [];
      }
      grouped[key].push(tx);
    });

    return grouped;
  }, [filteredTransactions, groupBy]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setLocalFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddTransaction = (e) => {
    e.preventDefault();
    if (!formData.description.trim() || !formData.amount) {
      alert('Please fill in all fields');
      return;
    }

    const newTransaction = {
      id: Date.now(),
      ...formData,
      amount: parseFloat(formData.amount),
    };

    dispatch({
      type: actionTypes.ADD_TRANSACTION,
      payload: newTransaction,
    });

    setFormData({
      description: '',
      amount: '',
      category: 'Food',
      date: new Date().toISOString().split('T')[0],
      type: 'expense',
    });
    setShowForm(false);
  };

  const handleDeleteTransaction = (id) => {
    if (user.role !== 'admin') {
      alert('Only admins can delete transactions');
      return;
    }
    dispatch({ type: actionTypes.DELETE_TRANSACTION, payload: id });
  };

  const handleResetFilters = () => {
    setLocalFilters({
      category: null,
      dateFrom: null,
      dateTo: null,
      searchTerm: '',
      type: null,
    });
  };

  const incomeTotal = filteredTransactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const expenseTotal = filteredTransactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const categories = [...new Set(transactions.map((t) => t.category))];

  return (
    <div>
      <div className={`flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 ${isDark ? 'text-white' : 'text-gray-800'}`}>
        <h1 className="text-2xl sm:text-3xl font-bold">Transactions</h1>
        <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          Role: <span className="font-semibold capitalize text-blue-600">{user.role}</span>
        </div>
      </div>

      {/* Empty State */}
      {filteredTransactions.length === 0 && transactions.length === 0 && (
        <Card className={`p-12 text-center border-2 border-dashed ${isDark ? 'bg-gray-800 border-gray-600 text-gray-400' : 'bg-gray-50 border-gray-300 text-gray-600'}`}>
          <p className="text-xl font-semibold mb-2">💸 No Transactions Yet</p>
          <p className="text-sm mb-4">Start tracking your finances by adding a transaction</p>
          {user.role === 'admin' && (
            <Button variant="primary" onClick={() => setShowForm(true)}>
              + Add Your First Transaction
            </Button>
          )}
        </Card>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-6">
        <Card className={isDark ? 'bg-gray-800 border-gray-700' : ''}>
          <p className={`mb-2 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Total Income</p>
          <p className="text-2xl font-bold text-green-500">${incomeTotal.toFixed(2)}</p>
        </Card>
        <Card className={isDark ? 'bg-gray-800 border-gray-700' : ''}>
          <p className={`mb-2 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Total Expenses</p>
          <p className="text-2xl font-bold text-red-500">${expenseTotal.toFixed(2)}</p>
        </Card>
        <Card className={isDark ? 'bg-gray-800 border-gray-700' : ''}>
          <p className={`mb-2 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Net Balance</p>
          <p className={`text-2xl font-bold ${incomeTotal - expenseTotal >= 0 ? 'text-blue-500' : 'text-orange-500'}`}>
            ${(incomeTotal - expenseTotal).toFixed(2)}
          </p>
        </Card>
      </div>

      {/* Add Transaction Button (Admin Only) */}
      {user.role === 'admin' && (
        <div className="mb-6">
          {!showForm ? (
            <Button variant="primary" onClick={() => setShowForm(true)}>
              + Add New Transaction
            </Button>
          ) : (
            <Card className={isDark ? 'bg-gray-800 border-gray-700' : ''}>
              <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-800'}`}>Add Transaction</h3>
              <form onSubmit={handleAddTransaction} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="e.g., Grocery Shopping"
                  />
                  <Input
                    label="Amount"
                    type="number"
                    step="0.01"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    placeholder="0.00"
                  />
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'}`}
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Type</label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'}`}
                    >
                      <option value="expense">Expense</option>
                      <option value="income">Income</option>
                    </select>
                  </div>
                  <Input
                    label="Date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  />
                </div>
                <div className="flex gap-4">
                  <Button variant="primary" type="submit">
                    Add Transaction
                  </Button>
                  <Button variant="secondary" onClick={() => setShowForm(false)}>
                    Cancel
                  </Button>
                </div>
              </form>
            </Card>
          )}
        </div>
      )}

      {/* Filters Section */}
      <Card className={isDark ? 'bg-gray-800 border-gray-700' : ''}>
        <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-800'}`}>Filters & Search</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
          <Input
            label="Search"
            name="searchTerm"
            value={localFilters.searchTerm}
            onChange={handleFilterChange}
            placeholder="Search description..."
          />

          <div>
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Category</label>
            <select
              name="category"
              value={localFilters.category || ''}
              onChange={handleFilterChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'}`}
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Type</label>
            <select
              name="type"
              value={localFilters.type || ''}
              onChange={handleFilterChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'}`}
            >
              <option value="">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>

          <div>
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>From Date</label>
            <input
              type="date"
              name="dateFrom"
              value={localFilters.dateFrom || ''}
              onChange={handleFilterChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'}`}
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>To Date</label>
            <input
              type="date"
              name="dateTo"
              value={localFilters.dateTo || ''}
              onChange={handleFilterChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'}`}
            />
          </div>
        </div>
        <div className="mt-4 flex gap-2 flex-wrap">
          <Button variant="secondary" onClick={handleResetFilters}>
            Reset Filters
          </Button>
          <span className={`text-sm py-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Showing {filteredTransactions.length} of {transactions.length} transactions
          </span>
        </div>
      </Card>

      {/* Sort and Group Options */}
      <Card className={`mb-6 ${isDark ? 'bg-gray-800 border-gray-700' : ''}`}>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-start sm:items-center flex-wrap">
          <div className="w-full sm:w-auto">
            <label className={`text-sm font-medium block sm:inline mr-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Sort By:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className={`w-full sm:w-auto px-3 py-2 sm:py-1 border rounded ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'}`}
            >
              <option value="date">Date</option>
              <option value="amount">Amount</option>
              <option value="description">Description</option>
            </select>
          </div>
          <button
            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
            className={`w-full sm:w-auto px-3 py-2 sm:py-1 rounded ${isDark ? 'bg-blue-900 text-blue-300 hover:bg-blue-800' : 'bg-blue-100 text-blue-700 hover:bg-blue-200'}`}
          >
            {sortOrder === 'asc' ? '↑ Ascending' : '↓ Descending'}
          </button>

          <div className="w-full sm:w-auto">
            <label className={`text-sm font-medium block sm:inline mr-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Group By:</label>
            <select
              value={groupBy}
              onChange={(e) => setGroupBy(e.target.value)}
              className={`w-full sm:w-auto px-3 py-2 sm:py-1 border rounded ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'}`}
            >
              <option value="none">None</option>
              <option value="category">Category</option>
              <option value="date">Date</option>
              <option value="type">Type</option>
            </select>
          </div>

          {/* Export Buttons */}
          <div className="w-full sm:ml-auto flex gap-2 flex-wrap justify-start sm:justify-end">
            <button
              onClick={() => exportToCSV(filteredTransactions, 'transactions.csv')}
              className="flex-1 sm:flex-none px-3 py-2 bg-green-600 text-white rounded hover:bg-green-700 text-sm font-medium"
              title="Export to CSV"
            >
              📥 CSV
            </button>
            <button
              onClick={() => exportToJSON(filteredTransactions, 'transactions.json')}
              className="flex-1 sm:flex-none px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm font-medium"
              title="Export to JSON"
            >
              📋 JSON
            </button>
            <button
              onClick={() => exportCategorySummary(filteredTransactions, 'category-summary.json')}
              className="flex-1 sm:flex-none px-3 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 text-sm font-medium"
              title="Export category summary"
            >
              📊 Summary
            </button>
          </div>
        </div>
      </Card>

      {/* Transactions Display (Grouped) */}
      {Object.entries(groupedTransactions).map(([groupKey, groupTransactions]) => (
        <Card key={groupKey} className={`mb-6 ${isDark ? 'bg-gray-800 border-gray-700' : ''} animate-fadeIn`}>
          <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-800'}`}>
            {groupKey} ({groupTransactions.length})
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className={`border-b ${isDark ? 'bg-gray-700 border-gray-600' : 'bg-gray-100 border-gray-300'}`}>
                <tr>
                  <th className={`px-6 py-3 text-left font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Date</th>
                  <th className={`px-6 py-3 text-left font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Description</th>
                  <th className={`px-6 py-3 text-left font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Category</th>
                  <th className={`px-6 py-3 text-left font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Type</th>
                  <th className={`px-6 py-3 text-right font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Amount</th>
                  {user.role === 'admin' && (
                    <th className={`px-6 py-3 text-center font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Action</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {groupTransactions.length === 0 ? (
                  <tr>
                    <td colSpan={user.role === 'admin' ? '6' : '5'} className={`px-6 py-8 text-center ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                      No transactions found
                    </td>
                  </tr>
                ) : (
                  groupTransactions.map((transaction) => (
                    <tr key={transaction.id} className={`border-b ${isDark ? 'hover:bg-gray-700 border-gray-700' : 'hover:bg-gray-50 border-gray-200'}`}>
                      <td className={`px-6 py-4 text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{transaction.date}</td>
                      <td className={`px-6 py-4 font-medium ${isDark ? 'text-white' : 'text-gray-800'}`}>{transaction.description}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-sm ${isDark ? 'bg-gray-700 text-gray-200' : 'bg-gray-200 text-gray-800'}`}>
                          {transaction.category}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium ${
                            transaction.type === 'income'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {transaction.type === 'income' ? '➕ Income' : '➖ Expense'}
                        </span>
                      </td>
                      <td
                        className={`px-6 py-4 text-right font-semibold ${
                          transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                        }`}
                      >
                        {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
                      </td>
                      {user.role === 'admin' && (
                        <td className="px-6 py-4 text-center">
                          <button
                            onClick={() => handleDeleteTransaction(transaction.id)}
                            className="text-red-500 hover:text-red-700 font-medium"
                          >
                            Delete
                          </button>
                        </td>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          
          {/* Group Summary */}
          {groupTransactions.length > 0 && (
            <div className={`mt-4 pt-4 border-t ${isDark ? 'border-gray-700 text-gray-400' : 'border-gray-200 text-gray-600'}`}>
              <div className="flex justify-between text-sm font-medium">
                <span>Group Income: <span className="text-green-500">${groupTransactions.reduce((sum, tx) => sum + (tx.type === 'income' ? tx.amount : 0), 0).toFixed(2)}</span></span>
                <span>Group Expenses: <span className="text-red-500">${groupTransactions.reduce((sum, tx) => sum + (tx.type === 'expense' ? tx.amount : 0), 0).toFixed(2)}</span></span>
              </div>
            </div>
          )}
        </Card>
      ))}
    </div>
  );
};

export default Transactions;
