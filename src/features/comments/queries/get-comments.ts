import { z } from 'zod';
import { COMMENT_SCHEMA } from '@/features/comments/model/comment.schema';
import type { Comment } from '@/features/comments/model/comment.types';
import type { PostId } from '@/features/posts/model/post.types';
import {
  readJsonResponse,
  requestJsonPlaceholder,
} from '@/lib/json-placeholder/client';
import { getCommentsPath } from './comments-path';

export async function getComments(postId: PostId): Promise<Comment[]> {
  const response = await requestJsonPlaceholder(getCommentsPath(postId));
  const data = await readJsonResponse(response);

  return COMMENT_SCHEMA.extend({ postId: z.literal(postId) })
    .array()
    .parse(data);
}
