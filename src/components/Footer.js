import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div>
          <div className={styles.brand}>PromptCipher</div>
          <p className={styles.copy}>© {new Date().getFullYear()} PromptCipher. All rights reserved.</p>
        </div>
        <div className={styles.footerLinks}>
          <Link href="/explore" className={styles.footerLink}>Explore</Link>
          <Link href="/showcase" className={styles.footerLink}>Showcase</Link>
          <Link href="/workflow" className={styles.footerLink}>How It Works</Link>
        </div>
      </div>
    </footer>
  );
}
