import { test, expect } from '@playwright/test';

// E2E tests use the real Rick & Morty API (decision 4 in CHANGELOG.md).
// We check user-visible behavior and the URL, not exact API data.

test.describe('Pagination', () => {
  test('adds page=1 to the URL and goes to the next page and back', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveURL(/\?page=1$/u);
    await expect(page.getByText(/page 1 of/iu)).toBeVisible();

    await page.getByRole('link', { name: 'Next' }).click();
    await expect(page).toHaveURL(/\?page=2$/u);
    await expect(page.getByText(/page 2 of/iu)).toBeVisible();

    await page.goBack();
    await expect(page).toHaveURL(/\?page=1$/u);
    await expect(page.getByText(/page 1 of/iu)).toBeVisible();
  });
});

test.describe('Details', () => {
  test('opens details beside the list and closes them', async ({ page }) => {
    await page.goto('/?page=1');

    await page.getByRole('link', { name: 'Rick Sanchez', exact: true }).click();

    const details = page.getByRole('complementary', {
      name: 'Character details',
    });
    await expect(details.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();
    await expect(page).toHaveURL(/\?page=1&details=1$/u);

    await details.getByRole('link', { name: 'Close' }).click();
    await expect(details).toBeHidden();
    await expect(page).toHaveURL(/\?page=1$/u);
  });

  test('opens details directly from a copied URL', async ({ page }) => {
    await page.goto('/?page=1&details=2');

    const details = page.getByRole('complementary', {
      name: 'Character details',
    });
    await expect(details.getByRole('heading', { name: 'Morty Smith' })).toBeVisible();
  });
});

test.describe('Search', () => {
  test('puts the search in the URL and resets the page to 1', async ({ page }) => {
    await page.goto('/?page=2');

    await page.getByLabel('Search by name').fill('morty');
    await page.getByRole('button', { name: 'Search' }).click();

    await expect(page).toHaveURL(/\?page=1&search=morty$/u);
    await expect(page.getByRole('listitem').first()).toContainText(/morty/iu);
  });

  test('shows a message when nothing is found', async ({ page }) => {
    await page.goto('/?page=1&search=zzzzzzzz');

    await expect(page.getByText('No characters found.')).toBeVisible();
  });
});

test.describe('404', () => {
  test('shows the 404 page for an unknown route and links back', async ({ page }) => {
    await page.goto('/some/unknown/page');

    await expect(page.getByRole('heading', { name: /404/iu })).toBeVisible();

    await page.getByRole('link', { name: 'Back to the catalog' }).click();
    await expect(page.getByRole('heading', { name: 'Character Catalog' })).toBeVisible();
  });
});
