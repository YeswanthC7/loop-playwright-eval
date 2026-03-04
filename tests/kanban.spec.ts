import { test } from '@playwright/test';
import cases from '../data/cases.json';
import { BoardPage } from '../src/pages/BoardPage';

type Case = {
  id: string;
  app: string;
  column: string;
  title: string;
  tags: string[];
};

for (const c of cases as Case[]) {
  test(`${c.id} - ${c.app} - ${c.column} - ${c.title}`, async ({ page }) => {
    const board = new BoardPage(page);
    await board.open();
    await board.selectApp(c.app);
    await board.expectCardInColumn(c.column, c.title, c.tags);
  });
}
