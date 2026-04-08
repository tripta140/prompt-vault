'use client';
import { useState, useRef, useEffect } from 'react';
import styles from './CategoryFilter.module.css';

export default function CategoryFilter({ active = 'All', onChange, categories = [] }) {
  const displayCategories = categories.length > 0 ? categories : ['All', 'Cinematic', 'Realistic', 'Fantasy', 'Abstract', 'Anime'];
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={styles.container}>
      {/* Desktop View */}
      <div className={styles.filtersDesktop}>
        {displayCategories.map((cat) => (
          <button
            key={cat}
            className={`${styles.pill} ${active === cat ? styles.active : ''}`}
            onClick={() => onChange?.(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Mobile View */}
      <div className={styles.filtersMobile} ref={dropdownRef}>
        <button 
          className={styles.dropdownToggle}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className={styles.activeLabel}>Category: {active}</span>
          <svg className={`${styles.chevron} ${isOpen ? styles.open : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        
        <div className={`${styles.dropdownMenu} ${isOpen ? styles.show : ''}`}>
          {displayCategories.map((cat) => (
            <button
              key={cat}
              className={`${styles.dropdownItem} ${active === cat ? styles.activeItem : ''}`}
              onClick={() => {
                onChange?.(cat);
                setIsOpen(false);
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
