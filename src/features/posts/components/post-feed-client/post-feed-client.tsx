'use client';

import { useState } from 'react';
import { ShowMore } from '@/components';
import { getMorePosts } from '@/features/posts/queries/get-more-posts';
import { LOAD_MORE_POSTS_ERROR } from '@/features/posts/queries/posts-query.constants';
import { PostGrid } from '../post-grid/post-grid';
import { PostGridSkeleton } from '../post-grid-skeleton/post-grid-skeleton';
import type { PostFeedClientProps } from './post-feed-client.types';

export function PostFeedClient({ initialPage }: PostFeedClientProps) {
  const [feed, setFeed] = useState(initialPage);

  async function handleShowMore(signal: AbortSignal) {
    const next = await getMorePosts(feed.posts.length, signal);
    setFeed((current) => ({
      posts: current.posts.concat(next.posts),
      hasMore: next.hasMore,
    }));
  }

  return (
    <>
      <PostGrid posts={feed.posts} />
      {feed.hasMore && (
        <ShowMore
          fallback={<PostGridSkeleton append />}
          onLoad={handleShowMore}
          errorMessage={LOAD_MORE_POSTS_ERROR}
        />
      )}
    </>
  );
}
