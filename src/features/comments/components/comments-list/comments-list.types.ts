import type {
  Comment,
  PostedComment,
} from '@/features/comments/model/comment.types';

export type CommentsListProps = {
  comments: readonly (Comment | PostedComment)[];
  hasMore: boolean;
};
