import { PostCard } from '../post-card/post-card';
import styles from './post-grid.module.scss';
import type { PostGridProps } from './post-grid.types';

export function PostGrid({ posts, ref, onNavigate }: PostGridProps) {
  return (
    <section className={styles.postGrid} aria-labelledby="posts">
      <h2 id="posts" className={styles.postGrid__heading}>
        All posts{' '}
        <span className={styles.postGrid__count} aria-live="polite">
          {posts.length}
        </span>
      </h2>
      <ol ref={ref} className={styles.postGrid__list} role="list">
        {posts.map((post, index) => (
          <li key={post.id} className={styles.postGrid__item}>
            <PostCard
              post={post}
              className={styles.postGrid__card}
              onNavigate={() => onNavigate(index)}
            />
          </li>
        ))}
      </ol>
    </section>
  );
}
