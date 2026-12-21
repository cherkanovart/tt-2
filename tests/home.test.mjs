import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright';
import { post, setupApp } from './fixtures/folio.mjs';

const appUrl = setupApp();

let browser;

before(async () => {
  browser = await chromium.launch();
});

after(async () => {
  await browser?.close();
});

async function openHome(t, reducedMotion = 'reduce') {
  const page = await browser.newPage({
    viewport: { width: 375, height: 740 },
    reducedMotion,
  });
  t.after(() => page.close());
  page.setDefaultTimeout(5000);
  await page.goto(appUrl('/'));

  const cards = page.locator('ol a');
  const more = page.getByRole('button', { name: 'Show More' });
  const top = page.getByRole('button', { name: 'Back to top' });
  assert.equal(await cards.count(), 12);
  assert.equal(await top.count(), 0);

  await more.scrollIntoViewIfNeeded();
  await top.waitFor();
  return { page, cards, more, top };
}

test('post links use only the title and open the full article', async (t) => {
  const { page } = await openHome(t);
  const card = page
    .getByRole('link', { name: post.title, exact: true })
    .first();
  const excerpt = await card.locator('p').textContent();
  assert.ok(excerpt.length <= 100);
  assert.ok(excerpt.endsWith('…'));
  assert.ok(post.body.replace('\n', ' ').startsWith(excerpt.slice(0, -1)));

  await card.click();
  await page.waitForURL(appUrl('/post-1'));
  assert.equal(await page.locator('article p').textContent(), post.body);
});

test('Show More reveals the first new post and Back to top keeps all posts loaded', async (t) => {
  const { page, cards, more, top } = await openHome(t, 'no-preference');
  await more.press('Enter');
  await cards.nth(23).waitFor();
  const firstNew = cards.nth(12);
  assert.equal(await firstNew.evaluate((link) => link.matches(':focus')), true);
  const firstBounds = await firstNew.boundingBox();
  assert.ok(firstBounds.y >= 0 && firstBounds.y + firstBounds.height <= 740);
  await page.keyboard.press('Tab');
  assert.equal(
    await cards.nth(13).evaluate((link) => link.matches(':focus')),
    true,
  );
  const paths = await cards.evaluateAll((links) =>
    links.map((link) => link.getAttribute('href')),
  );
  assert.deepEqual(
    paths,
    Array.from({ length: 24 }, (_, i) => `/post-${i + 1}`),
  );

  const startY = await page.evaluate(() => globalThis.scrollY);
  await top.press('Enter');
  await page.waitForFunction(
    (start) => globalThis.scrollY > 0 && globalThis.scrollY < start,
    startY,
  );
  await page.waitForFunction(() => globalThis.scrollY === 0);
  await top.waitFor({ state: 'hidden' });
  assert.equal(await page.locator('h1:focus').count(), 1);
  assert.equal(page.url(), appUrl('/'));
  assert.equal(await cards.count(), 24);

  await more.click();
  await cards.nth(24).waitFor();
  assert.equal(await cards.last().getAttribute('href'), '/post-25');
  assert.equal(await more.count(), 0);
});

test('reduced motion returns to the top without intermediate positions', async (t) => {
  const { page, top, more } = await openHome(t, 'no-preference');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await top.click();
  assert.equal(await page.evaluate(() => globalThis.scrollY), 0);
  assert.equal(await page.locator('h1:focus').count(), 1);
  assert.equal(page.url(), appUrl('/'));
  await top.waitFor({ state: 'hidden' });
  await more.scrollIntoViewIfNeeded();
  await top.waitFor();
  await top.press('Enter');
  await top.waitFor({ state: 'hidden' });
  assert.equal(await page.locator('h1:focus').count(), 1);
});

test('two activations in one tick request one page and append it once', async (t) => {
  const { page, more, cards } = await openHome(t);
  const requests = [];
  page.on('request', (request) => {
    if (request.url().includes('/api/posts?')) requests.push(request.url());
  });

  await more.evaluate((button) => {
    button.click();
    button.click();
  });
  await cards.nth(23).waitFor();
  await page
    .getByRole('status', { name: 'Loading posts' })
    .waitFor({ state: 'hidden' });
  assert.deepEqual(requests, [appUrl('/api/posts?offset=12')]);
  assert.equal(await cards.count(), 24);
});

test('a failed request keeps keyboard focus for retry and ignores repeated clicks', async (t) => {
  const { page, more, cards } = await openHome(t);
  const ready = Promise.withResolvers();
  let requests = 0;
  await page.route('**/api/posts?offset=12', async (route) => {
    requests++;
    if (requests > 1) return route.continue();
    await ready.promise;
    await route.fulfill({ status: 503 });
  });

  try {
    await more.press('Enter');
    await page.getByRole('status', { name: 'Loading posts' }).waitFor();
    assert.equal(await more.getAttribute('aria-disabled'), 'true');
    await page.keyboard.press('Enter');
  } finally {
    ready.resolve();
  }
  const retry = page.getByRole('button', { name: 'Try again' });
  await retry.waitFor();
  assert.equal(await retry.evaluate((el) => el.matches(':focus')), true);
  assert.equal(await cards.count(), 12);
  assert.equal(requests, 1);
  await page.keyboard.press('Enter');
  await cards.nth(23).waitFor();
  assert.equal(requests, 2);
  assert.equal(
    await cards.nth(12).evaluate((el) => el.matches(':focus')),
    true,
  );
});

async function assertRestoredFeed(page, { count, focusedPost, scrollY }) {
  const focused = page.locator('ol a:focus');
  await focused.waitFor();
  assert.equal(await page.locator('ol a').count(), count);
  assert.equal(await focused.getAttribute('href'), `/post-${focusedPost}`);
  assert.equal(await page.evaluate(() => globalThis.scrollY), scrollY);
}

test('Back keeps posts loaded before going Forward to an article', async (t) => {
  const { page, cards, more } = await openHome(t);
  const comments = page.getByRole('link', { name: 'View comments' });
  await cards.nth(3).click();
  await comments.waitFor();
  await page.goBack();
  await more.click();
  await cards.nth(23).waitFor();
  const scrollY = await page.evaluate(() => globalThis.scrollY);

  await page.goForward();
  await comments.waitFor();
  await page.goBack();
  await assertRestoredFeed(page, { count: 24, focusedPost: 13, scrollY });
});

for (const action of ['browser Back', 'All posts']) {
  test(`${action} restores the loaded posts, focus and scroll position`, async (t) => {
    const { page, cards, more } = await openHome(t);
    await more.click();
    const article = cards.nth(17);
    await article.scrollIntoViewIfNeeded();
    const position = await page.evaluate(() => globalThis.scrollY);
    await article.click();
    await page.waitForURL(appUrl('/post-18'));
    const comments = page.getByRole('link', { name: 'View comments' });
    await comments.waitFor();
    if (action === 'browser Back') {
      await page.goBack();
    } else {
      await page.getByRole('link', { name: 'All posts' }).click();
    }
    await assertRestoredFeed(page, {
      count: 24,
      focusedPost: 18,
      scrollY: position,
    });
    await page.keyboard.press('Tab');
    assert.equal(
      await cards.nth(18).evaluate((link) => link.matches(':focus')),
      true,
    );
    await more.click();
    await cards.nth(24).waitFor();
    assert.equal(await cards.last().getAttribute('href'), '/post-25');
    if (action === 'All posts') {
      const scrollY = await page.evaluate(() => globalThis.scrollY);
      await page.goBack();
      await comments.waitFor();
      await page.goForward();
      await assertRestoredFeed(page, { count: 25, focusedPost: 25, scrollY });
      assert.equal(await more.count(), 0);
    }
    await page.reload();
    await cards.nth(11).waitFor();
    assert.equal(await cards.count(), 12);
  });
}

test('Show More respects a change of position while the request is pending', async (t) => {
  const { page, cards, more, top } = await openHome(t);
  const ready = Promise.withResolvers();
  await page.route('**/api/posts?offset=12', async (route) => {
    await ready.promise;
    await route.continue();
  });
  try {
    await more.click();
    await page.getByRole('status', { name: 'Loading posts' }).waitFor();
    await top.click();
    await page.waitForFunction(() => globalThis.scrollY === 0);
  } finally {
    ready.resolve();
  }
  await cards.nth(23).waitFor();
  assert.equal(await page.evaluate(() => globalThis.scrollY), 0);
  assert.equal(await page.locator('h1:focus').count(), 1);
});
