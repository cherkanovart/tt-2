import type { Comment } from '@/features/comments/model/comment.types';
import type { PostId } from '@/features/posts/model/post.types';

export type PostCommentsProps = {
  postId: PostId;
  postTitle: string;
  initialComments: readonly Comment[];
};
