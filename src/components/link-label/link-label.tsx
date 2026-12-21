'use client';

import { useLinkStatus } from 'next/link';
import type { ReactNode } from 'react';
import styles from './link-label.module.scss';

export function LinkLabel({ children }: { children: ReactNode }) {
  const { pending } = useLinkStatus();

  return (
    <span className={styles.linkLabel} aria-busy={pending}>
      {children}
    </span>
  );
}
