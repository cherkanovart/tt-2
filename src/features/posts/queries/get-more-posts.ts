import { fetchPage } from '@/lib/fetch-page';
import { POSTS_PAGE_SCHEMA } from './get-posts.schema';
import type { PostsPage } from './get-posts.types';
import { POSTS_PAGE_API_PATH } from './posts-query.constants';

export async function getMorePosts(
  offset: number,
  signal: AbortSignal,
): Promise<PostsPage> {
  const params = new URLSearchParams({ offset: String(offset) });
  const data = await fetchPage(`${POSTS_PAGE_API_PATH}?${params}`, signal);
  return POSTS_PAGE_SCHEMA.parse(data);
}
