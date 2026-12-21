import type { PostPreview } from '@/features/posts/model/post.types';
import { PostCard } from '@/features/posts/components/post-card/post-card';
import styles from './post-grid.module.scss';

export function PostGrid({ posts }: { posts: readonly PostPreview[] }) {
  return (
    <section className={styles.postGrid} aria-labelledby="posts">
      <h2 id="posts" className={styles.postGrid__heading}>
        All posts{' '}
        <span className={styles.postGrid__count} aria-live="polite">
          {posts.length}
        </span>
      </h2>
      <ol className={styles.postGrid__list} role="list">
        {posts.map((post) => (
          <li key={post.id} className={styles.postGrid__item}>
            <PostCard post={post} className={styles.postGrid__card} />
          </li>
        ))}
      </ol>
    </section>
  );
}
