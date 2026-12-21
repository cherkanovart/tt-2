# Folio

A small journal built with the Next.js App Router, React and TypeScript. Posts and comments come from [JSONPlaceholder](https://jsonplaceholder.typicode.com/).

## Run locally

Use Node.js 24 and npm 11. No API keys or environment variables are required.

```sh
npm ci
npm run dev
```

Open [Folio](http://localhost:3000/) in your browser. To run the production build locally, use `npm run build` followed by `npm start`.

To enable optional formatting and commit message checks, run `npm run hooks:install`. This sets `core.hooksPath` to `.githooks` in this clone. `npm ci` leaves your Git settings unchanged.

## Run with Docker

```sh
docker build -t folio .
docker run --rm -p 3000:3000 folio
```

The container runs the standalone Next.js build as the `node` user. It needs network access to JSONPlaceholder.

## Routes

| Page     | Public URL                                                | Behavior                                                     |
| -------- | --------------------------------------------------------- | ------------------------------------------------------------ |
| Feed     | [/](http://localhost:3000/)                               | Shows 12 post previews. **Show More** appends up to 12 more. |
| Post     | [/post-1](http://localhost:3000/post-1)                   | Shows the full article and links to its discussion.          |
| Comments | [/post-1-comments](http://localhost:3000/post-1-comments) | Lists comments in batches of 20 and includes a reply form.   |

[Next.js rewrites](next.config.ts) map `/post-{id}` and `/post-{id}-comments` to `/posts/[id]` and `/posts/[id]/comments` while preserving the public URL. Direct requests to valid internal paths redirect to the public URL with HTTP 308. Invalid IDs and missing posts return HTTP 404.

## Data and rendering

- Pages in `src/app` compose the posts and comments features. The first batch renders on the server. Returning from a post restores the loaded feed, scroll position and focus.
- The server validates post data with Zod before caching it. Posts and feed pages revalidate every five minutes. Comment requests bypass the cache.
- The feed requests one extra post to determine whether another batch exists. The feed API accepts offsets in steps of 12 from 0 to 96 for JSONPlaceholder's 100 posts.
- Comments use the first unseen ID as the next cursor. Leaving a discussion cancels a pending request for more comments when the server receives the disconnect.

Use a test email address when posting a comment. You can type while JavaScript loads. Once the form is ready, **Post comment** sends the draft to `POST /posts/{id}/comments` through a Server Action. A successful reply appears at the top of the discussion. If submission fails, the form keeps the draft.

**JSONPlaceholder simulates writes.** Your reply disappears when you leave or reload the page.

## Checks

After `npm ci`, install Chromium and run the checks.

```sh
npx playwright install chromium
npm run lint
npm test
```

`npm run lint` runs TypeScript, ESLint, Knip and Prettier. `npm test` builds the app and checks routing, HTTP responses and browser interactions. The tests use local JSONPlaceholder fixtures and a separate cache.
