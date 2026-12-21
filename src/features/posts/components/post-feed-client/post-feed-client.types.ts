import type { PostPreview } from '@/features/posts/model/post.types';

export type PostFeedClientProps = {
  initialPosts: readonly PostPreview[];
};

export type PostFeedState = {
  posts: readonly PostPreview[];
  hasMore: boolean;
  status: 'idle' | 'loading' | 'error';
};
