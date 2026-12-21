import type { PostId } from '@/features/posts/model/post.types';
import { fetchPage } from '@/lib/fetch-page';
import { getCommentsPath } from './comments-path';
import { commentsPageSchema, type CommentsPage } from './get-comments.schema';

export async function getMoreComments(
  postId: PostId,
  cursor: number | undefined,
  signal: AbortSignal,
): Promise<CommentsPage> {
  const path = `/api${getCommentsPath(postId)}`;
  const url = cursor === undefined ? path : `${path}?cursor=${cursor}`;
  const data = await fetchPage(url, signal);
  return commentsPageSchema(postId, cursor).parse(data);
}
