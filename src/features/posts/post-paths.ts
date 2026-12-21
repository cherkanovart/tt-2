import type { PostId } from './model/post.types';

export function getPostPaths(id: PostId | ':id') {
  const post = `/post-${id}`;
  return { post, comments: `${post}-comments` };
}
