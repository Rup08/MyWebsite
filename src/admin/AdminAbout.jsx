import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import './admin.css';

const AdminAbout = () => {
  const [loading, setLoading] = useState(true);
  const [savingBio, setSavingBio] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  // Bio state
  const [leadText, setLeadText] = useState('');
  const [bioInput, setBioInput] = useState('');
  const [stats, setStats] = useState([]);

  // Timeline state
  const [timelineItems, setTimelineItems] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [years, setYears] = useState('');
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [displayOrder, setDisplayOrder] = useState(0);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // 1. Fetch bio
      const { data: bioData, error: bioError } = await supabase
        .from('about_section')
        .select('*')
        .eq('id', 1)
        .single();
      
      if (bioError) throw bioError;
      if (bioData) {
        setLeadText(bioData.lead_text || '');
        setBioInput((bioData.bio_paragraphs || []).join('\n\n'));
        setStats(bioData.stats || []);
      }

      // 2. Fetch timeline
      const { data: timelineData, error: timelineError } = await supabase
        .from('about_timeline')
        .select('*')
        .order('display_order', { ascending: true });

      if (timelineError) throw timelineError;
      setTimelineItems(timelineData || []);

    } catch (err) {
      console.error('Error fetching About data:', err);
      setError('Failed to fetch data.');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveBio = async (e) => {
    e.preventDefault();
    setSavingBio(true);
    setSuccess(false);
    setError('');

    const paragraphs = bioInput
      .split('\n\n')
      .map(p => p.trim())
      .filter(p => p.length > 0);

    try {
      const { error: updateError } = await supabase
        .from('about_section')
        .upsert({
          id: 1,
          lead_text: leadText,
          bio_paragraphs: paragraphs,
          stats: stats
        });

      if (updateError) throw updateError;
      setSuccess(true);
    } catch (err) {
      console.error('Error saving about section bio:', err);
      setError('Failed to save bio settings.');
    } finally {
      setSavingBio(false);
    }
  };

  const handleStatChange = (index, field, value) => {
    const updatedStats = [...stats];
    updatedStats[index] = { ...updatedStats[index], [field]: value };
    setStats(updatedStats);
  };

  // Timeline CRUD
  const handleOpenAddModal = () => {
    setEditingItem(null);
    setYears('');
    setTitle('');
    setSubtitle('');
    setDisplayOrder(timelineItems.length + 1);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (item) => {
    setEditingItem(item);
    setYears(item.years);
    setTitle(item.title);
    setSubtitle(item.subtitle);
    setDisplayOrder(item.display_order);
    setIsModalOpen(true);
  };

  const handleSaveTimelineItem = async (e) => {
    e.preventDefault();
    setError('');

    const itemData = {
      years,
      title,
      subtitle,
      display_order: parseInt(displayOrder, 10)
    };

    try {
      if (editingItem) {
        // Update
        const { error: updateError } = await supabase
          .from('about_timeline')
          .update(itemData)
          .eq('id', editingItem.id);
        
        if (updateError) throw updateError;
      } else {
        // Create
        const { error: insertError } = await supabase
          .from('about_timeline')
          .insert([itemData]);
        
        if (insertError) throw insertError;
      }

      setIsModalOpen(false);
      setSuccess(true);
      fetchData(); // Reload list
    } catch (err) {
      console.error('Error saving timeline item:', err);
      setError('Failed to save timeline item.');
    }
  };

  const handleDeleteTimelineItem = async (id) => {
    if (!window.confirm('Are you sure you want to delete this timeline item?')) return;
    setError('');

    try {
      const { error: deleteError } = await supabase
        .from('about_timeline')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;
      setSuccess(true);
      fetchData(); // Reload
    } catch (err) {
      console.error('Error deleting timeline item:', err);
      setError('Failed to delete timeline item.');
    }
  };

  if (loading) {
    return (
      <div className="admin-loader-container">
        <div className="admin-spinner"></div>
        <p>Loading About section details...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h2>About Section & Timeline</h2>
          <p>Update biography, stats, and the academic journey timeline</p>
        </div>
      </div>

      {success && (
        <div className="admin-success-banner">
          <span>✓ Changes saved successfully!</span>
          <button onClick={() => setSuccess(false)}>×</button>
        </div>
      )}

      {error && (
        <div className="admin-error-msg" style={{ marginBottom: '20px', textAlign: 'left' }}>
          Error: {error}
        </div>
      )}

      <div className="admin-card">
        <h3 className="admin-card-title">Biography Details</h3>
        <form onSubmit={handleSaveBio}>
          <div className="admin-form-group">
            <label>Lead Headline Text</label>
            <input
              type="text"
              className="admin-input"
              value={leadText}
              onChange={(e) => setLeadText(e.target.value)}
              required
            />
          </div>

          <div className="admin-form-group">
            <label>Biography Paragraphs (Separate paragraphs with double Enter)</label>
            <textarea
              className="admin-textarea"
              style={{ minHeight: '180px' }}
              value={bioInput}
              onChange={(e) => setBioInput(e.target.value)}
              required
            />
          </div>

          <h4 style={{ margin: '24px 0 12px 0', fontSize: '1rem', textTransform: 'uppercase', color: 'var(--admin-text-muted)' }}>Stats Grid (3 boxes)</h4>
          <div className="admin-row" style={{ marginBottom: '24px' }}>
            {stats.map((stat, i) => (
              <div key={i} className="admin-card" style={{ padding: '16px', background: 'rgba(255,255,255,0.02)' }}>
                <div className="admin-form-group" style={{ marginBottom: '12px' }}>
                  <label>Stat Number/Key (e.g. AI/ML)</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={stat.number}
                    onChange={(e) => handleStatChange(i, 'number', e.target.value)}
                    required
                  />
                </div>
                <div className="admin-form-group" style={{ marginBottom: 0 }}>
                  <label>Stat Label (e.g. Engineering)</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={stat.label}
                    onChange={(e) => handleStatChange(i, 'label', e.target.value)}
                    required
                  />
                </div>
              </div>
            ))}
          </div>

          <button type="submit" className="admin-btn" disabled={savingBio}>
            {savingBio ? 'Saving Bio...' : 'Save Biography & Stats'}
          </button>
        </form>
      </div>

      <div className="admin-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid var(--admin-border)', paddingBottom: '12px' }}>
          <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 600 }}>Academic Journey Timeline</h3>
          <button className="admin-btn" style={{ padding: '8px 16px', fontSize: '0.9rem' }} onClick={handleOpenAddModal}>
            + Add Journey Node
          </button>
        </div>

        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Years</th>
                <th>Title / Certificate</th>
                <th>Institution</th>
                <th>Order</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {timelineItems.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', color: 'var(--admin-text-muted)' }}>
                    No timeline nodes found. Click "+ Add Journey Node" to create one.
                  </td>
                </tr>
              ) : (
                timelineItems.map((item) => (
                  <tr key={item.id}>
                    <td style={{ fontWeight: '600' }}>{item.years}</td>
                    <td>{item.title}</td>
                    <td>{item.subtitle}</td>
                    <td>{item.display_order}</td>
                    <td className="admin-actions">
                      <button className="admin-action-btn admin-action-edit" onClick={() => handleOpenEditModal(item)} title="Edit">
                        ✏️
                      </button>
                      <button className="admin-action-btn admin-action-delete" onClick={() => handleDeleteTimelineItem(item.id)} title="Delete">
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Dialog for Adding/Editing Timeline Item */}
      {isModalOpen && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h3>{editingItem ? 'Edit Journey Node' : 'Add Journey Node'}</h3>
              <button className="admin-modal-close" onClick={() => setIsModalOpen(false)}>×</button>
            </div>
            <form onSubmit={handleSaveTimelineItem}>
              <div className="admin-modal-body">
                <div className="admin-form-group">
                  <label>Years (e.g. 2023-2025)</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={years}
                    onChange={(e) => setYears(e.target.value)}
                    required
                  />
                </div>
                <div className="admin-form-group">
                  <label>Title (e.g. Master of Computer Applications)</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>
                <div className="admin-form-group">
                  <label>Institution / Subtitle (e.g. Adamas University)</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={subtitle}
                    onChange={(e) => setSubtitle(e.target.value)}
                    required
                  />
                </div>
                <div className="admin-form-group">
                  <label>Display Order (Lower values show first)</label>
                  <input
                    type="number"
                    className="admin-input"
                    value={displayOrder}
                    onChange={(e) => setDisplayOrder(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="admin-modal-footer">
                <button type="button" className="admin-btn admin-btn-secondary" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="admin-btn">
                  {editingItem ? 'Save Changes' : 'Add Node'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminAbout;
