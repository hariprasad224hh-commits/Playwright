const generateExcelReport = require('./generate-excel-report');

module.exports = async () => {
  console.log('📦 Running global teardown...');
  generateExcelReport(); // Automatically generate Excel from JSON
};