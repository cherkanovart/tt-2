import { useEffect, useEffectEvent, useState } from 'react';
import type { ShowMoreProps } from './show-more.types';

type LoadStatus = 'idle' | 'pending' | 'error';

export function useShowMore(
  onLoad: ShowMoreProps['onLoad'],
  initialError = false,
) {
  const [status, setStatus] = useState<LoadStatus>(
    initialError ? 'error' : 'idle',
  );
  const request = useEffectEvent(onLoad);
  const isPending = status === 'pending';

  useEffect(() => {
    if (!isPending) return;

    const controller = new AbortController();
    const { signal } = controller;

    request(signal).then(
      () => setStatus('idle'),
      () => {
        if (!signal.aborted) setStatus('error');
      },
    );

    return () => controller.abort();
  }, [isPending]);

  function loadMore() {
    setStatus('pending');
  }

  return { loadMore, isPending, hasError: status === 'error' };
}
