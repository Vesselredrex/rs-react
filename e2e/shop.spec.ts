import { test, expect } from '@playwright/test';

test.describe('cart', () => {
  test('adds a product and changes its quantity', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Add Desk Plant to cart' }).click();
    await expect(page.getByText('1 in cart')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Open cart: 1 items' })).toBeVisible();

    await page.getByRole('button', { name: 'Increase quantity of Desk Plant' }).click();
    await page.getByRole('button', { name: 'Increase quantity of Desk Plant' }).click();
    await expect(page.getByText('3 in cart')).toBeVisible();

    await page.getByRole('button', { name: 'Decrease quantity of Desk Plant' }).click();
    await expect(page.getByText('2 in cart')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Open cart: 2 items' })).toBeVisible();
  });

  test('shows the total in the flyout and removes a line', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Add Ceramic Coffee Mug to cart' }).click();
    await page.getByRole('button', { name: 'Increase quantity of Ceramic Coffee Mug' }).click();
    await page.getByRole('button', { name: 'Add Desk Plant to cart' }).click();

    await page.getByRole('button', { name: 'Open cart: 3 items' }).click();
    const flyout = page.getByRole('complementary', { name: /your cart/iu });
    await expect(flyout.getByText('$48.00')).toBeVisible();

    await flyout.getByRole('button', { name: 'Remove Desk Plant from cart' }).click();
    await expect(flyout.getByText('$29.00').first()).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(flyout).toBeHidden();
  });
});

test('keeps the cart across navigation and after a reload', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Add Backpack to cart' }).click();

  await page.getByRole('link', { name: 'Cart', exact: true }).click();
  await expect(page).toHaveURL(/\/cart$/u);
  await expect(page.getByRole('heading', { name: 'Cart (1)' })).toBeVisible();

  await page.reload();
  await expect(page.getByRole('heading', { name: 'Cart (1)' })).toBeVisible();

  await page.getByRole('link', { name: 'Products' }).click();
  await expect(page.getByText('1 in cart')).toBeVisible();
});

test('switches the theme and keeps it after a reload', async ({ page }) => {
  await page.goto('/');
  const html = page.locator('html');
  await expect(html).toHaveAttribute('data-theme', 'light');

  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await expect(html).toHaveAttribute('data-theme', 'dark');

  await page.reload();
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByRole('button', { name: 'Switch to light theme' })).toBeVisible();
});
