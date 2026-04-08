'use client';
import { useState, use, useEffect } from 'react';
import Link from 'next/link';
import UnlockablePrompt from '@/components/UnlockablePrompt';
import styles from './page.module.css';
import imagesData from '@/data/images.json';

export default function PromptDetailPage({ params }) {
  const { id } = use(params);
  const image = imagesData.find((img) => img.id === id);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (image) {
      // Track view/click
      fetch('/api/interact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: image.id, action: 'click' })
      }).catch(console.error);
    }
  }, [image]);

  if (!image) {
    return (
      <div className={styles.promptPage}>
        <div className={styles.notFound}>
          <p>Image not found.</p>
          <Link href="/explore" className={styles.backLink}>← Back to Explore</Link>
        </div>
      </div>
    );
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(image.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Copy failed', err);
    }
  };

  return (
    <div className={styles.promptPage}>
      <Link href="/explore" className={styles.backLink}>
        ← Back to Gallery
      </Link>

      <div className={styles.content}>
        <div className={styles.imageSection}>
          <img src={image.imageUrl} alt={image.title} className={styles.mainImage} />
        </div>

        <div className={styles.detailSection}>
          <h1 className={styles.imageTitle}>{image.title}</h1>

          <div className={styles.metaGrid}>
            <div className={styles.metaItem}>
              <div className={styles.metaLabel}>Category</div>
              <div className={styles.metaValue}>{image.category}</div>
            </div>
            <div className={styles.metaItem}>
              <div className={styles.metaLabel}>Aspect Ratio</div>
              <div className={styles.metaValue}>{image.aspectRatio}</div>
            </div>
          </div>

          <div className={styles.promptSection}>
            <div className={styles.promptLabel}>✦ AI Prompt</div>
            <UnlockablePrompt promptText={image.prompt} />
          </div>
        </div>
      </div>
    </div>
  );
}
