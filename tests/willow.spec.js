const { test, expect } = require('@playwright/test');
const baseURL = process.env.WILLOW_BASE_URL || 'http://127.0.0.1:3000';

test('desktop interactions work end to end', async ({ page }) => {
  const pageErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));

  await page.goto(`${baseURL}/`);
  await expect(page).toHaveURL(/\/(?:willow\.html)?$/);
  await expect(page).toHaveTitle(/The Ritz Clinic/);

  await page.locator('#loginBtn').click();
  await expect(page.locator('#loginModal')).toHaveClass(/open/);
  await page.locator('#googleLoginBtn').click();
  await expect(page.locator('#dashboardView')).toBeVisible();

  await page.locator('#bookBtn').click();
  await expect(page.locator('#bookingModal')).toHaveClass(/open/);
  await page.locator('#doctorCardsContainer .doc-cta').first().click();
  await expect(page.locator('[data-step="2"]')).toHaveClass(/active/);
  await page.locator('#dateScroller .date-pill').first().click();
  await page.locator('#slotGrid .slot-btn').first().click();
  await expect(page.locator('#toStep3')).toBeEnabled();
  await page.locator('#toStep3').click();
  await page.locator('#slipInput').setInputFiles({
    name: 'slip.png',
    mimeType: 'image/png',
    buffer: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=', 'base64'),
  });
  await expect(page.locator('#toStep4')).toBeEnabled();
  await page.locator('#toStep4').click();
  await expect(page.locator('[data-step="4"]')).toHaveClass(/active/);
  await page.locator('#bookingDone').click();

  await page.locator('#chatBtn').click();
  await page.locator('#chatInput').fill('ทดสอบระบบแชท');
  await page.locator('#chatSend').click();
  await expect(page.locator('.chat-msg.out')).toHaveText('ทดสอบระบบแชท');
  await page.locator('#chatClose').click();

  await page.locator('#logoutBtn').click();
  await expect(page.locator('#siteView')).toBeVisible();
  await page.locator('.js-open-quiz').first().click();
  await page.locator('[data-q="goal"]').first().click();
  await page.waitForTimeout(300);
  await page.locator('[data-q="activity"]').first().click();
  await page.waitForTimeout(300);
  await page.locator('[data-q="duration"]').first().click();
  await page.waitForTimeout(300);
  await expect(page.locator('[data-qstep="4"]')).toHaveClass(/active/);
  await page.locator('#quizClose').click();

  await page.locator('#staffLinkBtn').click();
  await page.locator('#staffSubmitBtn').click();
  await expect(page.locator('#adminView')).toBeVisible();
  await page.locator('#adminSectionTabs [data-section="settings"]').click();
  await expect(page.locator('#doctorSettingsList .doc-setting-row')).toHaveCount(3);
  await page.locator('#addDoctorBtn').click();
  await expect(page.locator('#doctorSettingsList .doc-setting-row')).toHaveCount(4);

  expect(pageErrors).toEqual([]);
});

test('mobile layout and menu work', async ({ page }) => {
  const pageErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${baseURL}/`);

  await expect(page.locator('#burgerBtn')).toBeVisible();
  await page.locator('#burgerBtn').click();
  await expect(page.locator('#mobileMenu')).toHaveClass(/open/);
  await page.locator('#mobileLoginBtn').click();
  await expect(page.locator('#loginModal')).toHaveClass(/open/);

  const hasHorizontalOverflow = await page.evaluate(() =>
    document.documentElement.scrollWidth > window.innerWidth + 1
  );
  expect(hasHorizontalOverflow).toBe(false);
  expect(pageErrors).toEqual([]);
});
