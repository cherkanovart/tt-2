'use client';

import { useState } from 'react';
import { ShowMore } from '@/components';
import { getMorePosts } from '@/features/posts/queries/get-more-posts';
import {
  LOAD_MORE_POSTS_ERROR,
  POSTS_PER_PAGE,
} from '@/features/posts/queries/posts-query.constants';
import { PostGrid } from '../post-grid/post-grid';
import { PostGridSkeleton } from '../post-grid-skeleton/post-grid-skeleton';
import type {
  PostFeedClientProps,
  PostFeedState,
} from './post-feed-client.types';

export function PostFeedClient({ initialPosts }: PostFeedClientProps) {
  const [feed, setFeed] = useState<PostFeedState>({
    posts: initialPosts,
    hasMore: initialPosts.length === POSTS_PER_PAGE,
  });

  async function handleShowMore() {
    const nextPosts = await getMorePosts(feed.posts.length);
    setFeed({
      posts: [...feed.posts, ...nextPosts],
      hasMore: nextPosts.length === POSTS_PER_PAGE,
    });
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
