'use server';

import { z } from 'zod';
import {
  COMMENT_POST_NOT_FOUND_ERROR,
  COMMENT_SUBMIT_ERROR,
  INVALID_COMMENT_ERROR,
} from '@/features/comments/model/comment-form.constants';
import { COMMENT_FORM_SCHEMA } from '@/features/comments/model/comment-form.schema';
import { COMMENT_SCHEMA } from '@/features/comments/model/comment.schema';
import { getCommentsPath } from '@/features/comments/queries/comments-path';
import { POST_ID_SCHEMA } from '@/features/posts/model/post.schema';
import type { PostId } from '@/features/posts/model/post.types';
import { getPost } from '@/features/posts/queries/get-post';
import {
  readJsonResponse,
  requestJsonPlaceholder,
} from '@/lib/json-placeholder/client';
import type { CreateCommentResult } from './create-comment.types';

export async function createComment(
  postId: PostId,
  fields: unknown,
): Promise<CreateCommentResult> {
  const id = POST_ID_SCHEMA.safeParse(postId);
  if (!id.success) return { ok: false, error: COMMENT_POST_NOT_FOUND_ERROR };

  const input = COMMENT_FORM_SCHEMA.safeParse(fields);
  if (!input.success) {
    return {
      ok: false,
      error: input.error.issues[0]?.message ?? INVALID_COMMENT_ERROR,
    };
  }

  try {
    const post = await getPost(id.data);
    if (!post) return { ok: false, error: COMMENT_POST_NOT_FOUND_ERROR };

    const response = await requestJsonPlaceholder(getCommentsPath(post.id), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...input.data, postId: post.id }),
    });
    const data = await readJsonResponse(response);
    const { name, body } = COMMENT_SCHEMA.extend({
      postId: z.union([z.literal(post.id), z.literal(String(post.id))]),
      name: COMMENT_FORM_SCHEMA.shape.name,
      body: COMMENT_FORM_SCHEMA.shape.body,
    }).parse(data);

    return { ok: true, comment: { name, body } };
  } catch {
    return { ok: false, error: COMMENT_SUBMIT_ERROR };
  }
}
