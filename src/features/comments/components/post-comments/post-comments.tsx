'use client';

import { startTransition, Suspense, useRef, useState } from 'react';
import type {
  CommentContent,
  PostedComment,
} from '@/features/comments/model/comment.types';
import { CommentForm } from '../comment-form/comment-form';
import { CommentsFeed } from '../comments-feed/comments-feed';
import { CommentsSkeleton } from '../comments-skeleton/comments-skeleton';
import styles from './post-comments.module.scss';
import type { PostCommentsProps } from './post-comments.types';

export function PostComments({
  postId,
  postTitle,
  initialPage,
}: PostCommentsProps) {
  const [postedComments, setPostedComments] = useState<PostedComment[]>([]);
  const nextCommentId = useRef(1);

  function addComment(comment: CommentContent) {
    const posted = { ...comment, id: `local-${nextCommentId.current++}` };
    startTransition(() => {
      setPostedComments((current) => [posted, ...current]);
    });
  }

  return (
    <section className={styles.postComments} aria-labelledby="comments-title">
      <header className={styles.postComments__header}>
        <h1 id="comments-title" className={styles.postComments__title}>
          Comments
        </h1>
        <p className={styles.postComments__postTitle}>{postTitle}</p>
      </header>
      <CommentForm postId={postId} onPosted={addComment} />
      <Suspense fallback={<CommentsSkeleton postedComments={postedComments} />}>
        <CommentsFeed
          postId={postId}
          initialPage={initialPage}
          postedComments={postedComments}
        />
      </Suspense>
    </section>
  );
}
