'use client';
import { useState, useMemo, useEffect } from 'react';
import styles from './page.module.css';

export default function AdminPage() {
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('prompts'); // 'prompts', 'edit_prompts', 'showcase', 'featured'
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState('');

  // Form States
  const [selectedEditId, setSelectedEditId] = useState('');
  const [promptForm, setPromptForm] = useState({ title: '', category: '', newCategory: '', aspectRatio: 'Portrait', gender: 'Unknown', imageUrl: '', prompt: '' });
  const [showcaseForm, setShowcaseForm] = useState({ title: '', author: '', description: '', image: '' });
  const [featuredIds, setFeaturedIds] = useState([]);
  
  const [imagesData, setImagesData] = useState([]);

  useEffect(() => {
    if (isAuthenticated) {
      fetch('/api/images')
        .then(res => res.json())
        .then(data => setImagesData(data))
        .catch(console.error);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (selectedEditId) {
      const promptToEdit = imagesData.find(img => img.id === selectedEditId);
      if (promptToEdit) {
        setPromptForm({ ...promptToEdit, newCategory: '' });
      }
    }
  }, [selectedEditId, imagesData]);

  const existingCategories = useMemo(() => {
    return [...new Set(imagesData.map(img => img.category))].filter(Boolean).sort();
  }, [imagesData]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'promptcopykor') {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Invalid Private Key');
    }
  };

  const resetForm = () => {
    setPromptForm({ title: '', category: '', newCategory: '', aspectRatio: 'Portrait', gender: 'Unknown', imageUrl: '', prompt: '' });
    setShowcaseForm({ title: '', author: '', description: '', image: '' });
  };

  const handleAction = async (action, payload) => {
    setIsSubmitting(true);
    setSuccess('');
    setError('');
    try {
      const response = await fetch('/api/admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password, action, file: null, payload }) // File logic removed for Cloudinary
      });
      const data = await response.json();
      if (data.success) {
        setSuccess('Successfully updated database!');
        if (action === 'upload') {
          setImagesData([...imagesData, data.image]);
          resetForm();
        } else if (action === 'edit_prompt') {
          setImagesData(imagesData.map(img => img.id === data.image.id ? data.image : img));
          // Don't reset form fully so they stay on the edit screen, but show success.
        } else {
          resetForm();
        }
      } else {
        setError(data.error || 'Action failed');
      }
    } catch (err) {
      setError('Connection error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleFeatured = (id) => {
    setFeaturedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  if (!isAuthenticated) {
    return (
      <div className={styles.adminPage}>
        <div className={styles.loginCard}>
          <h1 className={styles.title}>Admin Access</h1>
          <form onSubmit={handleLogin}>
            <input type="password" className={styles.input} value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Private Key" required />
            {error && <div className={`${styles.message} ${styles.error}`}>{error}</div>}
            <button type="submit" className={styles.button}>Secure Login</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.adminPage}>
      <div className={styles.dashboard}>
        <div className={styles.tabs}>
          <button className={`${styles.tabBtn} ${activeTab === 'prompts' ? styles.activeTab : ''}`} onClick={() => { setActiveTab('prompts'); setSelectedEditId(''); resetForm(); }}>Add Prompt</button>
          <button className={`${styles.tabBtn} ${activeTab === 'edit_prompts' ? styles.activeTab : ''}`} onClick={() => { setActiveTab('edit_prompts'); setSelectedEditId(''); resetForm(); }}>Edit Prompts</button>
          <button className={`${styles.tabBtn} ${activeTab === 'showcase' ? styles.activeTab : ''}`} onClick={() => { setActiveTab('showcase'); }}>Showcase</button>
          <button className={`${styles.tabBtn} ${activeTab === 'featured' ? styles.activeTab : ''}`} onClick={() => { setActiveTab('featured'); }}>Featured</button>
        </div>

        {activeTab === 'prompts' && (
          <form onSubmit={(e) => { e.preventDefault(); handleAction('upload', { ...promptForm, category: promptForm.newCategory || promptForm.category }); }}>
            <h2 className={styles.label}>Add New Prompt</h2>
            <input type="text" placeholder="Title" className={styles.input} value={promptForm.title} onChange={e=>setPromptForm({...promptForm, title: e.target.value})} required />
            
            <div className={styles.grid}>
              <select className={styles.select} value={promptForm.gender || 'Unknown'} onChange={e=>setPromptForm({...promptForm, gender: e.target.value})}>
                <option value="Unknown">Gender (Optional)</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
              <select className={styles.select} value={promptForm.category} onChange={e=>setPromptForm({...promptForm, category: e.target.value})}>
                <option value="">Category...</option>
                {existingCategories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <input type="text" placeholder="New Category" className={styles.input} value={promptForm.newCategory} onChange={e=>setPromptForm({...promptForm, newCategory: e.target.value})} />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Cloudinary Image Link (URL)</label>
              <input type="url" placeholder="https://res.cloudinary.com/..." className={styles.input} value={promptForm.imageUrl} onChange={e=>setPromptForm({...promptForm, imageUrl: e.target.value})} required />
              <p className={styles.subtitle} style={{fontSize: '0.85rem', marginTop: '10px', color: '#888'}}>
                Upload your image to Cloudinary, copy the link, and paste it here.
              </p>
            </div>

            <textarea placeholder="AI Prompt" className={styles.textarea} value={promptForm.prompt} onChange={e=>setPromptForm({...promptForm, prompt: e.target.value})} required />
            
            <button type="submit" className={styles.button} disabled={isSubmitting}>{isSubmitting ? 'Publishing...' : 'Publish Prompt'}</button>
          </form>
        )}

        {activeTab === 'edit_prompts' && (
          <div>
            <h2 className={styles.label}>Select Prompt to Edit</h2>
            <select 
              className={styles.select} 
              style={{ width: '100%', marginBottom: '20px', padding: '12px' }}
              value={selectedEditId} 
              onChange={e => setSelectedEditId(e.target.value)}
            >
              <option value="">-- Choose a prompt --</option>
              {imagesData.map(img => (
                <option key={img.id} value={img.id}>{img.id} - {img.title} ({img.category})</option>
              ))}
            </select>

            {selectedEditId && (
              <form onSubmit={(e) => { e.preventDefault(); handleAction('edit_prompt', { ...promptForm, category: promptForm.newCategory || promptForm.category }); }}>
                <h2 className={styles.label}>Edit Prompt Details</h2>
                <input type="text" placeholder="Title" className={styles.input} value={promptForm.title} onChange={e=>setPromptForm({...promptForm, title: e.target.value})} required />
                
                <div className={styles.grid}>
                  <select className={styles.select} value={promptForm.gender || 'Unknown'} onChange={e=>setPromptForm({...promptForm, gender: e.target.value})}>
                    <option value="Unknown">Gender (Optional)</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                  <select className={styles.select} value={promptForm.category} onChange={e=>setPromptForm({...promptForm, category: e.target.value})}>
                    <option value="">Category...</option>
                    {existingCategories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <input type="text" placeholder="New Category" className={styles.input} value={promptForm.newCategory} onChange={e=>setPromptForm({...promptForm, newCategory: e.target.value})} />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Cloudinary Image Link (URL)</label>
                  <input type="url" placeholder="https://res.cloudinary.com/..." className={styles.input} value={promptForm.imageUrl} onChange={e=>setPromptForm({...promptForm, imageUrl: e.target.value})} required />
                  <img src={promptForm.imageUrl} alt="preview" style={{width: '100px', height: '100px', objectFit: 'cover', marginTop: '10px', borderRadius: '8px'}} onError={(e) => e.target.style.display = 'none'} onLoad={(e) => e.target.style.display = 'block'} />
                </div>

                <textarea placeholder="AI Prompt" className={styles.textarea} value={promptForm.prompt} onChange={e=>setPromptForm({...promptForm, prompt: e.target.value})} required />
                
                <button type="submit" className={styles.button} disabled={isSubmitting}>{isSubmitting ? 'Saving...' : 'Save Changes'}</button>
              </form>
            )}
          </div>
        )}

        {activeTab === 'showcase' && (
          <form onSubmit={(e) => { e.preventDefault(); handleAction('upload_showcase', showcaseForm); }}>
            <h2 className={styles.label}>Add to Showcase</h2>
            <input type="text" placeholder="Title" className={styles.input} value={showcaseForm.title} onChange={e=>setShowcaseForm({...showcaseForm, title: e.target.value})} required />
            <input type="text" placeholder="Author (e.g. @username)" className={styles.input} value={showcaseForm.author} onChange={e=>setShowcaseForm({...showcaseForm, author: e.target.value})} required />
            
            <div className={styles.formGroup}>
              <label className={styles.label}>Cloudinary Image Link (URL)</label>
              <input type="url" placeholder="https://res.cloudinary.com/..." className={styles.input} value={showcaseForm.image} onChange={e=>setShowcaseForm({...showcaseForm, image: e.target.value})} required />
            </div>

            <textarea placeholder="Description" className={styles.textarea} value={showcaseForm.description} onChange={e=>setShowcaseForm({...showcaseForm, description: e.target.value})} required />
            
            <button type="submit" className={styles.button} disabled={isSubmitting}>Add to Showcase</button>
          </form>
        )}

        {activeTab === 'featured' && (
          <div>
            <h2 className={styles.label}>Select Featured Prompts (Min 6 recommended)</h2>
            <div className={styles.featuredSelector}>
              {imagesData.map(img => (
                <div key={img.id} className={`${styles.selectableItem} ${featuredIds.includes(img.id) ? styles.selected : ''}`} onClick={() => toggleFeatured(img.id)}>
                  <img src={img.imageUrl} alt="" />
                  <p>{img.title}</p>
                </div>
              ))}
            </div>
            <button className={styles.button} onClick={() => handleAction('update_featured', { featuredIds })} disabled={isSubmitting}>Save Featured Selection</button>
          </div>
        )}

        {success && <div className={`${styles.message} ${styles.success}`}>{success}</div>}
        {error && <div className={`${styles.message} ${styles.error}`}>{error}</div>}
      </div>
    </div>
  );
}
