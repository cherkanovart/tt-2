import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import styles from './post-grid.module.scss';

type PostPreview = {
  id: number;
  title: string;
  excerpt: string;
};

export function PostGrid({ posts }: { posts: readonly PostPreview[] }) {
  return (
    <section className={styles['post-grid']} aria-labelledby="posts">
      <h2 id="posts" className={styles['post-grid__heading']}>
        All posts{' '}
        <span className={styles['post-grid__count']}>{posts.length}</span>
      </h2>
      <ol className={styles['post-grid__list']} role="list">
        {posts.map((post) => (
          <li key={post.id} className={styles['post-grid__item']}>
            <Link
              className={styles['post-grid__card']}
              href={`/post-${post.id}`}
              prefetch={false}
            >
              <span className={styles['post-grid__number']}>
                Post {post.id}
              </span>
              <ArrowUpRight
                className={styles['post-grid__arrow']}
                size={21}
                strokeWidth={1.6}
                aria-hidden
              />
              <h3 className={styles['post-grid__title']}>{post.title}</h3>
              <p className={styles['post-grid__excerpt']}>{post.excerpt}</p>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
