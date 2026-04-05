/**
 * BarChart Component
 * Bar chart visualization showing spending by category
 */
import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

export const BarChart = ({ data, title }) => {
  const defaultData = [
    { category: 'Food', amount: 450 },
    { category: 'Transport', amount: 280 },
    { category: 'Entertainment', amount: 200 },
    { category: 'Utilities', amount: 350 },
    { category: 'Healthcare', amount: 120 },
    { category: 'Shopping', amount: 600 },
  ];

  const chartData = data || defaultData;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-4">{title || 'Spending by Category'}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <RechartsBarChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
          <XAxis dataKey="category" stroke="#999" />
          <YAxis stroke="#999" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#fff',
              border: '1px solid #ccc',
              borderRadius: '6px',
            }}
          />
          <Legend />
          <Bar
            dataKey="amount"
            fill="#3b82f6"
            radius={[8, 8, 0, 0]}
            name="Amount ($)"
          />
        </RechartsBarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BarChart;
