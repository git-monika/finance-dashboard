/**
 * PieChart Component
 * Pie chart visualization showing spending distribution
 */
import {
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from 'recharts';

export const PieChart = ({ data, title }) => {
  const defaultData = [
    { name: 'Food', value: 450, color: '#FF6B6B' },
    { name: 'Transport', value: 280, color: '#4ECDC4' },
    { name: 'Entertainment', value: 200, color: '#45B7D1' },
    { name: 'Utilities', value: 350, color: '#FFA07A' },
    { name: 'Healthcare', value: 120, color: '#98D8C8' },
    { name: 'Shopping', value: 600, color: '#F7DC6F' },
  ];

  const chartData = data || defaultData;
  const colors = chartData.map((item) => item.color || '#8884d8');

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-4">{title || 'Spending Distribution'}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <RechartsPieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={(entry) => `${entry.name}: $${entry.value}`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: '#fff',
              border: '1px solid #ccc',
              borderRadius: '6px',
            }}
            formatter={(value) => `$${value}`}
          />
          <Legend />
        </RechartsPieChart>
      </ResponsiveContainer>

      {/* Legend Summary */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4">
        {chartData.map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            <div
              className="w-4 h-4 rounded"
              style={{ backgroundColor: colors[index] }}
            ></div>
            <span className="text-sm text-gray-700">
              {item.name}: <strong>${item.value}</strong>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PieChart;
