'use client';
import { useState, useEffect } from 'react';
import styles from './FilterDrawer.module.css';

export default function FilterDrawer({ categories, selectedCategories, onApply }) {
  const [isOpen, setIsOpen] = useState(false);
  const [localSelection, setLocalSelection] = useState(selectedCategories || []);

  // Sync when prop changes over time
  useEffect(() => {
    setLocalSelection(selectedCategories);
  }, [selectedCategories]);

  // Prevent background scrolling when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const toggleCategory = (cat) => {
    if (localSelection.includes(cat)) {
      setLocalSelection(localSelection.filter((c) => c !== cat));
    } else {
      setLocalSelection([...localSelection, cat]);
    }
  };

  const clearAll = () => {
    setLocalSelection([]);
  };

  const handleApply = () => {
    onApply(localSelection);
    setIsOpen(false);
  };

  return (
    <div className={styles.filtersContainer}>
      <button 
        className={`${styles.filterBtn} ${selectedCategories.length > 0 ? styles.active : ''}`}
        onClick={() => setIsOpen(true)}
      >
        <svg className={styles.icon} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 6H20M4 12H16M4 18H12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Filters {selectedCategories.length > 0 && `(${selectedCategories.length})`}
      </button>

      <div className={`${styles.overlay} ${isOpen ? styles.show : ''}`} onClick={() => setIsOpen(false)} />

      <div className={`${styles.drawer} ${isOpen ? styles.show : ''}`}>
        <div className={styles.header}>
          <h3 className={styles.title}>Filter Categories</h3>
          <button className={styles.closeBtn} onClick={() => setIsOpen(false)}>
            <svg className={styles.closeIcon} viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div className={styles.content}>
          <div className={styles.categoryGrid}>
            {categories.map((cat) => {
              const isSelected = localSelection.includes(cat);
              return (
                <label key={cat} className={`${styles.categoryLabel} ${isSelected ? styles.selected : ''}`}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={isSelected}
                    onChange={() => toggleCategory(cat)}
                  />
                  {cat}
                </label>
              );
            })}
          </div>
        </div>

        <div className={styles.footer}>
          <button className={styles.clearBtn} onClick={clearAll}>Clear All</button>
          <button className={styles.applyBtn} onClick={handleApply}>Show Results</button>
        </div>
      </div>
    </div>
  );
}
