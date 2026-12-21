import { notFound } from 'next/navigation';
import { Reader, SiteHeader } from '@/components';
import { PostArticle } from '@/features/posts/components';
import { parsePostId } from '@/features/posts/model/parse-post-id';
import { getPost } from '@/features/posts/queries/get-post';

export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = parsePostId((await params).id);
  if (id === null) notFound();

  const post = await getPost(id);
  if (!post) notFound();

  return (
    <>
      <title>{`${post.title} · Folio`}</title>
      <SiteHeader />
      <Reader backHref="/" backLabel="All posts">
        <PostArticle post={post} />
      </Reader>
    </>
  );
}
