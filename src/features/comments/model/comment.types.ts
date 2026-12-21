import type { z } from 'zod';
import type { COMMENT_SCHEMA } from './comment.schema';

export type Comment = z.infer<typeof COMMENT_SCHEMA>;
export type CommentContent = Pick<Comment, 'name' | 'body'>;
export type PostedComment = CommentContent & { id: string };
