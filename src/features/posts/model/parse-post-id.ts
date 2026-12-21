import { POST_ID_SCHEMA } from './post.schema';
import type { PostId } from './post.types';

export function parsePostId(value: string): PostId | null {
  const result = POST_ID_SCHEMA.safeParse(Number(value));
  return result.success && String(result.data) === value ? result.data : null;
}
