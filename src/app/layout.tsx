import '@fontsource-variable/dm-sans/wght.css';
import '@fontsource-variable/newsreader/standard.css';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.scss';

export const metadata: Metadata = { icons: { icon: '/folio.svg' } };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
