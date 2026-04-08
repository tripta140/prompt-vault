'use client';
import { useState } from 'react';
import styles from './page.module.css';

export default function GeneratePage() {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      // Using Pollinations.ai — free, no API key needed
      const encoded = encodeURIComponent(prompt.trim());
      const imageUrl = `https://image.pollinations.ai/prompt/${encoded}?width=1024&height=1024&nologo=true`;

      // Pre-load the image
      const img = new Image();
      img.onload = () => {
        setResult(imageUrl);
        setLoading(false);
      };
      img.onerror = () => {
        setError('Failed to generate image. Please try again.');
        setLoading(false);
      };
      img.src = imageUrl;
    } catch (err) {
      setError('Something went wrong. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className={styles.generatePage}>
      <div className={styles.pageHeader}>
        <span className={styles.proBadge}>✦ Pro Feature</span>
        <div className={styles.pageLabel}>AI Studio</div>
        <h1 className={styles.pageTitle}>Generate Images</h1>
        <p className={styles.pageSub}>
          Enter your prompt and watch AI bring your imagination to life.
        </p>
      </div>

      <div className={styles.form}>
        <textarea
          className={styles.textArea}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe the image you want to create... e.g., A cyberpunk cat wearing neon armor in a futuristic Tokyo alley, rain-soaked streets, volumetric lighting, 8k"
        />
        <button
          className={styles.generateBtn}
          onClick={handleGenerate}
          disabled={loading || !prompt.trim()}
        >
          {loading ? 'Generating...' : '✨ Generate Image'}
        </button>
      </div>

      {loading && (
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p className={styles.loadingText}>Creating your masterpiece...</p>
        </div>
      )}

      {error && <p className={styles.errorText}>{error}</p>}

      {result && (
        <div className={styles.resultSection}>
          <div className={styles.resultLabel}>Your Generated Image</div>
          <img src={result} alt="AI Generated" className={styles.resultImage} />
        </div>
      )}
    </div>
  );
}
