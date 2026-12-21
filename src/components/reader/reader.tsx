import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { LinkLabel } from '../link-label/link-label';
import styles from './reader.module.scss';
import type { ReaderProps } from './reader.types';

export function Reader({ backHref, backLabel, children }: ReaderProps) {
  return (
    <div className={styles.reader}>
      <Link className={styles.reader__back} href={backHref}>
        <ArrowLeft size={17} aria-hidden />
        <LinkLabel>{backLabel}</LinkLabel>
      </Link>
      {children}
    </div>
  );
}
