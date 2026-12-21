import { test, expect } from '@playwright/test';
test('trang chủ khung hiện tiêu đề', async ({ page }) => {
  await page.goto('/'); await expect(page.getByRole('heading', { name: /CAT: khung chạy được/ })).toBeVisible();
});
