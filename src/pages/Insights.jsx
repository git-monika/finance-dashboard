/**
 * Insights Page
 * Comprehensive analytics and insights page
 */
import { useContext, useMemo } from 'react';
import { AppContext } from '../context/AppContext';
import { ThemeContext } from '../context/ThemeContext';
import Card from '../components/common/Card';
import PieChart from '../components/charts/PieChart';
import LineChart from '../components/charts/LineChart';
import BarChart from '../components/charts/BarChart';

export const Insights = () => {
  const { state } = useContext(AppContext);
  const { isDark } = useContext(ThemeContext);
  const { transactions } = state;

  // Calculate category spending
  const categorySpending = useMemo(() => {
    const spending = {};
    transactions.forEach((t) => {
      if (t.type === 'expense') {
        spending[t.category] = (spending[t.category] || 0) + t.amount;
      }
    });
    return spending;
  }, [transactions]);

  // Find highest spending category
  const highestCategory = Object.entries(categorySpending).reduce(
    (max, [category, amount]) => (amount > max.amount ? { category, amount } : max),
    { category: 'N/A', amount: 0 }
  );

  // Calculate monthly data
  const monthlyData = useMemo(() => {
    const monthly = {};
    transactions.forEach((t) => {
      const [year, month] = t.date.split('-').slice(0, 2);
      const monthKey = `${year}-${month}`;
      if (!monthly[monthKey]) {
        monthly[monthKey] = { income: 0, expense: 0 };
      }
      if (t.type === 'income') {
        monthly[monthKey].income += t.amount;
      } else {
        monthly[monthKey].expense += t.amount;
      }
    });
    return Object.entries(monthly).sort();
  }, [transactions]);

  // Calculate total income and expenses
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  // Category insights
  const categoryInsights = useMemo(() => {
    return Object.entries(categorySpending)
      .map(([category, amount]) => ({
        name: category,
        value: amount,
        color: `#${Math.floor(Math.random() * 16777215).toString(16)}`,
      }))
      .sort((a, b) => b.value - a.value);
  }, [categorySpending]);

  // Identify trends
  const getInsights = () => {
    const insights = [];

    // Highest spending category
    if (highestCategory.category !== 'N/A') {
      insights.push({
        type: 'warning',
        icon: '🔴',
        title: 'Highest Spending Category',
        description: `${highestCategory.category} accounts for $${highestCategory.amount.toFixed(2)} (${((highestCategory.amount / totalExpense) * 100).toFixed(1)}% of expenses)`,
      });
    }

    // Savings rate
    const savingsRate = (balance / totalIncome) * 100;
    if (savingsRate > 30) {
      insights.push({
        type: 'success',
        icon: '🟢',
        title: 'Excellent Savings Rate',
        description: `You're saving ${savingsRate.toFixed(1)}% of your income. Keep it up!`,
      });
    } else if (savingsRate > 0) {
      insights.push({
        type: 'info',
        icon: '🔵',
        title: 'Positive Balance',
        description: `You have a positive balance of $${balance.toFixed(2)}`,
      });
    } else {
      insights.push({
        type: 'danger',
        icon: '🔴',
        title: 'Spending Exceeds Income',
        description: `Your expenses exceed income by $${Math.abs(balance).toFixed(2)}`,
      });
    }

    // Budget recommendations
    if (totalExpense > totalIncome * 0.7) {
      insights.push({
        type: 'warning',
        icon: '⚠️',
        title: 'High Expense Ratio',
        description: 'Expenses are consuming more than 70% of income. Consider reviewing spending habits.',
      });
    }

    return insights;
  };

  return (
    <div>
      <h1 className={`text-2xl sm:text-3xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-800'}`}>Financial Insights & Analytics</h1>

      {/* Empty State */}
      {transactions.length === 0 ? (
        <Card className={`p-12 text-center border-2 border-dashed ${isDark ? 'bg-gray-800 border-gray-600 text-gray-400' : 'bg-gray-50 border-gray-300 text-gray-600'}`}>
          <p className="text-xl font-semibold mb-2">📈 No Data Available</p>
          <p className="text-sm">Add transactions to see insights and analytics</p>
        </Card>
      ) : (
      <>

      {/* Key Metrics Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
        <Card className="border-l-4 border-green-500">
          <p className="text-gray-600 text-sm mb-1">Total Income</p>
          <p className="text-2xl font-bold text-green-600">${totalIncome.toFixed(2)}</p>
          <p className="text-xs text-gray-500 mt-1">{transactions.filter(t => t.type === 'income').length} entries</p>
        </Card>
        <Card className="border-l-4 border-red-500">
          <p className="text-gray-600 text-sm mb-1">Total Expenses</p>
          <p className="text-2xl font-bold text-red-600">${totalExpense.toFixed(2)}</p>
          <p className="text-xs text-gray-500 mt-1">{transactions.filter(t => t.type === 'expense').length} entries</p>
        </Card>
        <Card className="border-l-4 border-blue-500">
          <p className="text-gray-600 text-sm mb-1">Net Balance</p>
          <p className={`text-2xl font-bold ${balance >= 0 ? 'text-blue-600' : 'text-orange-600'}`}>
            ${balance.toFixed(2)}
          </p>
          <p className="text-xs text-gray-500 mt-1">{balance >= 0 ? 'Surplus' : 'Deficit'}</p>
        </Card>
        <Card className="border-l-4 border-purple-500">
          <p className="text-gray-600 text-sm mb-1">Savings Rate</p>
          <p className="text-2xl font-bold text-purple-600">
            {totalIncome > 0 ? ((balance / totalIncome) * 100).toFixed(1) : '0'}%
          </p>
          <p className="text-xs text-gray-500 mt-1">of income saved</p>
        </Card>
      </div>

      {/* Smart Insights */}
      <div className="mb-6 space-y-3">
        {getInsights().map((insight, index) => (
          <div
            key={index}
            className={`p-4 rounded-lg border-l-4 ${
              insight.type === 'success'
                ? 'bg-green-50 border-green-500 text-green-800'
                : insight.type === 'danger'
                ? 'bg-red-50 border-red-500 text-red-800'
                : insight.type === 'warning'
                ? 'bg-yellow-50 border-yellow-500 text-yellow-800'
                : 'bg-blue-50 border-blue-500 text-blue-800'
            }`}
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl">{insight.icon}</span>
              <div>
                <p className="font-semibold">{insight.title}</p>
                <p className="text-sm mt-1">{insight.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <PieChart title="Spending Distribution by Category" data={categoryInsights} />
        <LineChart title="Monthly Income vs Expenses" data={monthlyData.map(([month, data]) => ({
          month: month.substring(5),
          income: data.income,
          expense: data.expense,
        }))} />
      </div>

      {/* Category Analysis */}
      <BarChart
        title="Top Spending Categories"
        data={categoryInsights.slice(0, 6).map((item) => ({
          category: item.name,
          amount: item.value,
        }))}
      />

      {/* Detailed Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* Category Breakdown */}
        <Card>
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Spending by Category</h3>
          <div className="space-y-3">
            {Object.entries(categorySpending)
              .sort(([, a], [, b]) => b - a)
              .map(([category, amount]) => (
                <div key={category}>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700">{category}</span>
                    <span className="font-semibold text-gray-800">
                      ${amount.toFixed(2)} ({((amount / totalExpense) * 100).toFixed(1)}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full"
                      style={{ width: `${((amount / totalExpense) * 100)}%` }}
                    ></div>
                  </div>
                </div>
              ))}
          </div>
        </Card>

        {/* Recommendations */}
        <Card className="border-l-4 border-blue-500">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Smart Recommendations</h3>
          <ul className="space-y-3 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-lg">💡</span>
              <span>
                Focus on reducing expenses in <strong>{highestCategory.category}</strong> to maximize savings
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-lg">💡</span>
              <span>
                Set a monthly budget of <strong>${(totalExpense * 0.9).toFixed(2)}</strong> to increase savings
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-lg">💡</span>
              <span>
                Track your {highestCategory.category} spending closely and set category-specific limits
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-lg">💡</span>
              <span>
                Review subscription services and recurring expenses monthly to identify savings opportunities
              </span>
            </li>
          </ul>
        </Card>
      </div>
      </>
      )}
    </div>
  );
};

export default Insights;
