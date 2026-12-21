import { getPosts } from '@/features/posts/queries/get-posts';
import { PostFeedClient } from '../post-feed-client/post-feed-client';

export async function PostFeed() {
  const initialPage = await getPosts();

  return <PostFeedClient initialPage={initialPage} />;
}
