import type { z } from 'zod';
import type { POSTS_PAGE_SCHEMA } from './get-posts.schema';

export type PostsPage = z.infer<typeof POSTS_PAGE_SCHEMA>;
