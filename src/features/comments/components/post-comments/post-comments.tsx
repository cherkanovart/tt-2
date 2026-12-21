'use client';

import {
  startTransition,
  Suspense,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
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
  const nextIdRef = useRef(1);
  const sectionRef = useRef<HTMLElement>(null);
  const revealRef = useRef(false);

  useLayoutEffect(() => {
    if (!revealRef.current) return;
    revealRef.current = false;
    sectionRef.current
      ?.querySelector('ol li')
      ?.scrollIntoView({ block: 'nearest' });
  }, [postedComments]);

  function addComment(comment: CommentContent, reveal: boolean) {
    revealRef.current = reveal;
    const posted = { ...comment, id: `local-${nextIdRef.current++}` };
    startTransition(() => {
      setPostedComments((current) => [posted, ...current]);
    });
  }

  return (
    <section
      ref={sectionRef}
      className={styles.postComments}
      aria-labelledby="comments-title"
    >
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
