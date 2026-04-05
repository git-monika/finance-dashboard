/**
 * Data Export Utilities
 * Functions to export transactions and financial data in various formats
 */

/**
 * Export transactions to CSV format
 * @param {Array} transactions - Array of transaction objects
 * @param {string} filename - Optional filename for the export
 */
export const exportToCSV = (transactions, filename = 'transactions.csv') => {
  if (!transactions || transactions.length === 0) {
    alert('No transactions to export');
    return;
  }

  // Define CSV headers
  const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
  
  // Convert transactions to CSV rows
  const rows = transactions.map(tx => [
    new Date(tx.date).toLocaleDateString(),
    `"${tx.description}"`, // Wrap in quotes to handle commas
    tx.category,
    tx.type,
    tx.amount.toFixed(2)
  ]);

  // Combine headers and rows
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.join(','))
  ].join('\n');

  // Create and download file
  downloadFile(csvContent, filename, 'text/csv;charset=utf-8;');
};

/**
 * Export transactions to JSON format
 * @param {Array} transactions - Array of transaction objects
 * @param {string} filename - Optional filename for the export
 */
export const exportToJSON = (transactions, filename = 'transactions.json') => {
  if (!transactions || transactions.length === 0) {
    alert('No transactions to export');
    return;
  }

  // Add metadata to JSON export
  const exportData = {
    exportDate: new Date().toISOString(),
    transactionCount: transactions.length,
    totalAmount: transactions.reduce((sum, tx) => {
      return sum + (tx.type === 'income' ? tx.amount : -tx.amount);
    }, 0),
    transactions: transactions.map(tx => ({
      id: tx.id,
      date: tx.date,
      description: tx.description,
      category: tx.category,
      type: tx.type,
      amount: tx.amount
    }))
  };

  const jsonContent = JSON.stringify(exportData, null, 2);
  downloadFile(jsonContent, filename, 'application/json;charset=utf-8;');
};

/**
 * Export financial summary as JSON
 * @param {Object} summary - Summary object containing totals and metrics
 * @param {string} filename - Optional filename for the export
 */
export const exportSummary = (summary, filename = 'financial-summary.json') => {
  const summaryData = {
    exportDate: new Date().toISOString(),
    summary
  };

  const jsonContent = JSON.stringify(summaryData, null, 2);
  downloadFile(jsonContent, filename, 'application/json;charset=utf-8;');
};

/**
 * Helper function to create and trigger file download
 * @param {string} content - File content
 * @param {string} filename - Filename for the downloaded file
 * @param {string} mimeType - MIME type of the file
 */
const downloadFile = (content, filename, mimeType) => {
  const blob = new Blob([content], { type: mimeType });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  // Clean up the URL
  URL.revokeObjectURL(url);
};

/**
 * Export transactions by category summary
 * @param {Array} transactions - Array of transaction objects
 * @param {string} filename - Optional filename for the export
 */
export const exportCategorySummary = (transactions, filename = 'category-summary.json') => {
  if (!transactions || transactions.length === 0) {
    alert('No transactions to export');
    return;
  }

  const categorySummary = {};
  
  transactions.forEach(tx => {
    if (!categorySummary[tx.category]) {
      categorySummary[tx.category] = {
        category: tx.category,
        income: 0,
        expense: 0,
        count: 0
      };
    }
    
    if (tx.type === 'income') {
      categorySummary[tx.category].income += tx.amount;
    } else {
      categorySummary[tx.category].expense += tx.amount;
    }
    categorySummary[tx.category].count += 1;
  });

  const exportData = {
    exportDate: new Date().toISOString(),
    categorySummary: Object.values(categorySummary)
  };

  const jsonContent = JSON.stringify(exportData, null, 2);
  downloadFile(jsonContent, filename, 'application/json;charset=utf-8;');
};

export const exportToPDF = (data, filename = 'export.pdf') => {
  // This would require a PDF library like jsPDF
  console.log('PDF export requires jsPDF library');
};

export default {
  exportToCSV,
  exportToJSON,
  exportToPDF,
};
