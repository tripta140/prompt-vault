'use client';
import { useState, useMemo, useEffect } from 'react';
import SearchBar from '@/components/SearchBar';
import FilterDrawer from '@/components/FilterDrawer';
import SortDropdown from '@/components/SortDropdown';
import ImageGrid from '@/components/ImageGrid';
import styles from './page.module.css';

export default function ExplorePage() {
  const [imagesData, setImagesData] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [search, setSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [sortOption, setSortOption] = useState('most_relevant');

  const sortOptions = [
    { value: 'most_relevant', label: 'Most Relevant' },
    { value: 'newest', label: 'Newest' },
    { value: 'most_popular', label: 'Most Popular' },
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' }
  ];

  // Fetch data on mount
  useEffect(() => {
    fetch('/api/images')
      .then(res => res.json())
      .then(data => {
        setImagesData(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load images:', err);
        setLoading(false);
      });
  }, []);

  const categories = useMemo(() => {
    return [...new Set(imagesData.map(img => img.category))].filter(Boolean).sort();
  }, [imagesData]);

  const [displayImages, setDisplayImages] = useState([]);

  useEffect(() => {
    let results = [...imagesData];

    // Filter by Multiple Categories
    if (selectedCategories.length > 0) {
      results = results.filter((img) => selectedCategories.includes(img.category));
    }

    // Pseudo-Sort options that act as filters (Male/Female)
    if (sortOption === 'male') {
      results = results.filter(img => img.gender === 'Male');
    } else if (sortOption === 'female') {
      results = results.filter(img => img.gender === 'Female');
    }

    // Filter by Search and assign a relevance score
    if (search.trim()) {
      const q = search.toLowerCase();
      
      results = results.map(img => {
        let score = 0;
        const titleMatch = img.title.toLowerCase().includes(q);
        const categoryMatch = img.category.toLowerCase().includes(q);
        const promptMatch = img.prompt.toLowerCase().includes(q);
        const genderMatch = img.gender && img.gender.toLowerCase() === q;
        
        if (titleMatch) score += 10;
        if (categoryMatch) score += 5;
        if (promptMatch) score += 1;
        if (genderMatch) score += 5;

        return { ...img, _relevanceScore: score };
      }).filter(img => img._relevanceScore > 0);
    }

    // Sorting - locked in during this effect
    results.sort((a, b) => {
      // 1. Specific Option: Newest
      if (sortOption === 'newest') {
        const dateA = a.dateAdded || 0;
        const dateB = b.dateAdded || 0;
        if (dateB !== dateA) return dateB - dateA;
      }
      
      // 2. Specific Option: Most Relevant (only if searching)
      if (sortOption === 'most_relevant' && search.trim()) {
        const aScore = a._relevanceScore || 0;
        const bScore = b._relevanceScore || 0;
        if (aScore !== bScore) return bScore - aScore; // Highest relevance first
      }
      
      // 3. Global Popularity Tie-breaker (used for Most Popular, Male, Female, and fallbacks)
      // Standard: Likes first, then Clicks (Views)
      const aLikes = a.likes || 0;
      const bLikes = b.likes || 0;
      if (bLikes !== aLikes) return bLikes - aLikes;
      
      const aClicks = a.clicks || 0;
      const bClicks = b.clicks || 0;
      return bClicks - aClicks;
    });

    setDisplayImages(results);
  }, [search, selectedCategories, sortOption, imagesData]);

  return (
    <div className={styles.explorePage}>
      <div className={styles.pageHeader}>
        <div className={styles.pageLabel}>BROWSE & DISCOVER</div>
        <h1 className={styles.pageTitle}><span className={styles.highlight}>Explore</span> AI Prompts</h1>
      </div>

      <div className={styles.controls}>
        <div className={styles.searchWrapper}>
          <SearchBar value={search} onChange={setSearch} placeholder="Search Prompt or Styles" />
        </div>
        <div className={styles.filterBar}>
          <FilterDrawer 
            categories={categories}
            selectedCategories={selectedCategories}
            onApply={setSelectedCategories}
          />
          <div className={styles.countInfo}>
            {loading ? "Loading..." : `${displayImages.length} of ${imagesData.length} prompts`}
          </div>
          <SortDropdown 
            options={sortOptions}
            value={sortOption}
            onChange={setSortOption}
          />
        </div>
      </div>

      <div className={styles.galleryWrap}>
        {loading ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
            Loading prompts...
          </div>
        ) : (
          <ImageGrid images={displayImages} />
        )}
      </div>
    </div>
  );
}
