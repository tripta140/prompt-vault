import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import styles from './WorkflowStep.module.css';

export default function WorkflowStep({ number, title, description, animationSrc, reverse }) {
  return (
    <>
      <div className={`${styles.step} ${reverse ? styles.reverse : ''} animate-on-scroll`}>
        <div className={styles.stepVideo}>
          <div className={`${styles.lottieContainer} ${styles.floating}`}>
            <DotLottieReact
              src={animationSrc}
              loop
              autoplay
            />
          </div>
        </div>
        <div className={styles.stepContent}>
          <div className={styles.stepNumber}>0{number}</div>
          <h3 className={styles.stepTitle}>{title}</h3>
          <p className={styles.stepDesc}>{description}</p>
        </div>
      </div>
      {number < 6 && <div className={styles.divider}></div>}
    </>
  );
}
