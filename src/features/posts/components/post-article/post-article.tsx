import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { LinkLabel } from '@/components';
import { getPostPaths } from '@/features/posts/post-paths';
import styles from './post-article.module.scss';
import type { PostArticleProps } from './post-article.types';

export function PostArticle({ post }: PostArticleProps) {
  const paths = getPostPaths(post.id);

  return (
    <article className={styles.postArticle}>
      <header className={styles.postArticle__header}>
        <span className={styles.postArticle__number}>Post {post.id}</span>
        <h1 className={styles.postArticle__title}>{post.title}</h1>
      </header>

      <p className={styles.postArticle__body}>{post.body}</p>

      <Link className={styles.postArticle__commentsLink} href={paths.comments}>
        <LinkLabel>View comments</LinkLabel>
        <ArrowRight size={18} aria-hidden />
      </Link>
    </article>
  );
}
