const fs = require('fs');
const path = require('path');

class SortByWorkerReporter {
  async onEnd() {
    const resultsDir = path.join(process.cwd(), 'test-results');
    const filePath = path.join(resultsDir, 'page-load-times.json');

    if (!fs.existsSync(filePath)) {
      console.warn(`File not found: ${filePath}`);
      return;
    }

    try {
      const content = fs.readFileSync(filePath, 'utf-8');
      const data = JSON.parse(content);

      data.sort((a, b) => {
        if (a.workerIndex !== b.workerIndex) {
          return a.workerIndex - b.workerIndex;
        }
        return new Date(a.start) - new Date(b.start);
      });

      // Save sorted data
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');

      // Optional: write a separate report
      const reportFile = path.join(resultsDir, 'sorted-report.json');
      fs.writeFileSync(reportFile, JSON.stringify(data, null, 2), 'utf-8');

      console.log(`✅ Sorted data saved to ${filePath}`);
      console.log(`✅ Custom report saved to ${reportFile}`);

    } catch (error) {
      console.error('Failed to process page-load-times.json:', error);
    }
  }
}

module.exports = SortByWorkerReporter;