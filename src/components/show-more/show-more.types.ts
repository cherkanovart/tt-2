import type { ReactNode } from 'react';

export type ShowMoreProps = {
  fallback: ReactNode;
  onLoad: () => Promise<void>;
  errorMessage: string;
  initialError?: boolean;
};
