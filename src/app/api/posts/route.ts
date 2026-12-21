import type { NextRequest } from 'next/server';
import { POST_OFFSET_PARAM_SCHEMA } from '@/features/posts/queries/get-posts.schema';
import { getPosts } from '@/features/posts/queries/get-posts';
import {
  INVALID_POST_OFFSET_ERROR,
  LOAD_MORE_POSTS_ERROR,
} from '@/features/posts/queries/posts-query.constants';

export async function GET(request: NextRequest) {
  const offset = POST_OFFSET_PARAM_SCHEMA.safeParse(
    request.nextUrl.searchParams.get('offset'),
  );

  if (!offset.success) {
    return Response.json({ error: INVALID_POST_OFFSET_ERROR }, { status: 400 });
  }

  try {
    const posts = await getPosts(offset.data);
    return Response.json(posts);
  } catch {
    return Response.json({ error: LOAD_MORE_POSTS_ERROR }, { status: 502 });
  }
}
