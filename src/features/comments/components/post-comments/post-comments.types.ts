import type { CommentsPage } from '@/features/comments/queries/get-comments.types';
import type { PostId } from '@/features/posts/model/post.types';

export type PostCommentsProps = {
  postId: PostId;
  postTitle: string;
  initialPage: Promise<CommentsPage | null>;
};
