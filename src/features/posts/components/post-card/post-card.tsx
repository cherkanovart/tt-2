import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import styles from './post-card.module.scss';
import type { PostCardProps } from './post-card.types';

export function PostCard({ post, className }: PostCardProps) {
  return (
    <Link
      className={[styles.postCard, className].filter(Boolean).join(' ')}
      href={`/post-${post.id}`}
      prefetch={false}
    >
      <span className={styles.postCard__number}>Post {post.id}</span>
      <ArrowUpRight
        className={styles.postCard__arrow}
        size={21}
        strokeWidth={1.6}
        aria-hidden
      />
      <h3 className={styles.postCard__title}>{post.title}</h3>
      <p className={styles.postCard__excerpt}>{post.excerpt}</p>
    </Link>
  );
}
