import { defineConfig } from '@playwright/test';
import SortByWorkerReporter from './sortByWorkerIndex.js';

export default defineConfig({
  fullyParallel: true,
  timeout: 30 * 1000,
  workers: 1,
  retries: 0,
  repeatEach: 1,

  reporter: [
    ['list'],
    ['html', { outputFolder: 'test-results/playwright-report', open: 'never' }],
    ['allure-playwright'],
    ['./sortByWorkerIndex.js'],
  ],

  globalTeardown: require.resolve('./global-teardown'),

  use: {
    headless: false, // ✅ for Azure DevOps
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'chrome',
      use: {
        browserName: 'chromium',
        channel: 'chrome',
      },
    },
  ],
});
