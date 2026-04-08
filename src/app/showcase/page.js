'use client';
import Link from 'next/link';
import styles from './page.module.css';
import showcaseItems from '@/data/showcase.json';

export default function ShowcasePage() {
  return (
    <div className={styles.showcasePage}>
      <header className={styles.header}>
        <div className={styles.label}>Community Gallery</div>
        <h1 className={styles.title}>COMMUNITY SHOWCASE</h1>
        <p className={styles.subtitle}>
          Explore the incredible art created by our users. These masterpieces were generated using prompts directly from the PromptCipher collection.
        </p>
      </header>

      <div className={styles.grid}>
        {showcaseItems.map((item, index) => (
          <div key={index} className={styles.showcaseCard}>
            <div className={styles.imageWrap}>
              <img src={item.image} alt={item.title} className={styles.image} />
            </div>
            <div className={styles.cardContent}>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <span className={styles.cardAuthor}>{item.author}</span>
              <p className={styles.cardDesc}>{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      <section className={styles.statsSection}>
        <div className={styles.statsGrid}>
          <div className={styles.statItem}>
            <h3>5M+</h3>
            <p>Prompts Unlocked</p>
          </div>
          <div className={styles.statItem}>
            <h3>120K</h3>
            <p>Community Creators</p>
          </div>
          <div className={styles.statItem}>
            <h3>1.2K</h3>
            <p>Masterpieces Shared</p>
          </div>
        </div>
        <div style={{ marginTop: '50px' }}>
          <p className={styles.subtitle} style={{ marginBottom: '25px' }}>Ready to contribute your own creation?</p>
          <Link href="/explore" style={{
            background: '#FFA600', // Synced with brand orange
            color: '#000',
            padding: '16px 32px',
            borderRadius: '100px',
            textDecoration: 'none',
            fontWeight: '700',
            display: 'inline-block',
            transition: 'all 0.3s'
          }}>
            Unlock More Prompts →
          </Link>
        </div>
      </section>
    </div>
  );
}
