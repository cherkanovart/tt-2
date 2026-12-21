import { z } from 'zod';
import {
  POST_PREVIEW_SCHEMA,
  POST_SCHEMA,
} from '@/features/posts/model/post.schema';
import {
  JSON_PLACEHOLDER_POST_COUNT,
  POST_PAGE_LIMIT_ERROR,
  POSTS_PER_PAGE,
} from './posts-query.constants';

export const POST_OFFSET_SCHEMA = z
  .int()
  .nonnegative()
  .lt(JSON_PLACEHOLDER_POST_COUNT)
  .multipleOf(POSTS_PER_PAGE);

export const POST_OFFSET_PARAM_SCHEMA = z
  .string()
  .regex(/^(0|[1-9]\d*)$/)
  .transform(Number)
  .pipe(POST_OFFSET_SCHEMA);

export const POSTS_BATCH_SCHEMA = z
  .array(POST_SCHEMA)
  .max(POSTS_PER_PAGE + 1, { error: POST_PAGE_LIMIT_ERROR });

export const POST_FEED_SCHEMA = z.object({
  posts: z.array(POST_PREVIEW_SCHEMA),
  hasMore: z.boolean(),
});

export const POSTS_PAGE_SCHEMA = POST_FEED_SCHEMA.extend({
  posts: POST_FEED_SCHEMA.shape.posts.max(POSTS_PER_PAGE),
});

export type PostsPage = z.infer<typeof POSTS_PAGE_SCHEMA>;
