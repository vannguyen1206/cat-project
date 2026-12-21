import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: 'tests/e2e',
  use: { baseURL: 'http://127.0.0.1:3100', launchOptions: process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {} },
  webServer: { command: "npm run dev", url: 'http://127.0.0.1:3100/api/health', reuseExistingServer: true, timeout: 120000 },
});
