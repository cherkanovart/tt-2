import { PostFeedClient } from '@/features/posts/components/post-feed-client/post-feed-client';
import { getPosts } from '@/features/posts/queries/get-posts';

export async function PostFeed() {
  const posts = await getPosts();

  return <PostFeedClient initialPosts={posts} />;
}
