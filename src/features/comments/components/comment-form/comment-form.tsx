import { ArrowUpRight } from 'lucide-react';
import { TextField } from '@/features/comments/components/text-field/text-field';
import { COMMENT_FORM_LIMITS } from '@/features/comments/model/comment-form.constants';
import styles from './comment-form.module.scss';
import type { CommentFormProps } from './comment-form.types';
import { useCommentForm } from './use-comment-form';

export function CommentForm(props: CommentFormProps) {
  const { register, onSubmit, errors, isSubmitting } = useCommentForm(props);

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
        <button className={styles.commentForm__submit} type="submit">
          {isSubmitting ? 'Posting…' : 'Post comment'}
          <ArrowUpRight size={18} aria-hidden />
        </button>
        {errors.root?.message && (
          <p className={styles.commentForm__error} role="alert">
            {errors.root.message}
          </p>
        )}
      </fieldset>
    </form>
  );
}
