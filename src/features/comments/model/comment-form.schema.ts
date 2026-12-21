import { z } from 'zod';
import {
  COMMENT_BODY_ERROR,
  COMMENT_BODY_LENGTH_ERROR,
  COMMENT_EMAIL_ERROR,
  COMMENT_FORM_LIMITS,
  COMMENT_NAME_ERROR,
  COMMENT_NAME_LENGTH_ERROR,
  INVALID_COMMENT_ERROR,
} from './comment-form.constants';

export const COMMENT_FORM_SCHEMA = z.object(
  {
    name: z
      .string({ error: COMMENT_NAME_ERROR })
      .trim()
      .min(1, { error: COMMENT_NAME_ERROR })
      .max(COMMENT_FORM_LIMITS.name, { error: COMMENT_NAME_LENGTH_ERROR }),
    email: z
      .string({ error: COMMENT_EMAIL_ERROR })
      .trim()
      .max(COMMENT_FORM_LIMITS.email, { error: COMMENT_EMAIL_ERROR })
      .pipe(z.email({ error: COMMENT_EMAIL_ERROR })),
    body: z
      .string({ error: COMMENT_BODY_ERROR })
      .trim()
      .min(1, { error: COMMENT_BODY_ERROR })
      .max(COMMENT_FORM_LIMITS.body, { error: COMMENT_BODY_LENGTH_ERROR }),
  },
  { error: INVALID_COMMENT_ERROR },
);
