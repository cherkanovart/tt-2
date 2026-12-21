import assert from 'node:assert/strict';
import { test } from 'node:test';
import { intercept, post, setupApp } from './fixtures/folio.mjs';

const appUrl = setupApp();

for (const [path, status] of [
  ['/', 200],
  ['/post-1', 200],
  ['/post-1-comments', 200],
  ['/post-999-comments', 404],
  ['/post-999', 404],
  ['/api/posts?offset=-1', 400],
  ['/api/posts?offset=1.5', 400],
  ['/api/posts/1/comments?cursor=0', 400],
  ['/post-abc', 404],
  ['/post-0-comments', 404],
  ['/post-1-comments123', 404],
  ['/post-01', 404],
  ['/posts/abc', 404],
  ['/posts/0/comments', 404],
  ['/posts/01', 404],
]) {
  test(`GET ${path} returns ${status}`, async () => {
    const response = await globalThis.fetch(appUrl(path), {
      redirect: 'manual',
      signal: globalThis.AbortSignal.timeout(5000),
    });
    await response.text();
    assert.equal(response.status, status);
  });
}

test('invalid offsets never reach the source and the last page is cached', async (t) => {
  const lastPage = [97, 98, 99, 100].map((id) => ({ ...post, id }));
  const requests = intercept(t, 'GET /posts', () =>
    globalThis.Response.json(lastPage),
  );
  for (const offset of [-12, 1, 95, 108, 120]) {
    const response = await globalThis.fetch(
      appUrl(`/api/posts?offset=${offset}`),
    );
    assert.equal(response.status, 400, `offset=${offset}`);
  }
  assert.equal(requests.callCount(), 0);

  const url = appUrl('/api/posts?offset=96');
  const response = await globalThis.fetch(url);
  const page = await response.json();
  assert.deepEqual(
    page.posts.map(({ id }) => id),
    [97, 98, 99, 100],
  );
  assert.equal(page.hasMore, false);
  const cached = await globalThis.fetch(url);
  assert.deepEqual(await cached.json(), page);
  assert.equal(requests.callCount(), 1);
});

test('the feed API returns only short previews and keeps whole words when possible', async (t) => {
  const opening = 'A quiet morning. '.repeat(5).trim();
  intercept(t, 'GET /posts', () =>
    globalThis.Response.json([
      { id: 25, title: 'Short', body: 'At dawn.' },
      {
        id: 26,
        title: 'Long',
        body: `${opening}\nAn-unusually-long-word follows.`,
      },
      { id: 27, title: 'Unbroken', body: 'a'.repeat(101) },
    ]),
  );
  const response = await globalThis.fetch(appUrl('/api/posts?offset=24'));
  const { posts } = await response.json();
  assert.deepEqual(posts, [
    { id: 25, title: 'Short', excerpt: 'At dawn.' },
    { id: 26, title: 'Long', excerpt: `${opening}…` },
    { id: 27, title: 'Unbroken', excerpt: `${'a'.repeat(99)}…` },
  ]);
});

test('a malformed 200 is retried and only the valid posts page is cached', async (t) => {
  const url = appUrl('/api/posts?offset=12');
  const page = Array.from({ length: 12 }, (_, i) => ({
    id: i + 13,
    title: 'Example',
    body: 'Text',
  }));
  const requests = intercept(t, 'GET /posts', () =>
    globalThis.Response.json(requests.callCount() === 0 ? {} : page),
  );
  const failed = await globalThis.fetch(url);
  assert.equal(failed.status, 502);
  const retry = await globalThis.fetch(url);
  assert.equal(retry.status, 200);
  const data = await retry.json();
  assert.equal(data.posts.length, 12);
  assert.equal(data.hasMore, false);
  const cached = await globalThis.fetch(url);
  assert.deepEqual(await cached.json(), data);
  assert.equal(requests.callCount(), 2);
});

test('a single post recovers from invalid data and shares its cache with comments', async (t) => {
  const logError = globalThis.console.error;
  const errors = t.mock.method(globalThis.console, 'error', (...args) => {
    if (!args.some((entry) => entry?.name === 'ZodError')) logError(...args);
  });
  const requests = intercept(t, 'GET /posts/2', () => {
    if (requests.callCount() === 0) return globalThis.Response.json({});
  });
  const failed = await globalThis.fetch(appUrl('/post-2'));
  await failed.text();
  errors.mock.restore();
  assert.equal(failed.status, 500);
  for (const path of ['/post-2', '/post-2-comments']) {
    const response = await globalThis.fetch(appUrl(path));
    assert.equal(response.status, 200);
    assert.match(await response.text(), /A walk by the sea/);
  }
  assert.equal(requests.callCount(), 2);
});
