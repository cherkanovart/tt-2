import { unstable_cache } from 'next/cache';
import {
  readJsonResponse,
  requestJsonPlaceholder,
} from '@/lib/json-placeholder/client';
import { POST_OFFSET_SCHEMA, POSTS_BATCH_SCHEMA } from './get-posts.schema';
import type { PostsPage } from './get-posts.types';
import {
  EXCERPT_MAX_LENGTH,
  POSTS_CACHE,
  POSTS_PATH,
  POSTS_PER_PAGE,
} from './posts-query.constants';

function createExcerpt(body: string) {
  const text = body.replace(/\s+/g, ' ');
  if (text.length <= EXCERPT_MAX_LENGTH) return text;

  const limit = EXCERPT_MAX_LENGTH - 1;
  const lastSpace = text.lastIndexOf(' ', limit);
  const end = lastSpace > 0 ? lastSpace : limit;
  return `${text.slice(0, end)}…`;
}

async function fetchPosts(offset: number): Promise<PostsPage> {
  const params = new URLSearchParams({
    _start: String(offset),
    _limit: String(POSTS_PER_PAGE + 1),
  });
  const response = await requestJsonPlaceholder(`${POSTS_PATH}?${params}`);
  const payload = await readJsonResponse(response);
  const batch = POSTS_BATCH_SCHEMA.parse(payload);
  const posts = batch.slice(0, POSTS_PER_PAGE).map(({ id, title, body }) => ({
    id,
    title,
    excerpt: createExcerpt(body),
  }));

  return { posts, hasMore: batch.length > POSTS_PER_PAGE };
}

const getCachedPosts = unstable_cache(fetchPosts, ['posts'], POSTS_CACHE);

export function getPosts(offset = 0) {
  return getCachedPosts(POST_OFFSET_SCHEMA.parse(offset));
}
