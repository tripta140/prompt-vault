'use client';
import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import styles from './AdGate.module.css';

const TOTAL_SECONDS = 15;
const CIRCUMFERENCE = 2 * Math.PI * 54;

export default function AdGate({ onComplete, onClose }) {
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (secondsLeft <= 0) {
      setCompleted(true);
      return;
    }
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  const handleReveal = useCallback(() => {
    if (completed && onComplete) onComplete();
  }, [completed, onComplete]);

  const progress = ((TOTAL_SECONDS - secondsLeft) / TOTAL_SECONDS) * CIRCUMFERENCE;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close">✕</button>
        <div className={styles.icon}>🔓</div>
        <h2 className={styles.title}>Unlock This Prompt</h2>
        <p className={styles.subtitle}>
          Watch a short ad to reveal the full AI prompt for this image. 
          Support our library for free!
        </p>

        <div className={styles.timerRing}>
          <svg viewBox="0 0 120 120" width="120" height="120">
            <circle className={styles.timerBg} cx="60" cy="60" r="54" />
            <circle
              className={styles.timerProgress}
              cx="60" cy="60" r="54"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={CIRCUMFERENCE - progress}
            />
          </svg>
          <div>
            <div className={styles.timerText}>{secondsLeft}</div>
            <div className={styles.timerLabel}>seconds</div>
          </div>
        </div>

        <button
          className={styles.revealBtn}
          onClick={handleReveal}
          disabled={!completed}
        >
          {completed ? '✨ Reveal Prompt' : `Please wait ${secondsLeft}s...`}
        </button>

        <p className={styles.skipNote}>
          Keep creating amazing AI art — <Link href="/showcase">See Showcase →</Link>
        </p>
      </div>
    </div>
  );
}
