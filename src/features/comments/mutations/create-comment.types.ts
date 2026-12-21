import type { CommentContent } from '@/features/comments/model/comment.types';

export type CreateCommentResult =
  { ok: true; comment: CommentContent } | { ok: false; error: string };
