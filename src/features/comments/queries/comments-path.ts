import type { PostId } from '@/features/posts/model/post.types';
import { POSTS_PATH } from '@/features/posts/queries/posts-query.constants';

export function getCommentsPath(postId: PostId): string {
  return `${POSTS_PATH}/${postId}/comments`;
}
