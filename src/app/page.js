'use client';
import { useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import VideoPlayer from '@/components/VideoPlayer';
import ImageGrid from '@/components/ImageGrid';
import styles from './page.module.css';
import imagesData from '@/data/images.json';
import settingsData from '@/data/settings.json';

export default function HomePage() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    const els = document.querySelectorAll('.animate-on-scroll');
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const featured = useMemo(() => {
    return settingsData.featuredIds.map(id => imagesData.find(img => img.id === id)).filter(Boolean);
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.bgGlow1}></div>
        <div className={styles.bgGlow2}></div>
        <div className={styles.particles}>
          {[...Array(6)].map((_, i) => (
            <div key={i} className={styles.particle}></div>
          ))}
        </div>

        <div className={styles.heroInner}>
          <div className={styles.heroText}>
            <div className={styles.heroLabel}>AI-Powered Prompt Library</div>
            <h1 className={styles.heroHeading}>
              THE ULTIMATE<br />
              <span>PROMPT</span> LIBRARY
            </h1>
            <p className={styles.heroSub}>
              DISCOVER THOUSANDS OF EXPERTLY CRAFTED AI IMAGE PROMPTS. BROWSE OUR CURATED GALLERY, UNLOCK THE EXACT PROMPTS, AND RECREATE STUNNING AI ART IN SECONDS.
            </p>
            <div className={styles.heroBtns}>
              <Link href="/explore" className={styles.btnPrimary}>
                Start Exploring →
              </Link>
              <Link href="/showcase" className={styles.btnOutline}>
                Community Showcase
              </Link>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.heroVideoWrap}>
              <div className={styles.glowAura}></div>
              <div className={`${styles.lottieContainer} ${styles.floating}`}>
                <DotLottieReact
                  src="/animations/homepage-animation.lottie"
                  loop
                  autoplay
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className={styles.statsBar}>
        <div className={styles.statsInner}>
          <div className="animate-on-scroll">
            <div className={styles.statNumber}>10K+</div>
            <div className={styles.statLabel}>AI Prompts</div>
          </div>
          <div className="animate-on-scroll delay-1">
            <div className={styles.statNumber}>50K+</div>
            <div className={styles.statLabel}>Users</div>
          </div>
          <div className="animate-on-scroll delay-2">
            <div className={styles.statNumber}>15+</div>
            <div className={styles.statLabel}>AI Models</div>
          </div>
          <div className="animate-on-scroll delay-3">
            <div className={styles.statNumber}>99%</div>
            <div className={styles.statLabel}>Satisfaction</div>
          </div>
        </div>
      </section>

      {/* Featured Gallery */}
      <section className={styles.featuredSection} ref={sectionRef}>
        <div className={styles.sectionHeader}>
          <div className={styles.sectionLabel}>Curated Collection</div>
          <h2 className={styles.sectionTitle}>Featured Prompts</h2>
        </div>
        <div className={styles.featuredGrid}>
          <ImageGrid images={featured} />
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaBg}></div>
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>Ready to Create?</h2>
          <p className={styles.ctaDesc}>
            Join thousands of creators using PromptCipher to generate incredible AI art. Start for free and get inspired by our community collection.
          </p>
          <div className={styles.heroBtns} style={{ justifyContent: 'center' }}>
            <Link href="/explore" className={styles.btnPrimary}>
              Explore Gallery →
            </Link>
            <Link href="/showcase" className={styles.btnOutline}>
              View Showcase
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
