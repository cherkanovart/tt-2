import {
  readJsonResponse,
  requestJsonPlaceholder,
} from '@/lib/json-placeholder/client';
import type { PostPreview } from '@/features/posts/model/post.types';
import { POST_OFFSET_SCHEMA, POSTS_PAGE_SCHEMA } from './get-posts.schema';
import {
  POSTS_CACHE,
  POSTS_PATH,
  POSTS_PER_PAGE,
} from './posts-query.constants';

export async function getPosts(offset = 0): Promise<PostPreview[]> {
  const start = POST_OFFSET_SCHEMA.parse(offset);
  const params = new URLSearchParams({
    _start: String(start),
    _limit: String(POSTS_PER_PAGE),
  });
  const response = await requestJsonPlaceholder(
    `${POSTS_PATH}?${params}`,
    POSTS_CACHE,
  );
  const payload = await readJsonResponse(response);
  const posts = POSTS_PAGE_SCHEMA.parse(payload);

  return posts.map(({ id, title, body }) => ({ id, title, excerpt: body }));
}
