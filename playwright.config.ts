import { defineConfig, devices } from '@playwright/test';
import { reportConfig } from './config/report.config';
/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });
dotenv.config();

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',

  reporter: [['list', { printSteps: true }],  ['ortoni-report', reportConfig]],
  fullyParallel: true,
  workers: 15,
  use: {
    baseURL: process.env.APP_URL,
    video: 'on',
    screenshot: "only-on-failure",
    viewport: { width: 1200, height: 720},
    trace: 'on-first-retry',
    navigationTimeout: 30000,
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
    },
    {
      name: 'chromium',
      testMatch: /.*\.spec\.ts/,
      testIgnore: '**/teardown/**',
      dependencies: ['setup'],
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'config/student.auth.json',
      },
    },
    {
      name: 'teardown',
      testMatch: '**/teardown/**/*.spec.ts',
      dependencies: ['chromium'],
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'config/student.auth.json',
      },
    },
  ],
});
