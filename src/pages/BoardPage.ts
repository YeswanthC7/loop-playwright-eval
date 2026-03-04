import { expect, type Locator, type Page } from '@playwright/test';

export class BoardPage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(this.page.getByText('Projects', { exact: true })).toBeVisible();
  }

  async selectApp(appName: string) {
    const btn = this.page
      .locator('nav button')
      .filter({ has: this.page.locator('h2', { hasText: appName }) })
      .first();

    await btn.click();
    await expect(this.page.locator('header h1')).toContainText(appName);
  }

  async expectCardInColumn(columnName: string, title: string, tags: string[]) {
    const column = this.page
      .locator('main div.w-80')
      .filter({ has: this.page.locator('h2', { hasText: columnName }) })
      .first();

    await expect(column).toBeVisible();

    const card = column.locator(`div:has(> h3:has-text("${title}"))`).first();
    await expect(card.locator('h3')).toHaveText(title);

    for (const tag of tags) {
      await expect(card.getByText(tag, { exact: true })).toBeVisible();
    }
  }
}
