import { ArrowUpRight } from 'lucide-react';
import { useId } from 'react';
import { TextField } from '@/features/comments/components/text-field/text-field';
import { COMMENT_FORM_LIMITS } from '@/features/comments/model/comment-form.constants';
import styles from './comment-form.module.scss';
import type { CommentFormProps } from './comment-form.types';
import { useCommentForm } from './use-comment-form';

export function CommentForm(props: CommentFormProps) {
  const hintId = useId();
  const { register, onSubmit, errors, isReady, isSubmitting } =
    useCommentForm(props);
  const submitError = errors.root?.message;

  return (
    <form
      className={styles.commentForm}
      method="post"
      noValidate
      onSubmit={onSubmit}
      aria-label="Add a comment"
      aria-busy={isSubmitting}
    >
      <fieldset
        className={styles.commentForm__fieldset}
        disabled={isSubmitting}
      >
        <legend className={styles.commentForm__legend}>Add a comment</legend>
        <div className={styles.commentForm__fields}>
          <TextField
            label="Name"
            autoComplete="name"
            maxLength={COMMENT_FORM_LIMITS.name}
            required
            error={errors.name?.message}
            {...register('name')}
          />
          <TextField
            label="Email"
            type="email"
            aria-describedby={hintId}
            autoComplete="email"
            maxLength={COMMENT_FORM_LIMITS.email}
            required
            error={errors.email?.message}
            {...register('email')}
          />
        </div>
        <TextField
          as="textarea"
          label="Comment"
          rows={3}
          maxLength={COMMENT_FORM_LIMITS.body}
          required
          error={errors.body?.message}
          {...register('body')}
        />
        <p className={styles.commentForm__hint} id={hintId}>
          Use a test email for this demo. Your comment disappears when you leave
          or reload the page.
        </p>
        <button
          className={styles.commentForm__submit}
          type="submit"
          disabled={!isReady}
          aria-busy={isSubmitting}
        >
          <span className={styles.commentForm__submitLabel}>Post comment</span>
          <ArrowUpRight size={18} aria-hidden />
        </button>
        {submitError && (
          <p className={styles.commentForm__error} role="alert">
            {submitError}
          </p>
        )}
      </fieldset>
    </form>
  );
}
