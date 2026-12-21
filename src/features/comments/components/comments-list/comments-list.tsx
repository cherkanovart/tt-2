import { ViewTransition } from 'react';
import styles from './comments-list.module.scss';
import type { CommentsListProps } from './comments-list.types';

function getCommentsLabel(count: number, hasMore: boolean) {
  if (count === 0) return 'No comments yet.';
  const label = count === 1 ? '1 comment' : `${count} comments`;
  return hasMore ? `${label} shown` : label;
}

export function CommentsList({ comments, hasMore }: CommentsListProps) {
  const hasComments = comments.length > 0;
  if (!hasComments && hasMore) return null;

  const label = getCommentsLabel(comments.length, hasMore);

  return (
    <>
      <p className={styles.commentsList__count} role="status">
        {label}
      </p>
      {hasComments && (
        <ol className={styles.commentsList} role="list">
          {comments.map(({ id, name, body }) => (
            <ViewTransition
              key={id}
              default="none"
              enter="comment-enter"
              update="comment-move"
            >
              <li className={styles.commentsList__item}>
                <h2 className={styles.commentsList__author}>{name}</h2>
                <p className={styles.commentsList__body}>{body}</p>
              </li>
            </ViewTransition>
          ))}
        </ol>
      )}
    </>
  );
}
