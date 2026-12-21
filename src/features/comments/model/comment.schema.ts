import { z } from 'zod';
import { POST_ID_SCHEMA } from '@/features/posts/model/post.schema';

export const COMMENT_SCHEMA = z.object({
  id: z.int().positive(),
  postId: POST_ID_SCHEMA,
  name: z.string(),
  body: z.string(),
});
