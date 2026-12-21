import styles from './comments-list.module.scss';
import type { CommentsListProps } from './comments-list.types';

export function CommentsList({ comments }: CommentsListProps) {
  const count = comments.length;
  const countLabel = count === 1 ? '1 comment' : `${count} comments`;

  return (
    <>
      <p className={styles.commentsList__count} role="status">
        {count > 0 ? countLabel : 'No comments yet.'}
      </p>
      {count > 0 && (
        <ol className={styles.commentsList} role="list">
          {comments.map(({ id, name, body }) => (
            <li key={id} className={styles.commentsList__item}>
              <h2 className={styles.commentsList__author}>{name}</h2>
              <p className={styles.commentsList__body}>{body}</p>
            </li>
          ))}
        </ol>
      )}
    </>
  );
}
