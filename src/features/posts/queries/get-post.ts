import {
  readJsonResponse,
  requestJsonPlaceholder,
} from '@/lib/json-placeholder/client';
import { HTTP_NOT_FOUND } from '@/lib/json-placeholder/constants';
import { POST_SCHEMA } from '@/features/posts/model/post.schema';
import type { Post, PostId } from '@/features/posts/model/post.types';
import {
  POST_ID_MISMATCH_ERROR,
  POSTS_CACHE,
  POSTS_PATH,
} from './posts-query.constants';

export async function getPost(
  id: PostId,
  { cached = false } = {},
): Promise<Post | null> {
  const response = await requestJsonPlaceholder(
    `${POSTS_PATH}/${id}`,
    cached ? POSTS_CACHE : undefined,
  );

  if (response.status === HTTP_NOT_FOUND) {
    return null;
  }

  const payload = await readJsonResponse(response);
  const post = POST_SCHEMA.parse(payload);

  if (post.id !== id) {
    throw new Error(POST_ID_MISMATCH_ERROR);
  }

  return post;
}
