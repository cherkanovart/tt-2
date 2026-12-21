import { ArrowUpRight } from 'lucide-react';
import { type SubmitEvent, useRef, useState } from 'react';
import {
  COMMENT_FORM_LIMITS,
  COMMENT_SUBMIT_ERROR,
} from '@/features/comments/model/comment-form.constants';
import { createComment } from '@/features/comments/mutations/create-comment';
import styles from './comment-form.module.scss';
import type { CommentFormProps } from './comment-form.types';

export function CommentForm({ postId, onPosted }: CommentFormProps) {
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const requestPending = useRef(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (requestPending.current) return;

    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    requestPending.current = true;
    setIsSubmitting(true);
    setError(null);

    try {
      const result = await createComment(postId, fields);
      if (!result.ok) {
        setError(result.error);
        return;
      }

      onPosted(result.comment);
      form.reset();
    } catch {
      setError(COMMENT_SUBMIT_ERROR);
    } finally {
      requestPending.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <form
      className={styles.commentForm}
      method="post"
      onSubmit={handleSubmit}
      aria-label="Add a comment"
      aria-busy={isSubmitting}
    >
      <fieldset
        className={styles.commentForm__fieldset}
        disabled={isSubmitting}
      >
        <legend className={styles.commentForm__legend}>Add a comment</legend>
        <div className={styles.commentForm__fields}>
          <label className={styles.commentForm__field}>
            Name
            <input
              className={styles.commentForm__input}
              name="name"
              autoComplete="name"
              maxLength={COMMENT_FORM_LIMITS.name}
              required
            />
          </label>

          <label className={styles.commentForm__field}>
            Email
            <input
              className={styles.commentForm__input}
              name="email"
              type="email"
              autoComplete="email"
              maxLength={COMMENT_FORM_LIMITS.email}
              required
            />
          </label>
        </div>

        <label className={styles.commentForm__field}>
          Comment
          <textarea
            className={styles.commentForm__textarea}
            name="body"
            rows={3}
            maxLength={COMMENT_FORM_LIMITS.body}
            required
          />
        </label>

        <button className={styles.commentForm__submit} type="submit">
          {isSubmitting ? 'Posting…' : 'Post comment'}
          <ArrowUpRight size={18} aria-hidden />
        </button>

        {error && (
          <p className={styles.commentForm__error} role="alert">
            {error}
          </p>
        )}
      </fieldset>
    </form>
  );
}
