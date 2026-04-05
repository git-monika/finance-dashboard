/**
 * TransactionTable Component
 * Displays transactions in table format
 */
export const TransactionTable = ({ transactions = [] }) => {
  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow-md">
      <table className="w-full">
        <thead className="bg-gray-100 border-b">
          <tr>
            <th className="px-6 py-3 text-left font-semibold text-gray-700">Date</th>
            <th className="px-6 py-3 text-left font-semibold text-gray-700">Description</th>
            <th className="px-6 py-3 text-left font-semibold text-gray-700">Category</th>
            <th className="px-6 py-3 text-right font-semibold text-gray-700">Amount</th>
          </tr>
        </thead>
        <tbody>
          {transactions.length === 0 ? (
            <tr>
              <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                No transactions found
              </td>
            </tr>
          ) : (
            transactions.map((transaction) => (
              <tr key={transaction.id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-4">{transaction.date}</td>
                <td className="px-6 py-4">{transaction.description}</td>
                <td className="px-6 py-4">{transaction.category}</td>
                <td className="px-6 py-4 text-right font-semibold">${transaction.amount}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;
