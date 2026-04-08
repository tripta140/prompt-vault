'use client';
import styles from './VideoPlayer.module.css';

export default function VideoPlayer({ src, glow = false, floating = false, className = '' }) {
  return (
    <div className={`${styles.videoContainer} ${floating ? styles.floating : ''} ${className}`}>
      {glow && <div className={styles.glowAura}></div>}
      <video autoPlay loop muted playsInline>
        <source src={src} type="video/mp4" />
      </video>
    </div>
  );
}
