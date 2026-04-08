'use client';
import { useState, useEffect } from 'react';
import styles from './page.module.css';

const ADMIN_PASSWORD = 'promptvault2024';

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [images, setImages] = useState([]);
  const [success, setSuccess] = useState('');

  // Form state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Cinematic');
  const [aspectRatio, setAspectRatio] = useState('Portrait');
  const [imageUrl, setImageUrl] = useState('');
  const [prompt, setPrompt] = useState('');

  useEffect(() => {
    if (authenticated) loadImages();
  }, [authenticated]);

  const loadImages = async () => {
    try {
      const res = await fetch('/api/images');
      const data = await res.json();
      setImages(data);
    } catch (err) {
      console.error('Failed to load images', err);
    }
  };

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Incorrect password. Try again.');
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!title || !imageUrl || !prompt) return;

    try {
      const res = await fetch('/api/images', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          category,
          aspectRatio,
          imageUrl,
          prompt,
        }),
      });
      if (res.ok) {
        setSuccess('✓ Image uploaded successfully!');
        setTitle('');
        setImageUrl('');
        setPrompt('');
        loadImages();
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      console.error('Upload failed', err);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this?')) return;
    try {
      await fetch(`/api/images?id=${id}`, { method: 'DELETE' });
      loadImages();
    } catch (err) {
      console.error('Delete failed', err);
    }
  };

  if (!authenticated) {
    return (
      <div className={styles.adminPage}>
        <div className={styles.loginGate}>
          <h1 className={styles.loginTitle}>🔐 Admin Access</h1>
          <p className={styles.loginSub}>Enter the admin password to continue.</p>
          <input
            type="password"
            className={styles.loginInput}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
            placeholder="Enter password..."
          />
          <button className={styles.loginBtn} onClick={handleLogin}>
            Authenticate
          </button>
          {loginError && <p className={styles.loginError}>{loginError}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className={styles.adminPage}>
      <div className={styles.dashHeader}>
        <h1 className={styles.dashTitle}>Admin Dashboard</h1>
        <span className={styles.dashBadge}>Private</span>
      </div>

      {/* Upload Form */}
      <div className={styles.uploadSection}>
        <h2 className={styles.sectionTitle}>Upload New Image</h2>
        <form onSubmit={handleUpload}>
          <div className={styles.formGrid}>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Image Title</label>
              <input
                className={styles.formInput}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Cyberpunk City Night"
                required
              />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Category</label>
              <select className={styles.formSelect} value={category} onChange={(e) => setCategory(e.target.value)}>
                <option>Cinematic</option>
                <option>Realistic</option>
                <option>Fantasy</option>
                <option>Abstract</option>
                <option>Anime</option>
              </select>
            </div>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Image URL</label>
              <input
                className={styles.formInput}
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://example.com/image.jpg"
                required
              />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Aspect Ratio</label>
              <select className={styles.formSelect} value={aspectRatio} onChange={(e) => setAspectRatio(e.target.value)}>
                <option>Portrait</option>
                <option>Landscape</option>
                <option>Square</option>
              </select>
            </div>
            <div className={`${styles.formGroup} ${styles.formGroupFull}`}>
              <label className={styles.formLabel}>AI Prompt</label>
              <textarea
                className={styles.formTextarea}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="The full AI prompt used to generate this image..."
                required
              />
            </div>
          </div>
          <button type="submit" className={styles.uploadBtn}>
            📤 Upload Image
          </button>
          {success && <p className={styles.successMsg}>{success}</p>}
        </form>
      </div>

      {/* Content List */}
      <div className={styles.contentSection}>
        <h2 className={styles.sectionTitle}>Uploaded Content ({images.length})</h2>
        {images.map((img) => (
          <div key={img.id} className={styles.contentItem}>
            <img src={img.imageUrl} alt={img.title} className={styles.contentThumb} />
            <div className={styles.contentInfo}>
              <div className={styles.contentName}>{img.title}</div>
              <div className={styles.contentMeta}>{img.category} · {img.aspectRatio}</div>
            </div>
            <button className={styles.deleteBtn} onClick={() => handleDelete(img.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
