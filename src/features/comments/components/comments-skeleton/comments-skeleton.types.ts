import type { PostedComment } from '@/features/comments/model/comment.types';

export type CommentsSkeletonProps = {
  postedComments?: readonly PostedComment[];
};
