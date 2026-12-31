import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:3210';
export default defineConfig({
  testDir: './e2e',
  workers: 1,
  retries: 0,
  use: {
    baseURL,
    browserName: 'chromium',
    trace: 'retain-on-failure',
    launchOptions: { executablePath: process.env.PW_CHROMIUM_PATH },
  },
  webServer: {
    command: 'npm run start -- --hostname 127.0.0.1 --port 3210',
    url: baseURL,
    reuseExistingServer: false,
    timeout: 90000,
  },
});
