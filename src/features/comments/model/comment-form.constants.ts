export const COMMENT_FORM_LIMITS = {
  name: 80,
  email: 254,
  body: 2_000,
};

export const INVALID_COMMENT_ERROR = 'Check the comment fields and try again.';
export const COMMENT_NAME_ERROR = 'Enter your name.';
export const COMMENT_NAME_LENGTH_ERROR = `Use up to ${COMMENT_FORM_LIMITS.name} characters.`;
export const COMMENT_EMAIL_ERROR = 'Enter a valid email address.';
export const COMMENT_BODY_ERROR = 'Write a comment.';
export const COMMENT_BODY_LENGTH_ERROR = `Use up to ${COMMENT_FORM_LIMITS.body} characters.`;
export const COMMENT_POST_NOT_FOUND_ERROR = 'This post could not be found.';
export const COMMENT_SUBMIT_ERROR =
  'Could not post your comment. Please try again.';
