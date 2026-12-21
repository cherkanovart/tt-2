export const POSTS_PATH = '/posts';
export const JSON_PLACEHOLDER_POST_COUNT = 100;
export const POSTS_CACHE = { revalidate: 5 * 60 } as const;
export const POSTS_PER_PAGE = 12;
export const EXCERPT_MAX_LENGTH = 100;
export const POSTS_PAGE_API_PATH = '/api/posts';
export const INVALID_POST_OFFSET_ERROR = 'Invalid posts offset.';
export const LOAD_MORE_POSTS_ERROR =
  'Could not load more posts. Please try again.';
export const POST_PAGE_LIMIT_ERROR =
  'JSONPlaceholder returned more posts than requested.';
export const POST_ID_MISMATCH_ERROR =
  'JSONPlaceholder returned a post with a different ID.';
