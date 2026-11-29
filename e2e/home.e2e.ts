import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display PoojaStore branding in header', async ({ page }) => {
    await expect(page.locator('text=PoojaStore').first()).toBeVisible();
  });

  test('should display hero heading', async ({ page }) => {
    await expect(
      page.locator('h1', { hasText: 'Complete Pooja Kits Delivered to Your Doorstep' })
    ).toBeVisible();
  });

  test('should display browse kits call to action', async ({ page }) => {
    await expect(page.locator('text=Browse Kits')).toBeVisible();
  });

  test('should display featured pooja kit cards', async ({ page }) => {
    await expect(
      page.locator('h3', { hasText: 'Daily Puja Kit' }).first()
    ).toBeVisible();
    await expect(
      page.locator('h3', { hasText: 'Satyanarayana Puja Kit' }).first()
    ).toBeVisible();
    await expect(
      page.locator('h3', { hasText: 'Ganesh Chaturthi Kit' }).first()
    ).toBeVisible();
    await expect(
      page.locator('h3', { hasText: 'Diwali Puja Kit' }).first()
    ).toBeVisible();
  });

  test('should display kit prices', async ({ page }) => {
    await expect(page.locator('text=₹599')).toBeVisible();
    await expect(page.locator('text=₹899')).toBeVisible();
    await expect(page.locator('text=₹799')).toBeVisible();
    await expect(page.locator('text=₹999')).toBeVisible();
  });

  test('should display Hyderabad delivery info', async ({ page }) => {
    await expect(page.locator('text=Hyderabad Delivery')).toBeVisible();
    await expect(page.locator('text=2 PM same-day cutoff')).toBeVisible();
  });

  test('should display features section', async ({ page }) => {
    await expect(page.locator('text=Why Choose PoojaStore?')).toBeVisible();
    await expect(page.locator('text=Curated Kits')).toBeVisible();
    await expect(page.locator('text=Hyderabad Delivery')).toBeVisible();
    await expect(page.locator('text=Authentic Items')).toBeVisible();
  });
});

test.describe('Kit Detail Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/kits/daily-puja');
  });

  test('should display Daily Puja Kit details', async ({ page }) => {
    await expect(page.locator('h1', { hasText: 'Daily Puja Kit' })).toBeVisible();
    await expect(page.locator('text=₹599')).toBeVisible();
    await expect(page.locator('text=Items Included')).toBeVisible();
    await expect(page.locator('text=Mukhi Arati')).toBeVisible();
    await expect(page.locator('text=Abhisheka Kalash')).toBeVisible();
  });

  test('should display all kit items with quantities', async ({ page }) => {
    await expect(page.locator('text=Rice (Kaimkui)')).toBeVisible();
    await expect(page.locator('text=1 kg')).toBeVisible();
    await expect(page.locator('text=Ghee')).toBeVisible();
    await expect(page.locator('text=250 g')).toBeVisible();
  });

  test('should display other kit pages', async ({ page }) => {
    await page.goto('/kits/satyanarayana-puja');
    await expect(
      page.locator('h1', { hasText: 'Satyanarayana Puja Kit' })
    ).toBeVisible();
    await expect(page.locator('text=₹899')).toBeVisible();

    await page.goto('/kits/ganesh-chaturthi');
    await expect(page.locator('h1', { hasText: 'Ganesh Chaturthi Kit' })).toBeVisible();
    await expect(page.locator('text=₹799')).toBeVisible();

    await page.goto('/kits/diwali-puja');
    await expect(page.locator('h1', { hasText: 'Diwali Puja Kit' })).toBeVisible();
    await expect(page.locator('text=₹999')).toBeVisible();
  });
});
