import { use, useState } from 'react';
import { ShowMore } from '@/components';
import { LOAD_COMMENTS_ERROR } from '@/features/comments/queries/comments-query.constants';
import { getMoreComments } from '@/features/comments/queries/get-more-comments';
import { CommentsList } from '../comments-list/comments-list';
import { CommentsSkeleton } from '../comments-skeleton/comments-skeleton';
import type { CommentsFeedProps } from './comments-feed.types';

export function CommentsFeed({
  postId,
  initialPage,
  postedComments,
}: CommentsFeedProps) {
  const initial = use(initialPage);
  const [loaded, setLoaded] = useState(initial?.comments ?? []);
  const [cursor, setCursor] = useState(initial?.nextCursor);
  const comments = [...postedComments, ...loaded];
  const hasMore = cursor !== null;
  const initialError = initial === null;

  async function loadMore(signal: AbortSignal) {
    if (cursor === null) return;
    const next = await getMoreComments(postId, cursor, signal);
    setLoaded((current) => current.concat(next.comments));
    setCursor(next.nextCursor);
  }

  return (
    <>
      <CommentsList comments={comments} hasMore={hasMore} />
      {hasMore && (
        <ShowMore
          onLoad={loadMore}
          errorMessage={LOAD_COMMENTS_ERROR}
          initialError={initialError}
          fallback={<CommentsSkeleton />}
        />
      )}
    </>
  );
}
