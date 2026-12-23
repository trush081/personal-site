import { expect, test } from '@playwright/test';

const pages = [
  { path: '/', heading: 'Technical Delivery Manager' },
  { path: '/about', heading: 'About Me' },
  { path: '/resume', heading: 'Resume' },
  { path: '/projects', heading: 'Projects' },
  { path: '/stats', heading: 'Stats' },
  { path: '/contact', heading: 'Contact' },
  { path: '/login', heading: 'Sign in' },
];

for (const { path, heading } of pages) {
  test(`${path} renders`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));

    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
    expect(errors).toEqual([]);
  });
}

test('unknown pages return 404', async ({ page }) => {
  const res = await page.goto('/definitely-not-a-page');
  expect(res?.status()).toBe(404);
});

test.describe('signed out', () => {
  for (const path of ['/dashboard', '/dashboard/manage/users', '/dashboard/content/about-intro']) {
    test(`${path} redirects to login`, async ({ page }) => {
      await page.goto(path);
      await expect(page).toHaveURL(new RegExp(`/login\\?next=${encodeURIComponent(path)}$`));
    });
  }
});

// Sign-in pages must not be frameable (clickjacking); check a static and a dynamic route.
for (const path of ['/', '/login', '/oauth/consent?authorization_id=abc12345']) {
  test(`${path} sends security headers`, async ({ request }) => {
    const res = await request.get(path, { maxRedirects: 0 });
    const h = res.headers();
    expect(h['content-security-policy']).toContain("frame-ancestors 'none'");
    expect(h['x-frame-options']).toBe('DENY');
    expect(h['x-content-type-options']).toBe('nosniff');
    expect(h['referrer-policy']).toBe('strict-origin-when-cross-origin');
  });
}

test('legacy /admin URLs redirect', async ({ page }) => {
  await page.goto('/admin');
  await expect(page).toHaveURL(/\/login\?next=%2Fdashboard$/);
});

test('the stats age ticks and the contact email is a link', async ({ page }) => {
  await page.goto('/stats');
  await expect(page.getByText(/^\d{2}\.\d{11}$/)).toBeVisible();
  await page.goto('/contact');
  await expect(page.getByRole('main').getByRole('link', { name: 'trush081@gmail.com' })).toHaveAttribute('href', 'mailto:trush081@gmail.com');
});
