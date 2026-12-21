import assert from 'node:assert/strict';
import { AsyncLocalStorage } from 'node:async_hooks';
import { createRequire } from 'node:module';
import { test } from 'node:test';

// Next normally provides this global when its server starts.
globalThis.AsyncLocalStorage ??= AsyncLocalStorage;
const { getRedirectUrl, getRewrittenUrl, unstable_getResponseFromNextConfig } =
  await import('next/experimental/testing/server.js');
const nextConfig = createRequire(import.meta.url)('../next.config.ts').default;
const origin = 'https://folio.test';

function route(path) {
  return unstable_getResponseFromNextConfig({ url: origin + path, nextConfig });
}

for (const [url, page] of [
  ['/post-1', '/posts/1'],
  ['/post-42-comments', '/posts/42/comments'],
  ['/post-12?from=feed', '/posts/12?from=feed'],
]) {
  test(`${url} rewrites to ${page} without redirecting`, async () => {
    const response = await route(url);
    assert.equal(getRewrittenUrl(response), origin + page);
    assert.equal(getRedirectUrl(response), null);
  });

  test(`${page} redirects permanently to ${url}`, async () => {
    const response = await route(page);
    assert.equal(response.status, 308);
    assert.equal(getRedirectUrl(response), origin + url);
  });
}

for (const path of [
  '/',
  '/post-0',
  '/post-abc',
  '/post-01-comments',
  '/post-1-extra',
]) {
  test(`post rules leave ${path} untouched`, async () => {
    const response = await route(path);
    assert.equal(getRewrittenUrl(response), null);
    assert.equal(getRedirectUrl(response), null);
  });
}
