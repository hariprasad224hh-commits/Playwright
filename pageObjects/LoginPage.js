// playwright/pageObjects/LoginPage.js
const PerformanceHelper = require('./performanceHelper');

class LoginPage {
  constructor(page) {
    this.page = page;
    this.perf = new PerformanceHelper(this.page);

    // locators
    this.loginButton = page.locator('//div[contains(text(),"Login")]');
    this.username = page.locator('#username, #userid'); // support both ids
    this.password = page.locator('#password');
    this.submit = page.locator('#submit');
    this.submitUserId = page.locator("(//input[@id='submit'])[1]");
    this.credentials = page.locator('[name="credentials.answer"]');
    this.verifyBtn = page.locator("(//input[@value='Verify'])[1]");
    this.dropdownTrigger = page.locator("(//select[contains(@class, 'cursor-pointer')])[2]");
    this.dropdownTriggerPB = page.locator("(//select[contains(@class, 'cursor-pointer')])[1]");

  }

  async login(config, testInfo) {
  const start = Date.now();

  try {
    // Wait for login button and click
    await this.loginButton.waitFor({ state: 'visible', timeout: 10000 });
    await this.loginButton.click();

    // Fill username (fail if not visible)
    await this.username.waitFor({ state: 'visible', timeout: 10000 });
    await this.username.fill(config['login.username']);

    // Click submitUserId button
    await this.submitUserId.waitFor({ state: 'visible', timeout: 10000 });
    await this.submitUserId.click();

    // Wait for password input and fill it
    await this.password.waitFor({ state: 'visible', timeout: 10000 });
    await this.password.fill(config['login.password']);

    // Submit the form
    await this.submit.waitFor({ state: 'visible', timeout: 10000 });
    await this.submit.click();

    // Wait a little for page update
    await this.page.waitForTimeout(2000);

    // Handle security question if visible
    const securityLink = this.page.locator("//a[@aria-label='Select Security Question.']");
    if (await securityLink.isVisible({ timeout: 20000 }).catch(() => false)) {
      await securityLink.click();
      await this.credentials.waitFor({ state: 'visible', timeout: 10000 });
      await this.credentials.fill(config['login.security']);
      await this.verifyBtn.waitFor({ state: 'visible', timeout: 10000 });
      await this.verifyBtn.click();
    }

    // Capture manual load time
    // await this.perf.captureManualLoadTime(start, testInfo, 'login page');

    console.log('✅ Login completed');
  } catch (error) {
    console.error('❌ Login failed:', error.message);
    throw error;  // re-throw to fail the test immediately
  }
}

 async selectDropDown(optionText) {

 
  // Click to open dropdown
  await this.page.waitForTimeout(2000);
  await this.dropdownTrigger.click();
  
  // Click the desired option by visible text
 await this.dropdownTrigger.selectOption({ label: optionText });
}
 async selectDropDownPB(optionText) {

  // Click to open dropdown
  await this.page.waitForTimeout(2000);
  
  await this.dropdownTriggerPB.click();

  // Click the desired option by visible text
 await this.dropdownTriggerPB.selectOption({ label: optionText });
}
}
 
module.exports = LoginPage;
