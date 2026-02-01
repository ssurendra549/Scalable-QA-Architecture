// Playwright config for API tests
// Keep tests isolated and fast

const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30 * 1000,
  retries: 0,
  reporter: [['list'], ['html', { open: 'never' }], ['allure-playwright']],
});
