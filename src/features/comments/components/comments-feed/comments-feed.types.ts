import type { PostedComment } from '@/features/comments/model/comment.types';
import type { CommentsPage } from '@/features/comments/queries/get-comments.schema';
import type { PostId } from '@/features/posts/model/post.types';

export type CommentsFeedProps = {
  postId: PostId;
  initialPage: Promise<CommentsPage | null>;
  postedComments: readonly PostedComment[];
};
