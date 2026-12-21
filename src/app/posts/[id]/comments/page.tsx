import { notFound } from 'next/navigation';
import { Reader, SiteHeader } from '@/components';
import { PostComments } from '@/features/comments/components';
import { getComments } from '@/features/comments/queries/get-comments';
import { parsePostId } from '@/features/posts/model/parse-post-id';
import { getPostPaths } from '@/features/posts/post-paths';
import { getPost } from '@/features/posts/queries/get-post';

export default async function CommentsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = parsePostId((await params).id);
  if (id === null) notFound();

  const initialPage = getComments(id).catch(() => null);
  const post = await getPost(id);
  if (!post) notFound();

  const paths = getPostPaths(post.id);

  return (
    <>
      <title>{`Comments on ${post.title} · Folio`}</title>
      <SiteHeader />
      <Reader backHref={paths.post} backLabel="Back to post">
        <PostComments
          key={post.id}
          postId={post.id}
          postTitle={post.title}
          initialPage={initialPage}
        />
      </Reader>
    </>
  );
}
