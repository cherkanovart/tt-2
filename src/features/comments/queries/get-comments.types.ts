import type { z } from 'zod';
import type { commentsPageSchema } from './get-comments.schema';

export type CommentsPage = z.infer<ReturnType<typeof commentsPageSchema>>;
