import { once } from 'node:events';
import { createServer } from 'node:http';
import process from 'node:process';
import { after, before } from 'node:test';
import next from 'next';

const hostname = '127.0.0.1';
const fetch = globalThis.fetch;
export const post = {
  id: 1,
  title: 'A walk by the sea',
  body: 'At dawn we followed the coast past the empty fishing boats.\nThe lighthouse was still lit when we reached the cliffs.',
};
const posts = Array.from({ length: 25 }, (_, index) => ({
  ...post,
  id: index + 1,
}));
const json = globalThis.Response.json.bind(globalThis.Response);
const overrides = new Map();

export const fixture = {
  commentCount: 40,
};

export function intercept(t, route, handle) {
  const stub = t.mock.fn(handle);
  overrides.set(route, stub);
  t.after(() => overrides.delete(route));
  return stub.mock;
}

async function placeholder(url, options) {
  const override = overrides.get(`${options.method ?? 'GET'} ${url.pathname}`);
  const response = await override?.(url, options);
  if (response) return response;

  if (url.pathname === '/posts') {
    const start = Number(url.searchParams.get('_start'));
    const limit = Number(url.searchParams.get('_limit'));
    return json(posts.slice(start, start + limit));
  }
  const article = posts.find(({ id }) => url.pathname === `/posts/${id}`);
  if (article) return json(article);
  if (url.pathname !== '/posts/1/comments') return json({}, { status: 404 });

  if (options.method === 'POST') {
    return json({ ...JSON.parse(options.body), id: 501 }, { status: 201 });
  }

  const first = Number(url.searchParams.get('id_gte') ?? 1);
  const limit = Number(url.searchParams.get('_limit'));
  if (limit !== 21) return json({}, { status: 400 });

  const end = Math.min(first + limit, fixture.commentCount + 1);
  const comments = [];
  for (let id = first; id < end; id++) {
    comments.push({ id, postId: 1, name: `Reader ${id}`, body: 'Hello' });
  }
  return json(comments);
}

export function setupApp() {
  process.env.FOLIO_TEST = '1';
  const app = next({ dev: false, hostname });
  const server = createServer(app.getRequestHandler());

  before(async () => {
    globalThis.fetch = async (input, options = {}) => {
      const url = new globalThis.URL(input.url ?? input);
      if (url.hostname === 'jsonplaceholder.typicode.com')
        return placeholder(url, options);
      return fetch(input, options);
    };
    await app.prepare();
    server.listen(0, hostname);
    await once(server, 'listening');
  });

  after(async () => {
    server.close();
    await app.close();
    globalThis.fetch = fetch;
  });

  return (path) => `http://${hostname}:${server.address().port}${path}`;
}
