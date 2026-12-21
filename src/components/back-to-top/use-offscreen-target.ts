import { useEffect, useState } from 'react';

export function useOffscreenTarget(id: string) {
  const [target, setTarget] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const element = document.getElementById(id);
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      const aboveViewport = entry.boundingClientRect.bottom <= 0;
      setTarget(aboveViewport ? element : null);
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, [id]);

  return target?.id === id ? target : null;
}
