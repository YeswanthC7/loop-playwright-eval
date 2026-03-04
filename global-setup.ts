import { chromium, type FullConfig } from '@playwright/test';
import cfg from './data/config.json';

export default async function globalSetup(_: FullConfig) {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  await page.goto(cfg.baseUrl, { waitUntil: 'domcontentloaded' });

  await page.locator('input#username').fill(cfg.credentials.username);
  await page.locator('input#password').fill(cfg.credentials.password);
  await page.locator('button[type="submit"]').click();

  await page.getByText('Projects', { exact: true }).waitFor({ state: 'visible' });

  await page.context().storageState({ path: './.auth/state.json' });
  await browser.close();
}
