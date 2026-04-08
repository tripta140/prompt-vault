'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import styles from './ImageGrid.module.css';

function ImageCard({ image, index }) {
  const [likes, setLikes] = useState(image.likes || 0);
  const [hasLiked, setHasLiked] = useState(false);

  const handleLike = async (e) => {
    e.preventDefault(); // Prevent navigating to /prompt/[id]
    if (hasLiked) return; // Prevent multiple likes

    // Optimistic UI update
    setLikes(prev => prev + 1);
    setHasLiked(true);

    try {
      await fetch('/api/interact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: image.id, action: 'like' })
      });
    } catch (err) {
      console.error('Failed to like image:', err);
      // Revert if failed
      setLikes(prev => prev - 1);
      setHasLiked(false);
    }
  };

  return (
    <Link
      href={`/prompt/${image.id}`}
      className={`${styles.card} animate-on-scroll delay-${(index % 5) + 1}`}
    >
      <img
        src={image.imageUrl}
        alt={image.title}
        className={styles.cardImage}
        loading="lazy"
      />
      <div className={styles.lockBadge}>
        {image.unlocked ? '✨' : '🔒'}
      </div>
      <button className={`${styles.loveBtn} ${hasLiked ? styles.loved : ''}`} onClick={handleLike}>
        <svg className={styles.loveIcon} viewBox="0 0 24 24" fill={hasLiked ? "currentColor" : "none"} xmlns="http://www.w3.org/2000/svg">
          <path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.27 2 8.5C2 5.41 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.08C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.41 22 8.5C22 12.27 18.6 15.36 13.45 20.03L12 21.35Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span className={styles.loveCount}>{likes}</span>
      </button>
      <div className={styles.cardOverlay}>
        <div className={styles.cardTitle}>{image.title}</div>
        <div className={styles.cardCategory}>{image.category}</div>
      </div>
    </Link>
  );
}

export default function ImageGrid({ images = [] }) {
  const gridRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = gridRef.current?.querySelectorAll('.animate-on-scroll');
    cards?.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [images]);

  if (images.length === 0) {
    return (
      <div className={styles.grid}>
        <div className={styles.empty}>No images found. Try a different category!</div>
      </div>
    );
  }

  return (
    <div className={styles.grid} ref={gridRef}>
      {images.map((image, index) => (
        <ImageCard key={image.id} image={image} index={index} />
      ))}
    </div>
  );
}
