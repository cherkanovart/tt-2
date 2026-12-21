'use client';

import '@fontsource-variable/dm-sans/wght.css';
import '@fontsource-variable/newsreader/standard.css';
import { ErrorPage } from '@/components';
import './globals.scss';

export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang="en">
      <body>
        <main>
          <ErrorPage status={500} onRetry={retry} />
        </main>
      </body>
    </html>
  );
}
