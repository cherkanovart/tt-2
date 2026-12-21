import type { NextRequest } from 'next/server';
import { LOAD_COMMENTS_ERROR } from '@/features/comments/queries/comments-query.constants';
import { getComments } from '@/features/comments/queries/get-comments';
import { COMMENT_CURSOR_PARAM_SCHEMA } from '@/features/comments/queries/get-comments.schema';
import { parsePostId } from '@/features/posts/model/parse-post-id';

export async function GET(
  request: NextRequest,
  { params }: RouteContext<'/api/posts/[id]/comments'>,
) {
  const postId = parsePostId((await params).id);
  const cursor = COMMENT_CURSOR_PARAM_SCHEMA.safeParse(
    request.nextUrl.searchParams.get('cursor') ?? undefined,
  );

  if (postId === null || !cursor.success) {
    return Response.json(
      { error: 'Invalid post ID or cursor.' },
      { status: 400 },
    );
  }

  try {
    const page = await getComments(postId, cursor.data, request.signal);
    return Response.json(page);
  } catch {
    return Response.json({ error: LOAD_COMMENTS_ERROR }, { status: 502 });
  }
}
