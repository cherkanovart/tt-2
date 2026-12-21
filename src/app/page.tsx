import '@fontsource-variable/newsreader/standard-italic.css';
import type { Metadata } from 'next';
import Image from 'next/image';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { BackToTop, SiteHeader } from '@/components';
import {
  PostFeed,
  PostGridSkeleton,
} from '@/features/posts/components/post-feed';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'Folio — The Journal',
};

const titleId = 'journal-title';

export default async function HomePage() {
  await connection();

  return (
    <>
      <SiteHeader />
      <div className={styles.home}>
        <div className={styles.home__intro}>
          <h1 id={titleId} className={styles.home__title} tabIndex={-1}>
            The <em>Journal</em>
            <span className={styles.home__period}>.</span>
          </h1>
          <Image
            className={styles.home__illustration}
            src="/coast.webp"
            alt=""
            width={2172}
            height={724}
            unoptimized
            preload
          />
        </div>

        <Suspense fallback={<PostGridSkeleton />}>
          <PostFeed />
        </Suspense>

        <footer className={styles.home__footer}>
          Posts from{' '}
          <a href="https://jsonplaceholder.typicode.com/">JSONPlaceholder</a>
        </footer>
        <BackToTop targetId={titleId} />
      </div>
    </>
  );
}
