'use client';

import { ErrorPage } from '@/components';

export default function PageError({ retry }: { retry: () => void }) {
  return <ErrorPage status={500} onRetry={retry} />;
}
