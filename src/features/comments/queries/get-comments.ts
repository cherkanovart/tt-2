import type { PostId } from '@/features/posts/model/post.types';
import {
  readJsonResponse,
  requestJsonPlaceholder,
} from '@/lib/json-placeholder/client';
import { getCommentsPath } from './comments-path';
import { COMMENTS_PER_PAGE } from './comments-query.constants';
import { commentsBatchSchema } from './get-comments.schema';
import type { CommentsPage } from './get-comments.types';

export async function getComments(
  postId: PostId,
  cursor?: number,
): Promise<CommentsPage> {
  const params = new URLSearchParams({
    _sort: 'id',
    _order: 'asc',
    _limit: String(COMMENTS_PER_PAGE + 1),
  });
  if (cursor !== undefined) params.set('id_gte', String(cursor));

  const response = await requestJsonPlaceholder(
    `${getCommentsPath(postId)}?${params}`,
  );
  const data = await readJsonResponse(response);
  const batch = commentsBatchSchema(postId, cursor).parse(data);

  // id_gte is inclusive, so the extra row starts the next page.
  return {
    comments: batch.slice(0, COMMENTS_PER_PAGE),
    nextCursor: batch[COMMENTS_PER_PAGE]?.id ?? null,
  };
}
