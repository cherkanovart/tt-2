import { CommentsList } from '../comments-list/comments-list';
import styles from './comments-skeleton.module.scss';
import type { CommentsSkeletonProps } from './comments-skeleton.types';

const rows = [1, 2, 3];

export function CommentsSkeleton({ postedComments }: CommentsSkeletonProps) {
  const showCount = postedComments?.length === 0;

  return (
    <>
      {postedComments && <CommentsList comments={postedComments} hasMore />}
      <div
        className={styles.commentsSkeleton}
        role="status"
        aria-label="Loading comments"
      >
        {showCount && <span className={styles.commentsSkeleton__count} />}
        {rows.map((row) => (
          <div
            className={styles.commentsSkeleton__item}
            key={row}
            aria-hidden="true"
          >
            <span className={styles.commentsSkeleton__author} />
            <span className={styles.commentsSkeleton__line} />
            <span className={styles.commentsSkeleton__line} />
            <span className={styles.commentsSkeleton__line} />
          </div>
        ))}
      </div>
    </>
  );
}
