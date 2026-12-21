import type { PostId } from '@/features/posts/model/post.types';
import { getCommentsPath } from './comments-path';
import { LOAD_COMMENTS_ERROR } from './comments-query.constants';
import { commentsPageSchema } from './get-comments.schema';
import type { CommentsPage } from './get-comments.types';

export async function getMoreComments(
  postId: PostId,
  cursor?: number,
): Promise<CommentsPage> {
  const path = `/api${getCommentsPath(postId)}`;
  const url = cursor === undefined ? path : `${path}?cursor=${cursor}`;
  const response = await fetch(url, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error(LOAD_COMMENTS_ERROR, { cause: response.status });
  }
  const data: unknown = await response.json();
  return commentsPageSchema(postId, cursor).parse(data);
}
