'use client';

import { useRef, useState } from 'react';
import styles from './show-more.module.scss';
import type { ShowMoreProps } from './show-more.types';

export function ShowMore({
  fallback,
  onLoad,
  errorMessage,
  initialError,
}: ShowMoreProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>(
    initialError ? 'error' : 'idle',
  );
  const requestPending = useRef(false);
  const isLoading = status === 'loading';
  const hasError = status === 'error';
  const label = hasError ? 'Try again' : 'Show More';

  async function handleClick() {
    if (requestPending.current) return;

    requestPending.current = true;
    setStatus('loading');
    try {
      await onLoad();
      setStatus('idle');
    } catch {
      setStatus('error');
    } finally {
      requestPending.current = false;
    }
  }

  return (
    <>
      {isLoading && fallback}
      <div className={styles.showMore}>
        <button
          className={styles.showMore__button}
          type="button"
          onClick={handleClick}
          disabled={isLoading}
          aria-busy={isLoading}
        >
          {label}
        </button>
        {hasError && (
          <p className={styles.showMore__error} role="alert">
            {errorMessage}
          </p>
        )}
      </div>
    </>
  );
}
