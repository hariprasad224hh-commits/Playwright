const { test, expect } = require('@playwright/test');
const path = require('path');
const fs = require('fs');
const LoginPage = require('../../pageObjects/LoginPage');
const Functions = require('../../pageObjects/Function');
const captureManualLoadTime = require('../../pageObjects/performanceHelper');

const CONFIG_FILE = path.join(__dirname, '../../resources/config.json');

if (!fs.existsSync(CONFIG_FILE)) {
  throw new Error(`❌ Missing config file at ${CONFIG_FILE}`);
}
const config = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf-8'));

test.describe.configure({ timeout: 1800000, mode: 'parallel', retries: 0 });

test.describe('pepsico', () => {
  test('PFNA_RootCauseAnalysisDashboard_planningItem', async ({ page }, testInfo) => {
    const login = new LoginPage(page);
    const fn = new Functions(page);
    const pageLoad = new captureManualLoadTime(page);

    try {
      await page.goto(config['FAUI.url'], { waitUntil: 'domcontentloaded' });
      await login.login(config, testInfo);
      await login.selectDropDownPB(config['Select_PFNA_DropDown']); 

      await login.selectDropDown(config['dropDown_PFNA']); 

      const start = Date.now();
      await page.waitForTimeout(2000);

      // Make sure the nav icon is visible before clicking
      const navIcon = page.locator("//img[@alt='NavIcon']");
      await expect(navIcon).toBeVisible({ timeout: 20000 });
      await navIcon.click();

     const statForecast = page.locator("//p[contains(text(),'Root cause analysis')]");
      await expect(statForecast).toBeVisible({ timeout: 5000 });
      await statForecast.click();

      // Check buttons are visible before clicking
      const midTermBtn = page.locator("//button[contains(text(),'Short Term')]");
      await expect(midTermBtn).toBeVisible({ timeout: 5000 });
      await midTermBtn.click();


      // await page.waitForTimeout(10000);
      // const applyFiltersBtn = page.locator("//button[contains(text(),'Apply Filters')]");
      // await expect(applyFiltersBtn).toBeVisible({ timeout: 5000 });
      // await applyFiltersBtn.click();

      // const start2 = Date.now();
      // await expect(applyFiltersBtn).toBeVisible({ timeout: 5000 });
      // await pageLoad.captureManualLoadTime(start2, testInfo, "ApplyFilters Page");

      const resetFiltersBtn = page.locator("//button[contains(text(),'Reset Filters')]");
      await expect(resetFiltersBtn).toBeVisible({ timeout: 5000 });
      await resetFiltersBtn.click();


       await page.waitForTimeout(5000);
      
      // const resetFiltersBtn = page.locator("//button[contains(text(),'Reset Filters')]");
      // await expect(resetFiltersBtn).toBeVisible({ timeout: 5000 });
      // await resetFiltersBtn.click();
       await page.getByTestId('reset-button').click();

      // await page.waitForTimeout(5000);

      await fn.selectDropDownDate(page, config['RootCauseAnalysisdate']);

      // const applyFiltersBtn = page.locator("//button[contains(text(),'Apply Filters')]");
      // await expect(applyFiltersBtn).toBeVisible({ timeout: 5000 });
      // await applyFiltersBtn.click();

      // await fn.selectNextPage(page, config['pageNum']);



      await fn.selectRandomFromItemDropdowns(page, config['planningItem']);

      // await fn.selectItemFromDropDown(page, config['planningItem'], config['planningItemValue']);
      // await pageLoad.captureManualLoadTime(start, testInfo, "ApplyFilters Page");

      const applyFiltersBtn = page.locator("//button[contains(text(),'Apply Filters')]");
      await expect(applyFiltersBtn).toBeVisible({ timeout: 5000 });
      const start2 = Date.now();
      await applyFiltersBtn.click();
      await page.waitForTimeout(4000);

      // // Wait for loading spinner to appear (optional but recommended)
      // await page.waitForSelector('.MuiCircularProgress-root', { state: 'visible' });
      // // Wait for loading spinner to disappear
      // await page.waitForSelector('.MuiCircularProgress-root', { state: 'hidden' });
      // await expect(applyFiltersBtn).toBeVisible({ timeout: 5000 });
      await pageLoad.captureManualLoadTime(start2, testInfo, "planningItem - Apply Filters");

      // const start1 = Date.now();
      // await fn.dropDown(page, config['dropdownValue']);

      // // await page.pause();
      // const radioBtn = page.locator("//input[@value='promo']");
      // await radioBtn.scrollIntoViewIfNeeded();
      // await expect(radioBtn).toBeVisible({ timeout: 5000 });
      // await radioBtn.click();

      // await page.waitForLoadState('networkidle');

      // await pageLoad.captureManualLoadTime(start1, testInfo, "Graph");

    } catch (e) {
      console.error('❌ Test failed:', e.message);
      throw e; // important to re-throw so test fails
    }
  });
});

