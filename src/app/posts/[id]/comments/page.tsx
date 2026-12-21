import { notFound } from 'next/navigation';
import { Reader, SiteHeader } from '@/components';
import { PostComments } from '@/features/comments/components';
import { getComments } from '@/features/comments/queries/get-comments';
import { parsePostId } from '@/features/posts/model/parse-post-id';
import { getPost } from '@/features/posts/queries/get-post';

export default async function CommentsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = parsePostId((await params).id);
  if (id === null) notFound();

  const commentsRequest = getComments(id).then(
    (comments) => ({ comments }),
    (error: unknown) => ({ error }),
  );

  const post = await getPost(id, { cached: true });
  if (!post) notFound();

  const result = await commentsRequest;

  if ('error' in result) throw result.error;

  return (
    <>
      <SiteHeader />
      <Reader backHref={`/post-${post.id}`} backLabel="Back to post">
        <PostComments
          key={post.id}
          postId={post.id}
          postTitle={post.title}
          initialComments={result.comments}
        />
      </Reader>
    </>
  );
}
