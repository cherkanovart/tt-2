import { z } from 'zod';
import {
  POST_PREVIEW_SCHEMA,
  POST_SCHEMA,
} from '@/features/posts/model/post.schema';
import { POST_PAGE_LIMIT_ERROR, POSTS_PER_PAGE } from './posts-query.constants';

export const POST_OFFSET_SCHEMA = z.int().nonnegative();

export const POST_OFFSET_PARAM_SCHEMA = z
  .string()
  .regex(/^(0|[1-9]\d*)$/)
  .transform(Number)
  .pipe(POST_OFFSET_SCHEMA);

export const POSTS_PAGE_SCHEMA = z
  .array(POST_SCHEMA)
  .max(POSTS_PER_PAGE, { error: POST_PAGE_LIMIT_ERROR });

export const POST_PREVIEWS_PAGE_SCHEMA = z
  .array(POST_PREVIEW_SCHEMA)
  .max(POSTS_PER_PAGE);
