'use client';
import { useState, useEffect, useRef } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import styles from './UnlockablePrompt.module.css';

export default function UnlockablePrompt({ promptText }) {
  const [status, setStatus] = useState('loading');
  const [countdown, setCountdown] = useState(15);
  const [copied, setCopied] = useState(false);
  const [adBlockDetected, setAdBlockDetected] = useState(false);
  const [showMascotMessage, setShowMascotMessage] = useState(false);
  const adRef = useRef(null);

  const checkAdBlock = async () => {
    // Add a delay to allow the extension to process site-level whitelisting
    await new Promise(resolve => setTimeout(resolve, 300));
    
    let detected = false;
    if (adRef.current) {
      const style = window.getComputedStyle(adRef.current);
      const isHidden = adRef.current.offsetHeight === 0 || 
                       style.display === 'none' || 
                       style.visibility === 'hidden';
      if (isHidden) {
        detected = true;
      }
    }

    if (!detected) {
      try {
        // Ultimate check: Can we actually reach the ad provider?
        await fetch('https://omg10.com', {
          method: 'HEAD',
          mode: 'no-cors',
          cache: 'no-store'
        });
        detected = false;
      } catch (err) {
        detected = true;
      }
    }
    setAdBlockDetected(detected);
  };

  useEffect(() => {
    checkAdBlock();
    setStatus('locked');
  }, [promptText]);

  useEffect(() => {
    const handleFocus = () => {
      if (status === 'unlocking') {
        setShowMascotMessage(true);
        setTimeout(() => setShowMascotMessage(false), 6000);
      }
    };

    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, [status]);

  useEffect(() => {
    let timer;
    if (status === 'unlocking' && countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else if (status === 'unlocking' && countdown === 0) {
      setStatus('unlocked');
    }
    return () => clearInterval(timer);
  }, [status, countdown, promptText]);

  const handleUnlockClick = () => {
    // Open the ad link in a new tab
    window.open('https://omg10.com/4/10821120', '_blank', 'noopener,noreferrer');
    
    setStatus('unlocking');
    setCountdown(15);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(promptText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Copy failed', err);
    }
  };

  const handleGemini = async () => {
    try {
      // First copy text to clipboard
      await navigator.clipboard.writeText(promptText);
      // Then open Gemini in a new tab
      window.open('https://gemini.google.com/app', '_blank', 'noopener,noreferrer');
    } catch (err) {
      console.error('Failed to copy and open Gemini', err);
    }
  };

  if (status === 'loading') return <div className={styles.container} style={{ minHeight: '100px' }}></div>;

  return (
    <div className={styles.container}>
      {status === 'unlocking' ? (
        <div className={styles.unlockingState}>
          <div className={styles.lottieWrapper}>
            {showMascotMessage && (
              <div className={styles.speechBubble}>
                Sponsor verification in progress... please don't close the ad tab yet!
              </div>
            )}
            <div className={styles.lottieBig}>
              <DotLottieReact 
                src="/animations/timer animation.lottie" 
                loop 
                autoplay 
                style={{ width: '100%', height: '100%' }}
              />
            </div>
          </div>
          <button className={`${styles.indigoBtn} ${styles.slideDown}`} disabled>
            Verifying... [{countdown}s]
          </button>
        </div>
      ) : (
        <>
          <p className={`${styles.promptText} ${status !== 'unlocked' ? styles.blurred : ''}`}>
            {promptText}
          </p>
          
          {status === 'locked' && (
            <div className={styles.overlay}>
              <div 
                ref={adRef} 
                className="ad-banner ads ad-placement ad-unit adsbygoogle" 
                style={{ position: 'absolute', width: '1px', height: '1px', top: '-10px', left: '-10px', opacity: 0, pointerEvents: 'none' }}
                aria-hidden="true"
                tabIndex="-1"
              />
              <div className={styles.lockedActions}>
                <button 
                  className={`${styles.indigoBtn} ${adBlockDetected ? styles.adBlockBtn : ''}`} 
                  onClick={!adBlockDetected ? handleUnlockClick : undefined}
                  disabled={adBlockDetected}
                >
                  {adBlockDetected ? 'Please disable AdBlock to unlock this prompt' : 'Unlock (Watch Ad)'}
                </button>
                {adBlockDetected && (
                  <button className={styles.recheckBtn} onClick={checkAdBlock}>
                    🔄 Try Again after disabling
                  </button>
                )}
              </div>
            </div>
          )}

          {status === 'unlocked' && (
            <div className={styles.actions}>
              <button className={`${styles.geminiBtn}`} onClick={handleGemini}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L15.09 8.91L22 12L15.09 15.09L12 22L8.91 15.09L2 12L8.91 8.91L12 2Z" fill="currentColor"/>
                </svg>
                Copy to Gemini
              </button>
              <button className={`${styles.greenBtn} ${copied ? styles.copied : ''}`} onClick={handleCopy}>
                {copied ? '✓ Copied!' : '📋 Copy to Clipboard'}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
