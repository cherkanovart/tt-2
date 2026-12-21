import type { z } from 'zod';
import type {
  POST_ID_SCHEMA,
  POST_PREVIEW_SCHEMA,
  POST_SCHEMA,
} from './post.schema';

export type PostId = z.infer<typeof POST_ID_SCHEMA>;
export type Post = z.infer<typeof POST_SCHEMA>;
export type PostPreview = z.infer<typeof POST_PREVIEW_SCHEMA>;
