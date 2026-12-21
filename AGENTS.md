<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Architecture

- Keep App Router entry points and page composition in `src/app`. Pages read route parameters, call feature queries for server-rendered data, handle route outcomes with APIs such as `notFound()`, and pass the results to components.
- Keep business logic in `src/features/<feature>`. The feature owns its validation, data mapping, pagination, and interaction state.
- Keep feature data types, their schemas, and ID parsing in `model/`. Keep read operations, their endpoint settings, and query-specific validation in `queries/`.
- Keep the shared JSONPlaceholder HTTP client in `src/lib/json-placeholder`. Feature queries choose the endpoint and validate the response.
- Put shared UI in `src/components`.

## Engineering

- Keep JSX declarative. Use named booleans for visibility, such as `hasMore && <ShowMore />`. Resolve compound conditions, comparisons, fallback values, and labels before the return.
- Normalize data at the boundary. Keep collections as arrays, represent loading and errors separately, and use functional state updates when appending items. Avoid optional chains and empty-array fallbacks inside spreads.
- Give multi-element loading, error, and empty states named components. Keep Suspense fallbacks to a single component. Show skeletons matching the pending content and preserve already visible items.
- Before handing off UI changes, check the render code for inline business logic and repeated conditions. Keep simple prop access and list mapping in JSX.

## Component folders and exports

- Give each component a dedicated folder under `components/`. Name the files after the folder, such as `post-card/post-card.tsx` and `post-card/post-card.module.scss`.
- Put named component types in `<component>.types.ts` in the same folder. For example, use `post-card/post-card.types.ts` for `PostCardProps`.
- Define the public API in `components/index.ts` with explicit named exports for components and `export type` for public types. Consumers outside `components/` import its public components and types through this index.
- Inside `components/`, import sibling components and types directly from their files.

## Styles

- Use SCSS Modules (`*.module.scss`). Write each BEM segment in camelCase.
  - Block `postCard`.
  - Element `postCard__shortTitle`, with `__` separating the block and element.
  - Modifier `postCard_compact` or `postCard__shortTitle_compact`, with `_` before the modifier.
- Make every module class name a valid JavaScript identifier and access it with dot notation, such as `styles.postCard__shortTitle`.
- Keep semantic color and typography tokens in `src/app/globals.scss`. Reference those tokens from component styles.
- Design mobile-first and use the shared Sass breakpoints in `src/styles/_breakpoints.scss`.

## Git

Work on `main`.

- Format the files you edit with Prettier before staging them. Run `npm exec -- prettier --write <files>` for the files you changed.
- Keep `pre-commit` enabled. It checks the staged file contents with Prettier and blocks commits with formatting issues.
- Use Conventional Commits and keep the `commit-msg` hook enabled.
