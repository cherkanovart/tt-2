'use client';

import { useShowMore } from './use-show-more';
import styles from './show-more.module.scss';
import type { ShowMoreProps } from './show-more.types';

export function ShowMore({
  fallback,
  onLoad,
  errorMessage,
  initialError,
}: ShowMoreProps) {
  const { loadMore, isPending, hasError } = useShowMore(onLoad, initialError);
  const label = hasError ? 'Try again' : 'Show More';

  return (
    <>
      {isPending && fallback}
      <div className={styles.showMore}>
        <button
          className={styles.showMore__button}
          type="button"
          onClick={loadMore}
          aria-disabled={isPending}
          aria-busy={isPending}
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
