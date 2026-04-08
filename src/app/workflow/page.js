'use client';
import { useEffect } from 'react';
import WorkflowStep from '@/components/WorkflowStep';
import styles from './page.module.css';

const steps = [
  {
    number: 1,
    title: 'Select Your Vibe',
    description: 'Browse our gallery and click on the art that inspires you. From cinematic scenes to anime warriors — find your perfect style.',
    animationSrc: '/animations/1.lottie',
  },
  {
    number: 2,
    title: 'Watch & Reveal',
    description: "Click the 'Unlock' button. A 15-second ad plays, and then the full AI prompt is revealed to you.",
    animationSrc: '/animations/2.lottie',
  },
  {
    number: 3,
    title: 'Copy the Prompt',
    description: 'Copy the high-engineered prompt to your clipboard with a single click. Every prompt is optimized for maximum quality.',
    animationSrc: '/animations/3.lottie',
  },
  {
    number: 4,
    title: 'Head to Gemini',
    description: 'Open Google Gemini (or your favorite AI image generator like Midjourney, DALL-E, or Stable Diffusion).',
    animationSrc: '/animations/4.lottie',
  },
  {
    number: 5,
    title: 'Apply the Magic',
    description: 'Paste the prompt and hit enter. Let the AI do its magic — watch as your vision comes to life pixel by pixel.',
    animationSrc: '/animations/5.lottie',
  },
  {
    number: 6,
    title: 'Get Your Masterpiece',
    description: 'Within seconds, see your photo transformed into a stunning work of art. Download it, share it, or create even more!',
    animationSrc: '/animations/6.lottie',
  },
];

export default function WorkflowPage() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.15 }
    );
    const els = document.querySelectorAll('.animate-on-scroll');
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.workflowPage}>
      <div className={styles.pageHeader}>
        <div className={styles.pageLabel}>How It Works</div>
        <h1 className={styles.pageTitle}>Your Creative Workflow</h1>
        <p className={styles.pageSub}>
          Six simple steps from inspiration to masterpiece. Here's how PromptCipher transforms your creative process.
        </p>
      </div>

      <div className={styles.stepsContainer}>
        {steps.map((step) => (
          <WorkflowStep
            key={step.number}
            number={step.number}
            title={step.title}
            description={step.description}
            animationSrc={step.animationSrc}
            reverse={step.number % 2 === 0}
          />
        ))}
      </div>
    </div>
  );
}
