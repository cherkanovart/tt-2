'use client';

import { useRef, useState } from 'react';
import { CommentForm } from '@/features/comments/components/comment-form/comment-form';
import { CommentsList } from '@/features/comments/components/comments-list/comments-list';
import type {
  CommentContent,
  PostedComment,
} from '@/features/comments/model/comment.types';
import styles from './post-comments.module.scss';
import type { PostCommentsProps } from './post-comments.types';

export function PostComments({
  postId,
  postTitle,
  initialComments,
}: PostCommentsProps) {
  const [postedComments, setPostedComments] = useState<PostedComment[]>([]);
  const nextCommentId = useRef(1);
  const comments = [...postedComments, ...initialComments];

  function addComment(comment: CommentContent) {
    const posted = { ...comment, id: `local-${nextCommentId.current++}` };
    setPostedComments((current) => [posted, ...current]);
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
      <CommentsList comments={comments} />
    </section>
  );
}
