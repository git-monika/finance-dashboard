/**
 * TransactionFilters Component
 * Filtering options for transactions
 */
import Input from '../common/Input';
import Button from '../common/Button';

export const TransactionFilters = ({ onFilter }) => {
  const handleFilter = (e) => {
    e.preventDefault();
    // Handle filter logic
  };

  return (
    <form onSubmit={handleFilter} className="bg-white p-6 rounded-lg shadow-md mb-6">
      <h3 className="text-lg font-semibold mb-4">Filters</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Input label="Category" type="text" placeholder="Enter category" />
        <Input label="From Date" type="date" />
        <Input label="To Date" type="date" />
      </div>
      <Button variant="primary" className="mt-4">
        Apply Filters
      </Button>
    </form>
  );
};

export default TransactionFilters;
