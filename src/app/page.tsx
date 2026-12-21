import '@fontsource-variable/dm-sans/wght.css';
import '@fontsource-variable/newsreader/standard.css';
import '@fontsource-variable/newsreader/standard-italic.css';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PostGrid } from '../features/posts/components/post-grid';
import { POST_PREVIEWS } from '../features/posts/preview-posts';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'Folio — The Journal',
};

export default function HomePage() {
  return (
    <div className={styles.home}>
      <div className={styles['home__shell']}>
        <header className={styles['home__masthead']}>
          <Link className={styles['home__brand']} href="/">
            <span className={styles['home__logo']} aria-hidden />
            Folio
          </Link>
        </header>

        <div className={styles['home__intro']}>
          <h1 className={styles['home__title']}>
            The <em>Journal</em>
            <span className={styles['home__period']}>.</span>
          </h1>
          <Image
            className={styles['home__illustration']}
            src="/coast.webp"
            alt=""
            width={2172}
            height={724}
            unoptimized
            preload
          />
        </div>

        <PostGrid posts={POST_PREVIEWS} />

        <footer className={styles['home__footer']}>
          Sample posts from{' '}
          <a href="https://jsonplaceholder.typicode.com/">JSONPlaceholder</a>
        </footer>
      </div>
    </div>
  );
}
