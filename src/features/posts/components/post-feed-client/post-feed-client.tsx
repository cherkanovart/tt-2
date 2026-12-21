'use client';

import { useRef, useState } from 'react';
import { PostGrid } from '@/features/posts/components/post-grid/post-grid';
import { getMorePosts } from '@/features/posts/queries/get-more-posts';
import {
  LOAD_MORE_POSTS_ERROR,
  POSTS_PER_PAGE,
} from '@/features/posts/queries/posts-query.constants';
import styles from './post-feed-client.module.scss';
import type {
  PostFeedClientProps,
  PostFeedState,
} from './post-feed-client.types';

export function PostFeedClient({ initialPosts }: PostFeedClientProps) {
  const [feed, setFeed] = useState<PostFeedState>({
    posts: initialPosts,
    hasMore: initialPosts.length === POSTS_PER_PAGE,
    status: 'idle',
  });
  const requestPending = useRef(false);
  const isLoading = feed.status === 'loading';

  async function handleShowMore() {
    if (requestPending.current) {
      return;
    }

    requestPending.current = true;
    setFeed({ ...feed, status: 'loading' });

    try {
      const nextPosts = await getMorePosts(feed.posts.length);
      setFeed({
        posts: [...feed.posts, ...nextPosts],
        hasMore: nextPosts.length === POSTS_PER_PAGE,
        status: 'idle',
      });
    } catch {
      setFeed({ ...feed, status: 'error' });
    } finally {
      requestPending.current = false;
    }
  }

  return (
    <>
      <PostGrid posts={feed.posts} />
      {feed.hasMore && (
        <div className={styles.postFeedClient}>
          <button
            className={styles.postFeedClient__button}
            type="button"
            onClick={handleShowMore}
            disabled={isLoading}
          >
            {isLoading ? 'Loading…' : 'Show More'}
          </button>
          {feed.status === 'error' && (
            <p className={styles.postFeedClient__error} role="alert">
              {LOAD_MORE_POSTS_ERROR}
            </p>
          )}
        </div>
      )}
    </>
  );
}
