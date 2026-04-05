/**
 * Dashboard Page
 * Main dashboard page with summary, charts, and role-based UI with dark mode support
 */
import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { ThemeContext } from '../context/ThemeContext';
import { actionTypes } from '../context/reducer';
import Card from '../components/common/Card';
import LineChart from '../components/charts/LineChart';
import BarChart from '../components/charts/BarChart';
import PieChart from '../components/charts/PieChart';
import Button from '../components/common/Button';

export const Dashboard = () => {
  const { state, dispatch } = useContext(AppContext);
  const { isDark } = useContext(ThemeContext);
  const { transactions, user } = state;

  // Calculate stats
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  const transactionCount = transactions.length;

  const handleRoleChange = (newRole) => {
    dispatch({
      type: actionTypes.SET_USER_ROLE,
      payload: newRole,
    });
  };

  return (
    <div>
      <div className={`flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 ${isDark ? 'text-white' : 'text-gray-800'}`}>
        <h1 className="text-2xl sm:text-3xl font-bold">Dashboard</h1>
        <div className="w-full sm:w-auto flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
            <span className="block sm:inline">Current Role:</span>
            <select
              value={user.role}
              onChange={(e) => handleRoleChange(e.target.value)}
              className={`w-full sm:w-auto mt-2 sm:mt-0 ml-0 sm:ml-2 px-3 py-2 sm:py-1 border rounded font-semibold ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300 bg-white'}`}
            >
              <option value="viewer">Viewer (Read Only)</option>
              <option value="user">User (Add Only)</option>
              <option value="admin">Admin (Full Access)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Role Info Banner */}
      <div className={`mb-6 p-4 rounded-lg border-l-4 ${isDark ? 'bg-blue-900 border-blue-500 text-gray-200' : 'bg-blue-50 border-blue-500 text-gray-700'}`}>
        <p className="text-sm">
          <span className={`font-semibold ${isDark ? 'text-blue-300' : 'text-blue-700'}`}>Role: {user.role.toUpperCase()}</span>
          {user.role === 'viewer' && ' • You can only view data'}
          {user.role === 'user' && ' • You can add transactions'}
          {user.role === 'admin' && ' • You have full access including editing and deleting'}
        </p>
      </div>

      {/* Empty State */}
      {transactionCount === 0 && (
        <div className={`p-6 sm:p-8 rounded-lg border-2 border-dashed text-center mb-6 ${isDark ? 'border-gray-600 bg-gray-800 text-gray-400' : 'border-gray-300 bg-gray-50 text-gray-600'}`}>
          <p className="text-base sm:text-lg font-semibold mb-2">📊 No Data Yet</p>
          <p className="text-sm">Start by adding your first transaction to see financial insights</p>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
        <Card className={`border-l-4 border-green-500 ${isDark ? 'bg-gray-800 border-gray-700' : ''}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`mb-2 text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Total Income</p>
              <p className="text-3xl font-bold text-green-600">${totalIncome.toFixed(2)}</p>
              <p className={`text-xs mt-2 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{transactions.filter(t => t.type === 'income').length} income entries</p>
            </div>
            <div className="text-5xl text-green-200">💰</div>
          </div>
        </Card>

        <Card className={`border-l-4 border-red-500 ${isDark ? 'bg-gray-800 border-gray-700' : ''}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`mb-2 text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Total Expenses</p>
              <p className="text-3xl font-bold text-red-600">${totalExpense.toFixed(2)}</p>
              <p className={`text-xs mt-2 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{transactions.filter(t => t.type === 'expense').length} expense entries</p>
            </div>
            <div className="text-5xl text-red-200">💸</div>
          </div>
        </Card>

        <Card className={`border-l-4 border-blue-500 ${isDark ? 'bg-gray-800 border-gray-700' : ''}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`mb-2 text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Balance</p>
              <p className={`text-3xl font-bold ${balance >= 0 ? 'text-blue-600' : 'text-orange-600'}`}>
                ${balance.toFixed(2)}
              </p>
              <p className={`text-xs mt-2 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{balance >= 0 ? 'Surplus' : 'Deficit'}</p>
            </div>
            <div className="text-5xl text-blue-200">💳</div>
          </div>
        </Card>

        <Card className={`border-l-4 border-purple-500 ${isDark ? 'bg-gray-800 border-gray-700' : ''}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`mb-2 text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Transactions</p>
              <p className="text-3xl font-bold text-purple-600">{transactionCount}</p>
              <p className={`text-xs mt-2 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Total records</p>
            </div>
            <div className="text-5xl text-purple-200">📊</div>
          </div>
        </Card>
      </div>

      {/* Performance Indicators */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6">
        <Card className={isDark ? 'bg-gray-800 border-gray-700' : ''}>
          <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-800'}`}>Financial Health</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Savings Rate</span>
                <span className={`font-semibold ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
                  {totalIncome > 0 ? ((balance / totalIncome * 100).toFixed(1)) : 0}%
                </span>
              </div>
              <div className={`w-full rounded-full h-2 ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
                <div 
                  className="bg-green-500 h-2 rounded-full" 
                  style={{ width: `${Math.min(100, totalIncome > 0 ? (balance / totalIncome * 100) : 0)}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Expense Ratio</span>
                <span className={`font-semibold ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
                  {totalIncome > 0 ? ((totalExpense / totalIncome * 100).toFixed(1)) : 0}%
                </span>
              </div>
              <div className={`w-full rounded-full h-2 ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
                <div 
                  className="bg-orange-500 h-2 rounded-full" 
                  style={{ width: `${Math.min(100, totalIncome > 0 ? (totalExpense / totalIncome * 100) : 0)}%` }}
                ></div>
              </div>
            </div>
          </div>
        </Card>

        <Card className={isDark ? 'bg-gray-800 border-gray-700' : ''}>
          <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-800'}`}>Key Metrics</h3>
          <div className="space-y-3">
            <div className={`flex justify-between py-2 border-b ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
              <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>Avg Income per Entry</span>
              <span className={`font-semibold ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
                ${transactions.filter(t => t.type === 'income').length > 0 
                  ? (totalIncome / transactions.filter(t => t.type === 'income').length).toFixed(2)
                  : '0.00'}
              </span>
            </div>
            <div className={`flex justify-between py-2 border-b ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
              <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>Avg Expense per Entry</span>
              <span className={`font-semibold ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
                ${transactions.filter(t => t.type === 'expense').length > 0
                  ? (totalExpense / transactions.filter(t => t.type === 'expense').length).toFixed(2)
                  : '0.00'}
              </span>
            </div>
            <div className={`flex justify-between py-2`}>
              <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>Largest Transaction</span>
              <span className={`font-semibold ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
                ${transactions.length > 0 
                  ? Math.max(...transactions.map(t => t.amount)).toFixed(2)
                  : '0.00'}
              </span>
            </div>
          </div>
        </Card>
      </div>

      {/* Charts Row 1 */}
      {transactionCount > 0 && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6">
            <LineChart title="Income vs Expense Trend" />
            <BarChart title="Spending by Category" />
          </div>

          {/* Charts Row 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6">
            <PieChart title="Spending Distribution" />

            {/* Recent Transactions */}
            <Card className={isDark ? 'bg-gray-800 border-gray-700' : ''}>
              <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-800'}`}>Recent Activity</h3>
              <div className="space-y-3">
                {transactions.slice(-5).reverse().map((transaction) => (
                  <div key={transaction.id} className={`flex justify-between items-center py-2 border-b last:border-b-0 ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                    <div className="flex-1">
                      <p className={`font-medium ${isDark ? 'text-white' : 'text-gray-800'}`}>{transaction.description}</p>
                      <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{transaction.date} • {transaction.category}</p>
                    </div>
                    <p
                      className={`font-bold whitespace-nowrap ml-4 ${
                        transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                      }`}
                    >
                      {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
              <button className={`mt-4 w-full py-2 rounded transition font-medium ${isDark ? 'text-blue-400 hover:bg-gray-700' : 'text-blue-600 hover:bg-blue-50'}`}>
                View All Transactions →
              </button>
            </Card>
          </div>
        </>
      )}

      {/* Quick Actions */}
      <Card className={isDark ? 'bg-gray-800 border-gray-700' : ''}>
        <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-800'}`}>Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4">
          <button className={`p-4 border-2 rounded-lg transition text-center ${isDark ? 'border-blue-700 hover:bg-gray-700' : 'border-blue-200 hover:bg-blue-50'}`}>
            <p className="text-2xl mb-2">➕</p>
            <p className={`font-medium text-sm ${isDark ? 'text-gray-300' : 'text-gray-800'}`}>Add Transaction</p>
          </button>
          <button className={`p-4 border-2 rounded-lg transition text-center ${isDark ? 'border-green-700 hover:bg-gray-700' : 'border-green-200 hover:bg-green-50'}`}>
            <p className="text-2xl mb-2">📗</p>
            <p className={`font-medium text-sm ${isDark ? 'text-gray-300' : 'text-gray-800'}`}>Set Budget</p>
          </button>
          <button className={`p-4 border-2 rounded-lg transition text-center ${isDark ? 'border-purple-700 hover:bg-gray-700' : 'border-purple-200 hover:bg-purple-50'}`}>
            <p className="text-2xl mb-2">📈</p>
            <p className={`font-medium text-sm ${isDark ? 'text-gray-300' : 'text-gray-800'}`}>View Insights</p>
          </button>
          <button className={`p-4 border-2 rounded-lg transition text-center ${isDark ? 'border-orange-700 hover:bg-gray-700' : 'border-orange-200 hover:bg-orange-50'}`}>
            <p className="text-2xl mb-2">⬇️</p>
            <p className={`font-medium text-sm ${isDark ? 'text-gray-300' : 'text-gray-800'}`}>Export Data</p>
          </button>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;
