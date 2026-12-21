import type { CommentContent } from '@/features/comments/model/comment.types';
import type { PostId } from '@/features/posts/model/post.types';

export type CommentFormProps = {
  postId: PostId;
  onPosted: (comment: CommentContent, reveal: boolean) => void;
};
