import { test, expect } from '@playwright/test';

test('TC-01 Search product by keyword', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com/');

  await page.locator('[data-test="search-query"]').click();
  await page.locator('[data-test="search-query"]').fill('Hammer');
  await page.locator('[data-test="search-submit"]').click();

  await expect(page.locator('[data-test="search-term"]')).toContainText('Hammer');

  await expect(page.locator('[data-test="product-01M0EEBKJECY9MA2JH1X0DT60Q"] [data-test="product-name"]')).toContainText('Hammer');
  await expect(page.locator('[data-test="product-01M0EEBKJGY1ZPDQ9ABTW1F9W9"] [data-test="product-name"]')).toContainText('Hammer');
  await expect(page.locator('[data-test="product-01M0EEBKJKEE8ESBHKBEYRSHA4"] [data-test="product-name"]')).toContainText('Hammer');
  await expect(page.locator('[data-test="product-01M0EEBKJP0E19073JHST8PT5Z"] [data-test="product-name"]')).toContainText('Hammer');
  await expect(page.locator('[data-test="product-01M0EEBKJV279GGJ0PSQ9J7PRK"] [data-test="product-name"]')).toContainText('Hammer');
  await expect(page.locator('[data-test="product-01M0EEBKK5FQ0C5HJSSZAV0D42"] [data-test="product-name"]')).toContainText('Hammer');

  await expect(page.getByTestId('search-result-count')).toContainText('6');

  // Capture screenshot
  await page.screenshot({
    path: 'screenshots/TC-01-search-hammer.png',
    fullPage: true
  });
});


test('TC-02 Add product to cart and verify subtotal', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com/');
  await page.locator('[data-test="product-01M0EEBKJ13AXKRVS2YRS1RNEB"]').click();
  await page.locator('[data-test="increase-quantity"]').click();
  await page.locator('[data-test="add-to-cart"]').click();
  await expect(page.locator('[data-test="cart-quantity"]')).toContainText('2');
  await page.locator('[data-test="nav-cart"]').click();
  await expect(page.locator('[data-test="product-title"]')).toContainText('Pliers');
  await expect(page.locator('[data-test="product-quantity"]')).toHaveValue('2');
  await expect(page.locator('[data-test="product-price"]')).toContainText('$12.01');
  await expect(page.locator('[data-test="line-price"]')).toContainText('$24.02');

  await page.locator('[data-test="proceed-1"]').click();
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();
  await page.screenshot({
    path: 'screenshots/TC-02-cart.png',
    fullPage: true
  });
});


test('TC-03 Register with invalid password', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com/auth/register');
  await page.locator('[data-test="first-name"]').click();
  await page.locator('[data-test="first-name"]').fill('Donut');
  await page.locator('[data-test="last-name"]').click();
  await page.locator('[data-test="last-name"]').fill('Tester');
  await page.locator('[data-test="dob"]').click();
  await page.locator('[data-test="dob"]').fill('2000-01-15');
  await page.locator('[data-test="country"]').selectOption('TH');
  await page.locator('[data-test="postal_code"]').click();
  await page.locator('[data-test="postal_code"]').fill('52000');
  await page.locator('[data-test="house_number"]').click();
  await page.locator('[data-test="house_number"]').fill('123');
  await page.locator('[data-test="phone"]').click();
  await page.locator('[data-test="phone"]').fill('0956877777');
  await page.locator('[data-test="email"]').click();
  await page.locator('[data-test="email"]').fill('donuttest2008@example.com');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('123');
  await page.locator('[data-test="register-submit"]').click();
  await expect(page.locator('[data-test="password-error"]')).toContainText('Password must be minimal 6 characters long.');
  await expect(page.getByRole('heading', { name: 'Customer registration' })).toBeVisible();

  await page.screenshot({
    path: 'screenshots/TC-03-invalid-password.png',
    fullPage: true
  });

});