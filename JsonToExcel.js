
// const fs = require('fs');
// const path = require('path');
// const XLSX = require('xlsx');

// function generateExcelReport() {
//   const inputPath = path.join(__dirname, 'test-results', 'page-load-times.json');
//   const outputPath = path.join(__dirname, 'test-results', 'load-times.xlsx');

//   if (!fs.existsSync(inputPath)) {
//     console.error('❌ JSON report not found:', inputPath);
//     return;
//   }

//   const jsonData = JSON.parse(fs.readFileSync(inputPath, 'utf8'));

//   if (!Array.isArray(jsonData)) {
//     console.error('❌ JSON data should be an array');
//     return;
//   }

//   // Status logic thresholds (customize as needed)
//   const getStatus = (loadTimeSec) => {
//     if (loadTimeSec > 10) return 'FAILED';
//     if (loadTimeSec >= 5 && loadTimeSec <= 10) return 'PROMOTED';
//     return 'PASSED';
//   };

//   // Map the fields for Excel output
//   const formattedData = jsonData.map((item, index) => {
//     const loadTimeSec = item.loadTimeMs ? Math.round(item.loadTimeMs / 1000) : 0;

//     return {
//       'S.No': index + 1,
//       'Test Case Description': item.test || '',
//       'View Name': item.view || '',
//       'Worker Index': item.workerIndex ?? '',
//       'Start Time': item.start || '',
//       'End Time': item.end || '',
//       'Load Time (In Sec)': loadTimeSec,
//     //   'Status': getStatus(loadTimeSec),
//     };
//   });

//   // Create Excel workbook
//   const worksheet = XLSX.utils.json_to_sheet(formattedData);
//   const workbook = XLSX.utils.book_new();
//   XLSX.utils.book_append_sheet(workbook, worksheet, 'LoadTimes');

//   // Write to Excel file
//   XLSX.writeFile(workbook, outputPath);

//   console.log('✅ Excel report generated at:', outputPath);
// }

// module.exports = generateExcelReport;

// const fs = require('fs');
// const path = require('path');
// const XLSX = require('xlsx');

// function generateExcelReport() {
//   const inputPath = path.join(__dirname, 'test-results', 'page-load-times.json');
//   const outputPath = path.join(__dirname, 'test-results', 'load-times.xlsx');

//   if (!fs.existsSync(inputPath)) {
//     console.error('❌ JSON report not found:', inputPath);
//     return;
//   }

//   let jsonData = [];

//   try {
//     const rawData = fs.readFileSync(inputPath, 'utf8');
//     jsonData = JSON.parse(rawData);

//     if (!Array.isArray(jsonData)) {
//       console.warn('⚠️ JSON data is not an array, proceeding with empty data');
//       jsonData = [];
//     }
//   } catch (err) {
//     console.warn('⚠️ Failed to read/parse JSON data, proceeding with empty data', err.message);
//     jsonData = [];
//   }

//   // Status logic thresholds (customize if needed)
//   const getStatus = (loadTimeSec) => {
//     if (loadTimeSec > 10) return 'FAILED';
//     if (loadTimeSec >= 5 && loadTimeSec <= 10) return 'PROMOTED';
//     return 'PASSED';
//   };

//   // Load time category description
//   const getLoadTimeCategory = (loadTimeSec) => {
//     if (loadTimeSec > 10) return '> 10 seconds';
//     if (loadTimeSec >= 5 && loadTimeSec <= 10) return '> 5 and < 10 seconds';
//     return '< 5 seconds';
//   };

//   // Map fields, even if jsonData is empty, this will produce an empty Excel with headers
//   let formattedData = jsonData.map((item, index) => {
//     const loadTimeSec = item.loadTimeMs ? Math.round(item.loadTimeMs / 1000) : 0;

//     return {
//       'S.No': index + 1,
//       'Test Case Description': item.test || '',
//       'View Name': item.view || '',
//       'Worker Index': item.workerIndex ?? '',
//       'Start Time': item.start || '',
//       'End Time': item.end || '',
//       'Load Time (In Sec)': loadTimeSec,
//       'Status': getStatus(loadTimeSec),
//       'Load Time Category': getLoadTimeCategory(loadTimeSec),
//     };
//   });

//   // Sort by Worker Index
//   formattedData.sort((a, b) => a['Worker Index'] - b['Worker Index']);

//   // Reassign S.No after sorting
//   formattedData = formattedData.map((item, index) => ({
//     ...item,
//     'S.No': index + 1,
//   }));

//   // Create Excel workbook and worksheet
//   const worksheet = XLSX.utils.json_to_sheet(formattedData);
//   const workbook = XLSX.utils.book_new();
//   XLSX.utils.book_append_sheet(workbook, worksheet, 'LoadTimes');

//   // Write to Excel file
//   XLSX.writeFile(workbook, outputPath);

//   console.log('✅ Excel report generated at:', outputPath);
// }

// module.exports = generateExcelReport;


const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');

function generateExcelReport() {
  const inputPath = path.join(__dirname, 'test-results', 'page-load-times.json');
  const outputPath = path.join(__dirname, 'test-results', 'load-times.xlsx');

  if (!fs.existsSync(inputPath)) {
    console.error('❌ JSON report not found:', inputPath);
    return;
  }

  let jsonData = [];

  try {
    const rawData = fs.readFileSync(inputPath, 'utf8');
    jsonData = JSON.parse(rawData);

    if (!Array.isArray(jsonData)) {
      console.warn('⚠️ JSON data is not an array, proceeding with empty data');
      jsonData = [];
    }
  } catch (err) {
    console.warn('⚠️ Failed to read/parse JSON data, proceeding with empty data', err.message);
    jsonData = [];
  }

  // ✅ Updated Status logic (5 seconds or less is PASSED)
  const getStatus = (loadTimeSec) => {
    if (loadTimeSec > 10) return 'FAILED';
    if (loadTimeSec > 5 && loadTimeSec <= 10) return 'PROMOTED';
    return 'PASSED';
  };

  // Map fields (excluding Load Time Category)
  let formattedData = jsonData.map((item, index) => {
    const loadTimeSec = item.loadTimeMs ? Math.round(item.loadTimeMs / 1000) : 0;

    return {
      'S.No': index + 1,
      'Test Case Description': item.test || '',
      'View Name': item.view || '',
      'Worker Index': item.workerIndex ?? '',
      'Start Time': item.start || '',
      'End Time': item.end || '',
      'Load Time (In Sec)': loadTimeSec,
      'Status': getStatus(loadTimeSec),
    };
  });

  // Sort by Worker Index
  formattedData.sort((a, b) => a['Worker Index'] - b['Worker Index']);

  // Reassign S.No after sorting
  formattedData = formattedData.map((item, index) => ({
    ...item,
    'S.No': index + 1,
  }));

  // Create Excel workbook and worksheet
  const worksheet = XLSX.utils.json_to_sheet(formattedData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'LoadTimes');

  // Write to Excel file
  XLSX.writeFile(workbook, outputPath);

  console.log('✅ Excel report generated at:', outputPath);
}

module.exports = generateExcelReport;

