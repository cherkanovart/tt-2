import assert from 'node:assert/strict';
import { after, before, beforeEach, test } from 'node:test';
import { chromium } from 'playwright';
import { fixture, intercept, setupApp } from './fixtures/folio.mjs';

const appUrl = setupApp();
let browser;

before(async () => {
  browser = await chromium.launch();
});

after(async () => {
  await browser?.close();
});

beforeEach(() => {
  fixture.commentCount = 40;
});

async function openComments(t) {
  const page = await browser.newPage({ viewport: { width: 375, height: 740 } });
  t.after(() => page.close());
  page.setDefaultTimeout(5000);
  await page.goto(appUrl('/post-1-comments'));
  await page
    .getByRole('status')
    .filter({ hasText: /comments/ })
    .waitFor();
  await page.evaluate(() => {
    globalThis.entries = [];
    globalThis.document.addEventListener('animationstart', (event) => {
      if (event.animationName === 'commentEnter')
        globalThis.entries.push(event.pseudoElement);
    });
  });
  return page;
}

async function submitComment(page) {
  await page.getByLabel('Name', { exact: true }).fill('Arthur');
  await page.getByLabel('Email', { exact: true }).fill('arthur@example.com');
  await page.getByLabel('Comment', { exact: true }).fill('Good morning!');
  await page.getByRole('button', { name: 'Post comment' }).click();
}

test('a draft typed before hydration can only be submitted once the form is ready', async (t) => {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  const scripts = Promise.withResolvers();
  t.after(async () => {
    scripts.resolve();
    await page.close();
  });
  page.setDefaultTimeout(5000);
  await page.route('**/*.js*', async (route) => {
    await scripts.promise;
    await route.continue();
  });
  const writes = intercept(t, 'POST /posts/1/comments', () => undefined);
  await page.goto(appUrl('/post-1-comments'), { waitUntil: 'commit' });
  const submit = page.getByRole('button', { name: 'Post comment' });
  const email = page.getByLabel('Email', { exact: true });
  await page.getByLabel('Name', { exact: true }).fill('iReader');
  await email.fill('reader@example.com');
  await page.getByLabel('Comment', { exact: true }).fill('iOS feedback');
  assert.equal(await submit.isDisabled(), true);
  await email.press('Enter');
  scripts.resolve();
  await submit.click();
  const reply = page.locator('ol li').first();
  await reply.getByText('iOS feedback', { exact: true }).waitFor();
  assert.equal(await reply.locator('h2').innerText(), 'iReader');
  assert.equal(await reply.locator('p').innerText(), 'iOS feedback');
  assert.equal(writes.callCount(), 1);
});

test('the email field keeps the demo hint alongside its validation error', async (t) => {
  const page = await openComments(t);
  const email = page.getByLabel('Email', { exact: true });
  const hint = page.getByText(/Use a test email.*leave or reload/);
  await hint.waitFor();
  await page.getByRole('button', { name: 'Post comment' }).click();
  const error = page.getByText('Enter a valid email address.');
  await error.waitFor();
  const descriptions = await email.evaluate((field) =>
    field.ariaDescribedByElements.map((element) => element.textContent),
  );
  assert.deepEqual(descriptions, [
    await hint.textContent(),
    await error.textContent(),
  ]);
});

test('a million comments still render only the first 20 on the server', async () => {
  fixture.commentCount = 1_000_000;
  const page = await globalThis.fetch(appUrl('/post-1-comments'));
  const html = await page.text();
  assert.equal(html.match(/<li\b/g)?.length, 20);
  const response = await globalThis.fetch(
    appUrl('/api/posts/1/comments?cursor=999999'),
  );
  const { comments, nextCursor } = await response.json();
  assert.deepEqual(
    comments.map(({ id }) => id),
    [999999, 1000000],
  );
  assert.equal(nextCursor, null);
});

test('a successful POST animates the new top comment once and preserves pagination', async (t) => {
  const page = await openComments(t);
  const reads = intercept(
    t,
    'GET /posts/1',
    () => new globalThis.Response(null, { status: 503 }),
  );
  await submitComment(page);
  await page.waitForFunction(() => globalThis.entries.length > 0);
  assert.equal(reads.callCount(), 0);
  const names = page.locator('ol h2');
  assert.equal(await names.first().innerText(), 'Arthur');
  assert.equal(
    await page
      .locator('ol li')
      .first()
      .evaluate((el) => {
        const { top, bottom } = el.getBoundingClientRect();
        return top >= 0 && bottom <= globalThis.innerHeight;
      }),
    true,
  );
  await page.getByRole('button', { name: 'Show More' }).click();
  await page.getByText('41 comments', { exact: true }).waitFor();
  assert.equal(await names.nth(21).innerText(), 'Reader 21');
  assert.equal(await names.last().innerText(), 'Reader 40');
  assert.equal(
    await page.getByRole('button', { name: 'Show More' }).count(),
    0,
  );
  const entries = await page.evaluate(() => globalThis.entries);
  assert.equal(entries.length, 1);
  assert.match(entries[0], /^::view-transition-new/);
});

for (const [reason, status, result] of [
  ['a server error', 503, {}],
  ['a blank comment', 201, { postId: 1, id: 501, name: 'Arthur', body: '   ' }],
  [
    'a blank author',
    201,
    { postId: 1, id: 501, name: '', body: 'Good morning!' },
  ],
]) {
  test(`POST returning ${reason} keeps the draft`, async (t) => {
    intercept(t, 'POST /posts/1/comments', () =>
      globalThis.Response.json(result, { status }),
    );
    const page = await openComments(t);
    await submitComment(page);
    await page.getByRole('form').getByRole('alert').waitFor();
    assert.equal(await page.locator('textarea').inputValue(), 'Good morning!');
    assert.equal(await page.locator('ol li').count(), 20);
    assert.deepEqual(await page.evaluate(() => globalThis.entries), []);
  });
}

test('leaving the discussion cancels both pending requests', async (t) => {
  const page = await openComments(t);
  const ready = Promise.withResolvers();
  const deadline = { timeout: 3_000 };
  let upstreamSignal;
  intercept(t, 'GET /posts/1/comments', (_, { signal }) => {
    upstreamSignal = signal;
    return ready.promise;
  });
  const nextPage = appUrl('/api/posts/1/comments?cursor=21');

  try {
    await page.getByRole('button', { name: 'Show More' }).click();
    await t.waitFor(
      () => assert.equal(upstreamSignal?.aborted, false),
      deadline,
    );
    const [cancelled] = await Promise.all([
      page.waitForEvent(
        'requestfailed',
        (request) => request.url() === nextPage,
      ),
      t.waitFor(() => assert.equal(upstreamSignal.aborted, true), deadline),
      page.getByRole('link', { name: 'Back to post' }).click(),
      page.getByRole('link', { name: 'View comments' }).waitFor(),
    ]);
    assert.match(cancelled.failure().errorText, /ABORTED/);
    assert.notEqual(upstreamSignal.reason.name, 'TimeoutError');
  } finally {
    ready.resolve();
  }

  await page.goBack();
  await page.getByRole('button', { name: 'Show More' }).waitFor();
  assert.equal(await page.getByRole('main').getByRole('alert').count(), 0);
});

test('a slow POST respects the new focus and scroll position', async (t) => {
  const ready = Promise.withResolvers();
  t.after(() => ready.resolve());
  intercept(t, 'POST /posts/1/comments', () => ready.promise);
  const page = await openComments(t);
  await submitComment(page);
  await page.locator('form[aria-busy="true"]').waitFor();
  const back = page.getByRole('link', { name: 'Back to post' });
  await back.focus();
  await page.evaluate(() => globalThis.scrollTo(0, 0));
  ready.resolve();
  await page.getByText('Good morning!').waitFor();
  assert.equal(await page.evaluate(() => globalThis.scrollY), 0);
  assert.equal(await back.evaluate((link) => link.matches(':focus')), true);
});

test('retrying the initial GET keeps a new comment until a full reload', async (t) => {
  let failed = false;
  intercept(t, 'GET /posts/1/comments', () => {
    if (failed) return;
    failed = true;
    return new globalThis.Response(null, { status: 503 });
  });
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  t.after(() => page.close());
  page.setDefaultTimeout(5000);
  await page.goto(appUrl('/post-1-comments'));
  const retry = page.getByRole('button', { name: 'Try again' });
  await retry.waitFor();
  await submitComment(page);
  await page.getByText('Good morning!').waitFor();
  await retry.click();
  await page.getByText('Reader 1', { exact: true }).waitFor();
  assert.equal(await page.locator('ol li').count(), 21);
  assert.equal(await page.locator('ol h2').first().innerText(), 'Arthur');
  await page.reload();
  await page.getByText('Reader 1', { exact: true }).waitFor();
  assert.equal(await page.locator('ol li').count(), 20);
  assert.equal(await page.getByText('Good morning!').count(), 0);
});

test('the first comment in an empty discussion also animates', async (t) => {
  fixture.commentCount = 0;
  const page = await openComments(t);
  await submitComment(page);
  await page.waitForFunction(() => globalThis.entries.length === 1);
  assert.equal(await page.locator('ol h2').innerText(), 'Arthur');
  assert.equal(await page.getByText('No comments yet.').count(), 0);
});

test('reduced motion skips the entrance animation', async (t) => {
  const page = await openComments(t);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await submitComment(page);
  await page.getByText('Arthur', { exact: true }).waitFor();
  await page.evaluate(() => new Promise(globalThis.requestAnimationFrame));
  assert.deepEqual(await page.evaluate(() => globalThis.entries), []);
});

test('a delayed first page does not scroll back to an already posted comment', async (t) => {
  const ready = Promise.withResolvers();
  intercept(t, 'GET /posts/1/comments', () => ready.promise);
  t.after(() => ready.resolve());
  const page = await browser.newPage({
    viewport: { width: 375, height: 680 },
    reducedMotion: 'reduce',
  });
  t.after(() => page.close());
  page.setDefaultTimeout(6000);
  await page.goto(appUrl('/post-1-comments'), { waitUntil: 'commit' });
  await page.getByRole('status', { name: 'Loading comments' }).waitFor();
  await submitComment(page);
  await page.getByText('Good morning!').waitFor();
  await page.getByLabel('Name', { exact: true }).focus();
  await page.evaluate(() => globalThis.scrollTo(0, 0));
  ready.resolve();
  await page.getByText('Reader 1', { exact: true }).waitFor();
  assert.equal(await page.evaluate(() => globalThis.scrollY), 0);
  assert.equal(await page.getByText('Good morning!').count(), 1);
});
