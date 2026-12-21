import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { COMMENT_SUBMIT_ERROR } from '@/features/comments/model/comment-form.constants';
import { COMMENT_FORM_SCHEMA } from '@/features/comments/model/comment-form.schema';
import { createComment } from '@/features/comments/mutations/create-comment';
import type { CommentFormProps } from './comment-form.types';

export function useCommentForm({ postId, onPosted }: CommentFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(COMMENT_FORM_SCHEMA),
    defaultValues: { name: '', email: '', body: '' },
  });

  const onSubmit = handleSubmit(async (values) => {
    const result = await createComment(postId, values).catch(() => null);
    if (!result?.ok) {
      setError('root', { message: result?.error ?? COMMENT_SUBMIT_ERROR });
      return;
    }

    onPosted(result.comment);
    reset();
  });

  return { register, onSubmit, errors, isSubmitting };
}
