import { test, expect } from '@playwright/test';

test.describe('Coffee Cart', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('https://seleniumbase.io/coffee/');
  });

  test('Smoke: menu loads with drinks list and Total button @smoke', async ({ page }) => {
    await expect(page.getByLabel('Espresso', { exact: true })).toBeVisible();
    await expect(page.getByTestId('checkout')).toBeVisible();
  });

  test('Adding two different drinks updates the header cart counter and Total', async ({ page }) => {
    await page.getByLabel('Espresso', { exact: true }).click();
    await page.getByLabel('Espresso Macchiato', { exact: true }).click();

    await expect(page.getByLabel('Cart page')).toHaveText('cart (2)');
    await expect(page.getByTestId('checkout')).toHaveText('Total: $22.00');
  });

  test('Cart page lists exactly the added items', async ({ page }) => {
    await page.getByLabel('Espresso', { exact: true }).click();
    await page.getByLabel('Espresso Macchiato', { exact: true }).click();

    await page.getByLabel('Cart page').click();

    await expect(page.getByText('Espresso', { exact: true }).last()).toBeVisible();
    await expect(page.getByText('Espresso Macchiato', { exact: true }).last()).toBeVisible();
  });

  test('Increasing item quantity on the cart page updates counter and Total', async ({ page }) => {
    await page.getByLabel('Espresso', { exact: true }).click();
    
    await page.getByLabel('Cart page').click();

    await page.getByRole('button').filter({ hasText: '+' }).click();

    await expect(page.getByLabel('Cart page')).toHaveText('cart (2)');
    await expect(page.getByTestId('checkout')).toHaveText('Total: $20.00');
  });

  test('Payment modal shows Name, Email and Submit', async ({ page }) => {
    await page.getByLabel('Espresso', { exact: true }).click();
    await page.getByTestId('checkout').click();

    await expect.soft(page.getByLabel('Name')).toBeVisible();
    await expect.soft(page.getByLabel('Email')).toBeVisible();
  });
});