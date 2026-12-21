import { POSTS_PER_PAGE } from '@/features/posts/queries/posts-query.constants';
import grid from '../post-grid/post-grid.module.scss';
import styles from './post-grid-skeleton.module.scss';
import type { PostGridSkeletonProps } from './post-grid-skeleton.types';

const cards = Array.from({ length: POSTS_PER_PAGE }, (_, index) => index);

export function PostGridSkeleton({ append = false }: PostGridSkeletonProps) {
  return (
    <div className={grid.postGrid} role="status" aria-label="Loading posts">
      {!append && (
        <div className={grid.postGrid__heading} aria-hidden="true">
          All posts <span className={styles.postGridSkeleton__count} />
        </div>
      )}
      <div className={grid.postGrid__list} aria-hidden="true">
        {cards.map((card) => (
          <div key={card} className={grid.postGrid__item}>
            <div className={grid.postGrid__card}>
              <div className={styles.postGridSkeleton}>
                <span className={styles.postGridSkeleton__number} />
                <span className={styles.postGridSkeleton__title} />
                <span className={styles.postGridSkeleton__title} />
                <span className={styles.postGridSkeleton__line} />
                <span className={styles.postGridSkeleton__line} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
