import type { ReactNode } from 'react';

export type ShowMoreProps = {
  fallback: ReactNode;
  onLoad: (signal: AbortSignal) => Promise<void>;
  errorMessage: string;
  initialError?: boolean;
};
