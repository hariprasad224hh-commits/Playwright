const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');
const ExcelJS = require('exceljs');

class PerformanceHelper {
  constructor(page) {
    this.page = page;
  }

  async captureManualLoadTime(start, testInfo, pageName) {
    const end = Date.now();

    const loadTimingData = {
      test: testInfo.title,
      view: pageName,
      workerIndex: testInfo.workerIndex,
      start: new Date(start).toISOString(),
      end: new Date(end).toISOString(),
      loadTimeMs: end - start,
    };

    const resultsDir = path.join(__dirname, '../../PLAYWRITE/test-results');
    if (!fs.existsSync(resultsDir)) {
      fs.mkdirSync(resultsDir, { recursive: true });
    }

    const jsonFile = path.join(resultsDir, `page-load-times.json`);
    const excelFile = path.join(resultsDir, `load-times.xlsx`);
    const summaryFile = path.join(resultsDir, `summary.xlsx`);

    // --- Write JSON ---
    let content = [];
    if (fs.existsSync(jsonFile)) {
      try {
        const existing = JSON.parse(fs.readFileSync(jsonFile, 'utf-8'));
        content = Array.isArray(existing) ? existing : [existing];
      } catch {
        content = [];
      }
    }
    content.push(loadTimingData);
    fs.writeFileSync(jsonFile, JSON.stringify(content, null, 2));
    console.log(`✅ JSON updated: ${jsonFile}`);

    // --- Create/Update load-times.xlsx ---
    try {
      let data = [];
      if (fs.existsSync(excelFile)) {
        const wb = XLSX.readFile(excelFile);
        const ws = wb.Sheets[wb.SheetNames[0]];
        data = XLSX.utils.sheet_to_json(ws);
      }

      const newRow = {
        "Test Case Description": testInfo.title,
        "Page Name": pageName,
        "Worker Index": testInfo.workerIndex,
        "Start Time": new Date(start).toISOString(),
        "End Time": new Date(end).toISOString(),
        "Load Time (ms)": end - start,
        "Load Time (In Sec)": ((end - start) / 1000).toFixed(2),
      };

      const existingIndex = data.findIndex(
        (r) =>
          (r["Test Case Description"] || "").trim().toLowerCase() ===
          testInfo.title.trim().toLowerCase()
      );

      if (existingIndex !== -1) data[existingIndex] = newRow;
      else data.push(newRow);

      const ws = XLSX.utils.json_to_sheet(data);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "LoadTimes");
      XLSX.writeFile(wb, excelFile);

      console.log(`📊 Excel updated: ${excelFile}`);
    } catch (err) {
      console.error("⚠️ Failed to write load-times.xlsx:", err);
    }

    // --- Create/Update summary.xlsx ---
    try {
      const workbook = new ExcelJS.Workbook();
      let sheet;

      if (fs.existsSync(summaryFile)) {
        await workbook.xlsx.readFile(summaryFile);
        sheet = workbook.getWorksheet('QA_Summary_Details');
      }

      if (!sheet) {
        // If summary file doesn't exist or sheet missing, create new one
        sheet = workbook.addWorksheet('QA_Summary_Details');
        sheet.columns = [
          { header: 'Test Case Description', key: 'test', width: 40 },
          { header: 'Load Time (In Sec)', key: 'loadTime', width: 20 },
          { header: 'Page Name', key: 'view', width: 25 },
          { header: 'Worker Index', key: 'workerIndex', width: 15 },
          { header: 'Start Time', key: 'start', width: 25 },
          { header: 'End Time', key: 'end', width: 25 },
        ];
      }

      const testName = testInfo.title.trim().toLowerCase();
      const loadTimeSec = ((end - start) / 1000).toFixed(2);

      let found = false;
      sheet.eachRow((row, rowNum) => {
        if (rowNum === 1) return;
        const testCell = (row.getCell(1).value || '').toString().trim().toLowerCase();
        if (testCell === testName) {
          row.getCell(2).value = loadTimeSec;
          found = true;
        }
      });

      if (!found) {
        sheet.addRow({
          test: testInfo.title,
          loadTime: loadTimeSec,
          view: pageName,
          workerIndex: testInfo.workerIndex,
          start: new Date(start).toISOString(),
          end: new Date(end).toISOString(),
        });
      }

      // Apply header style if creating new file
      if (sheet.getRow(1).getCell(1).font?.bold !== true) {
        sheet.getRow(1).font = { bold: true };
        sheet.getRow(1).alignment = { horizontal: 'center' };
      }

      await workbook.xlsx.writeFile(summaryFile);
      console.log(`📘 summary.xlsx updated/created in test-results folder`);
    } catch (err) {
      console.error("⚠️ Failed to update summary.xlsx:", err);
    }

    // --- Attach to Playwright report ---
    await testInfo.attach(`Manual Load Timing: ${pageName}`, {
      body: JSON.stringify(loadTimingData, null, 2),
      contentType: 'application/json',
    });
  }
}

module.exports = PerformanceHelper;