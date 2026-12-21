import Link from 'next/link';
import styles from './site-header.module.scss';

export function SiteHeader() {
  return (
    <header className={styles.siteHeader}>
      <Link className={styles.siteHeader__brand} href="/">
        <span className={styles.siteHeader__logo} aria-hidden />
        Folio
      </Link>
    </header>
  );
}
