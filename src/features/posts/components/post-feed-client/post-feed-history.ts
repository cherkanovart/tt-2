import { z } from 'zod';
import { POST_FEED_SCHEMA } from '@/features/posts/queries/get-posts.schema';
import type { PostsPage } from '@/features/posts/queries/get-posts.types';

const snapshotSchema = z.object({
  feed: POST_FEED_SCHEMA,
  selectedIndex: z.int().nonnegative(),
  scrollY: z.number().nonnegative(),
  timeOrigin: z.number(),
});

const historySchema = z.object({ folioFeed: snapshotSchema });

// Back has its own history entry. The “All posts” link creates a new one.
let lastVisit: z.infer<typeof snapshotSchema> | undefined;

export function readFeedSnapshot() {
  if (typeof window === 'undefined') return;

  const snapshot = historySchema.safeParse(window.history.state).data
    ?.folioFeed;
  return snapshot?.timeOrigin === window.performance.timeOrigin
    ? snapshot
    : lastVisit;
}

export function saveFeedSnapshot(feed: PostsPage, selectedIndex: number) {
  const folioFeed = {
    feed,
    selectedIndex,
    scrollY: window.scrollY,
    timeOrigin: window.performance.timeOrigin,
  };
  lastVisit = folioFeed;
  window.history.replaceState({ ...window.history.state, folioFeed }, '');
}
