'use client';

import { ArrowUp } from 'lucide-react';
import { useOffscreenTarget } from './use-offscreen-target';
import styles from './back-to-top.module.scss';
import type { BackToTopProps } from './back-to-top.types';

function scrollToTop(target: HTMLElement) {
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;
  target.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
}

export function BackToTop({ targetId }: BackToTopProps) {
  const target = useOffscreenTarget(targetId);
  if (!target) return null;

  return (
    <button
      type="button"
      className={styles.backToTop}
      aria-label="Back to top"
      onClick={() => scrollToTop(target)}
    >
      <ArrowUp size={22} aria-hidden />
    </button>
  );
}
