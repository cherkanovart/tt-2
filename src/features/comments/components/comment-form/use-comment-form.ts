import { zodResolver } from '@hookform/resolvers/zod';
import type { SubmitEvent } from 'react';
import { useForm } from 'react-hook-form';
import { COMMENT_SUBMIT_ERROR } from '@/features/comments/model/comment-form.constants';
import { COMMENT_FORM_SCHEMA } from '@/features/comments/model/comment-form.schema';
import { createComment } from '@/features/comments/mutations/create-comment';
import { captureReadingPosition } from '@/lib/reading-position';
import type { CommentFormProps } from './comment-form.types';

export function useCommentForm({ postId, onPosted }: CommentFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isReady, isSubmitting },
  } = useForm({
    resolver: zodResolver(COMMENT_FORM_SCHEMA),
    defaultValues: { name: '', email: '', body: '' },
  });

  function showError(message = COMMENT_SUBMIT_ERROR) {
    setError('root', { message });
  }

  const submit = handleSubmit(async (values) => {
    const isUnchanged = captureReadingPosition();
    const result = await createComment(postId, values);
    if (!result.ok) {
      showError(result.error);
      return;
    }

    onPosted(result.comment, isUnchanged());
    reset();
  });

  function onSubmit(event: SubmitEvent<HTMLFormElement>) {
    submit(event).catch(() => showError());
  }

  return { register, onSubmit, errors, isReady, isSubmitting };
}
