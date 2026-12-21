import { ArrowLeft, RotateCw } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { SiteHeader } from '../site-header/site-header';
import styles from './error-page.module.scss';
import type { ErrorPageProps } from './error-page.types';

const messages = {
  404: {
    title: 'Page not found',
    description: 'The link may be out of date or the address may be incorrect.',
  },
  500: {
    title: 'Page unavailable',
    description: 'We couldn’t load this page. Please try again.',
  },
};

export function ErrorPage({ status, onRetry }: ErrorPageProps) {
  const { title, description } = messages[status];

  return (
    <div className={styles.errorPage}>
      <title>{`${status} · ${title} | Folio`}</title>
      <SiteHeader />
      <div className={styles.errorPage__content}>
        <div>
          <p className={styles.errorPage__code}>Error {status}</p>
          <h1 className={styles.errorPage__title}>
            {title}
            <span>.</span>
          </h1>
          <p className={styles.errorPage__description}>{description}</p>
          <div className={styles.errorPage__actions}>
            {onRetry && (
              <button
                className={styles.errorPage__button}
                type="button"
                onClick={onRetry}
              >
                <RotateCw size={17} aria-hidden />
                Try again
              </button>
            )}
            <Link
              className={
                onRetry ? styles.errorPage__link : styles.errorPage__button
              }
              href="/"
            >
              <ArrowLeft size={17} aria-hidden />
              All posts
            </Link>
          </div>
        </div>
        <Image
          className={styles.errorPage__coast}
          src="/coast.webp"
          alt=""
          width={2172}
          height={724}
          unoptimized
        />
      </div>
    </div>
  );
}
