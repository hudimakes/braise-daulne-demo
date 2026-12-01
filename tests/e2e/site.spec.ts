import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { dishes as menuDishes } from '../../src/data/menu';

const pairs = [
  { fr: '/', en: '/en/' },
  { fr: '/menu/', en: '/en/menu/' },
  { fr: '/visite/', en: '/en/visit/' },
] as const;
const productionOrigin = process.env.SITE_URL ?? 'https://braise-daulne.invalid';
const absolute = (route: string) => new URL(route, productionOrigin).href;

for (const pair of pairs) {
  for (const locale of ['fr', 'en'] as const) {
    const route = pair[locale];
    const alternate = locale === 'fr' ? 'en' : 'fr';
    const switchLabel = locale === 'fr' ? 'English' : 'Français';
    test(`${route} publishes complete localized metadata and a paired language switch`, async ({ page }) => {
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', `${locale}-CA`);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page).toHaveTitle(/Braise d’Aulne/);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /\S/);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', await page.title());
      await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', /\S/);
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', absolute(route));
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', absolute(route));
      for (const language of ['fr', 'en'] as const) {
        await expect(page.locator(`link[rel="alternate"][hreflang="${language}-CA"]`))
          .toHaveAttribute('href', absolute(pair[language]));
      }
      const languageSwitch = page.locator('header').getByRole('link', { name: switchLabel, exact: true });
      await expect(languageSwitch).toHaveAttribute('href', pair[alternate]);
      const pairedUrl = new URL(pair[alternate], page.url()).href;
      await languageSwitch.click();
      await expect(page).toHaveURL(pairedUrl);
      await expect(page.locator('html')).toHaveAttribute('lang', `${alternate}-CA`);
    });
  }
}

test('each localized page has a distinct title and description', async ({ page }) => {
  const titles = new Set<string>();
  const descriptions = new Set<string | null>();
  for (const route of pairs.flatMap(({ fr, en }) => [fr, en])) {
    await page.goto(route);
    titles.add(await page.title());
    descriptions.add(await page.locator('meta[name="description"]').getAttribute('content'));
  }
  expect(titles.size).toBe(6);
  expect(descriptions.size).toBe(6);
});

test('static routing normalizes a directory URL and serves HTTP 404 in either locale', async ({ page, request }) => {
  for (const [original, canonical] of [['/menu', '/menu/'], ['/en/visit', '/en/visit/']]) {
    const redirect = await request.get(original, { maxRedirects: 0 });
    expect(redirect.status()).toBeGreaterThanOrEqual(300);
    expect(redirect.status()).toBeLessThan(400);
    expect(new URL(redirect.headers().location, redirect.url()).pathname).toBe(canonical);
  }
  for (const path of ['/page-introuvable/', '/en/page-not-found/']) {
    expect((await page.goto(path))?.status()).toBe(404);
    await expect(page.locator('main a[href="/"]')).toBeVisible();
    await expect(page.locator('main a[href="/en/"]')).toBeVisible();
    await expect(page.locator('main [lang="en-CA"]').first()).toBeVisible();
    await expect(page.locator('link[rel="canonical"], link[hreflang]')).toHaveCount(0);
  }
});

for (const locale of ['fr', 'en'] as const) {
  const label = locale === 'fr' ? 'Réserver' : 'Reserve';
  const homepage = locale === 'fr' ? '/' : '/en/';
  const visit = locale === 'fr' ? '/visite/' : '/en/visit/';
  const menu = locale === 'fr' ? '/menu/' : '/en/menu/';

  test(`${locale} reservation stays visible on mobile and works from keyboard`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 640 });
    await page.goto(homepage);
    const reservation = page.locator('header').getByRole('link', { name: label, exact: true });
    await expect(reservation).toBeInViewport();
    const bounds = await reservation.boundingBox();
    expect(bounds?.width).toBeGreaterThanOrEqual(44);
    expect(bounds?.height).toBeGreaterThanOrEqual(44);
    await expect(reservation).toHaveAttribute('href', `${visit}#reservation`);
    await reservation.focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(new RegExp(`${visit}#reservation$`));
    const handoff = page.locator('#reservation');
    await expect(handoff).toContainText(/d[eé]mo/i);
    await expect(handoff).toBeFocused();
    await expect(page.locator(`main a[href="${menu}"]`)).toBeVisible();
    await expect(page.locator('main form, main a[href^="https:"]')).toHaveCount(0);
  });
}

test('both HTML menus publish the same dish IDs and CAD amounts', async ({ page }) => {
  const lists = [];
  for (const route of ['/menu/', '/en/menu/']) {
    await page.goto(route);
    const dishes = page.locator('[data-dish-id][data-price-cents]');
    await expect(dishes).toHaveCount(menuDishes.length);
    const locale = route.startsWith('/en/') ? 'en' : 'fr';
    const cad = new Intl.NumberFormat(`${locale}-CA`, {
      style: 'currency', currency: 'CAD', minimumFractionDigits: 0,
    });
    for (const dish of menuDishes) {
      const row = dishes.locator(`xpath=self::*[@data-dish-id='${dish.id}']`);
      await expect(row).toContainText(dish.name[locale]);
      await expect(row).toContainText(cad.format(dish.priceCents / 100));
    }
    await expect(page.getByRole('heading', { name: /vins nature|natural wines/i }).last()).toBeVisible();
    await expect(page.locator('main a[href$=".pdf"]')).toHaveCount(0);
    lists.push(await dishes.evaluateAll((rows) => rows.map((row) => [
      row.getAttribute('data-dish-id'), row.getAttribute('data-price-cents'),
    ])));
  }
  expect(lists[0]).toEqual(lists[1]);
  expect(new Set(lists[0].map(([id]) => id)).size).toBe(menuDishes.length);
  for (const [, cents] of lists[0]) expect(cents).toMatch(/^\d+$/);
});

test('localized routes reflow at 320 CSS pixels', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  for (const route of [...pairs.flatMap(({ fr, en }) => [fr, en]), '/missing/']) {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    expect(await page.evaluate(() => document.documentElement.scrollWidth), route).toBeLessThanOrEqual(320);
  }
});

test('standalone navigation links have 44px targets in both mastheads', async ({ page }) => {
  for (const width of [360, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/menu/');
    await expect(page.locator('.site-header nav:visible')).toHaveCount(1);
    const links = page.locator('.site-header nav:visible a, .site-footer nav a, .menu-index a');
    expect(await links.count()).toBeGreaterThanOrEqual(10);
    for (const link of await links.all()) {
      const bounds = await link.boundingBox();
      expect(bounds?.width, await link.textContent() ?? undefined).toBeGreaterThanOrEqual(44);
      expect(bounds?.height, await link.textContent() ?? undefined).toBeGreaterThanOrEqual(44);
    }
  }
});

test('the homepage and menu retain landscape editorial photo crops', async ({ page }) => {
  for (const width of [360, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const [route, selector] of [
      ['/', '.story-photo'], ['/menu/', '.menu-hero-photo, .wine-panel-photo'],
    ]) {
      await page.goto(route);
      const images = await page.locator(selector).all();
      expect(images).toHaveLength(2);
      for (const image of images) {
        const bounds = await image.boundingBox();
        expect(bounds && bounds.width / bounds.height).toBeGreaterThan(1.35);
      }
    }
  }
});

for (const route of ['/', '/en/', '/menu/', '/en/visit/', '/missing/']) {
  test(`${route} has no axe WCAG A/AA violations`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(route);
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(result.violations).toEqual([]);
  });
}
