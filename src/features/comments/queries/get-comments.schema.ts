import { z } from 'zod';
import { COMMENT_SCHEMA } from '@/features/comments/model/comment.schema';
import type { PostId } from '@/features/posts/model/post.types';
import { COMMENTS_PER_PAGE } from './comments-query.constants';

export const COMMENT_CURSOR_PARAM_SCHEMA = z
  .string()
  .regex(/^[1-9]\d*$/)
  .transform(Number)
  .pipe(COMMENT_SCHEMA.shape.id)
  .optional();

export function commentsBatchSchema(postId: PostId, cursor = 1) {
  return COMMENT_SCHEMA.extend({ postId: z.literal(postId) })
    .array()
    .max(COMMENTS_PER_PAGE + 1)
    .refine((comments) =>
      comments.every(({ id }, index) =>
        index === 0 ? id >= cursor : id > comments[index - 1].id,
      ),
    );
}

export function commentsPageSchema(postId: PostId, cursor?: number) {
  return z.object({
    comments: commentsBatchSchema(postId, cursor).max(COMMENTS_PER_PAGE),
    nextCursor: COMMENT_SCHEMA.shape.id.nullable(),
  });
}

export type CommentsPage = z.infer<ReturnType<typeof commentsPageSchema>>;
