'use client';
import { useState } from 'react';
import styles from './FAQAccordion.module.css';

export default function FAQAccordion({ items = [] }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className={styles.faqList}>
      {items.map((item, i) => (
        <div key={i} className={`${styles.faqItem} ${openIndex === i ? styles.open : ''}`}>
          <button
            className={styles.faqQuestion}
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
          >
            <span>{item.question}</span>
            <span className={styles.faqArrow}>▾</span>
          </button>
          <div className={styles.faqAnswer}>
            <div className={styles.faqAnswerInner}>{item.answer}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
