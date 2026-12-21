import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { LinkLabel } from '@/components';
import { getPostPaths } from '@/features/posts/post-paths';
import styles from './post-card.module.scss';
import type { PostCardProps } from './post-card.types';

export function PostCard({ post, className, onNavigate }: PostCardProps) {
  const cardClass = [styles.postCard, className].filter(Boolean).join(' ');
  const titleId = `post-${post.id}-title`;
  const paths = getPostPaths(post.id);

  return (
    <Link
      className={cardClass}
      href={paths.post}
      aria-labelledby={titleId}
      prefetch={false}
      onNavigate={onNavigate}
    >
      <span className={styles.postCard__number}>
        <LinkLabel>Post {post.id}</LinkLabel>
      </span>
      <ArrowUpRight
        className={styles.postCard__arrow}
        size={21}
        strokeWidth={1.6}
        aria-hidden
      />
      <h3 className={styles.postCard__title} id={titleId}>
        {post.title}
      </h3>
      <p className={styles.postCard__excerpt}>{post.excerpt}</p>
    </Link>
  );
}
