import { defineConfig } from '@playwright/test';
import cfg from './data/config.json';

export default defineConfig({
  testDir: './tests',
  globalSetup: require.resolve('./global-setup'),
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    baseURL: cfg.baseUrl,
    storageState: './.auth/state.json',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  }
});
