import type { PostPreview } from '@/features/posts/model/post.types';
import { POST_PREVIEWS_PAGE_SCHEMA } from './get-posts.schema';
import {
  LOAD_MORE_POSTS_ERROR,
  POSTS_PAGE_API_PATH,
} from './posts-query.constants';

export async function getMorePosts(offset: number): Promise<PostPreview[]> {
  const params = new URLSearchParams({ offset: String(offset) });
  const response = await fetch(`${POSTS_PAGE_API_PATH}?${params}`, {
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(LOAD_MORE_POSTS_ERROR, { cause: response.status });
  }

  const data: unknown = await response.json();
  return POST_PREVIEWS_PAGE_SCHEMA.parse(data);
}
