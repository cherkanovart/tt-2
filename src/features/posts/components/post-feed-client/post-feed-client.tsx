'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ShowMore } from '@/components';
import { getMorePosts } from '@/features/posts/queries/get-more-posts';
import { LOAD_MORE_POSTS_ERROR } from '@/features/posts/queries/posts-query.constants';
import { captureReadingPosition } from '@/lib/reading-position';
import { PostGrid } from '../post-grid/post-grid';
import { PostGridSkeleton } from '../post-grid-skeleton/post-grid-skeleton';
import { readFeedSnapshot, saveFeedSnapshot } from './post-feed-history';
import type { PostFeedClientProps } from './post-feed-client.types';

function focusPost(list: HTMLOListElement | null, index: number) {
  const item = list?.children[index];
  item?.querySelector('a')?.focus({ preventScroll: true });
  return item;
}

function focusedPostIndex(list: HTMLOListElement | null) {
  if (!list) return null;
  const index = Array.from(list.children).findIndex((item) =>
    item.contains(document.activeElement),
  );
  return index < 0 ? null : index;
}

export function PostFeedClient({ initialPage }: PostFeedClientProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const revealIndexRef = useRef<number | null>(null);
  const [saved] = useState(readFeedSnapshot);
  const initialFeed = saved?.feed ?? initialPage;
  const [feed, setFeed] = useState(initialFeed);

  useEffect(() => {
    if (!saved) return;
    if (saved.selectedIndex !== null) {
      focusPost(listRef.current, saved.selectedIndex);
    }
    window.scrollTo({ top: saved.scrollY, behavior: 'instant' });
  }, [saved]);

  useLayoutEffect(() => {
    if (feed === initialFeed) return;
    const index = revealIndexRef.current;
    if (index !== null) {
      revealIndexRef.current = null;
      focusPost(listRef.current, index)?.scrollIntoView({ block: 'start' });
    }
    saveFeedSnapshot(feed, index ?? focusedPostIndex(listRef.current));
  }, [feed, initialFeed]);

  async function loadMore(signal: AbortSignal) {
    const isUnchanged = captureReadingPosition();
    const offset = feed.posts.length;
    const next = await getMorePosts(offset, signal);
    if (next.posts.length > 0 && isUnchanged()) {
      revealIndexRef.current = offset;
    }
    setFeed((current) => ({
      posts: current.posts.concat(next.posts),
      hasMore: next.hasMore,
    }));
  }

  return (
    <>
      <PostGrid
        ref={listRef}
        posts={feed.posts}
        onNavigate={(index) => saveFeedSnapshot(feed, index)}
      />
      {feed.hasMore && (
        <ShowMore
          fallback={<PostGridSkeleton append />}
          onLoad={loadMore}
          errorMessage={LOAD_MORE_POSTS_ERROR}
        />
      )}
    </>
  );
}
