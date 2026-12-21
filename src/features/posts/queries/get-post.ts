import { unstable_cache } from 'next/cache';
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

async function fetchPost(id: PostId): Promise<Post> {
  const response = await requestJsonPlaceholder(`${POSTS_PATH}/${id}`);
  const payload = await readJsonResponse(response);
  const post = POST_SCHEMA.parse(payload);

  if (post.id !== id) {
    throw new Error(POST_ID_MISMATCH_ERROR);
  }

  return post;
}

const getCachedPost = unstable_cache(fetchPost, ['post'], POSTS_CACHE);

export async function getPost(id: PostId): Promise<Post | null> {
  try {
    return await getCachedPost(id);
  } catch (error) {
    if (error instanceof Error && error.cause === HTTP_NOT_FOUND) return null;
    throw error;
  }
}
