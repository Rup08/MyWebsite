import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import './admin.css';

const AdminSkills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  // Form modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [categoryName, setCategoryName] = useState('');
  const [tags, setTags] = useState([]);
  const [newTagInput, setNewTagInput] = useState('');
  const [displayOrder, setDisplayOrder] = useState(0);

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      setLoading(true);
      const { data, error: fetchError } = await supabase
        .from('skills')
        .select('*')
        .order('display_order', { ascending: true });

      if (fetchError) throw fetchError;
      setSkills(data || []);
    } catch (err) {
      console.error('Error fetching skills:', err);
      setError('Failed to load skills.');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAddModal = () => {
    setEditingSkill(null);
    setCategoryName('');
    setTags([]);
    setNewTagInput('');
    setDisplayOrder(skills.length + 1);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (skill) => {
    setEditingSkill(skill);
    setCategoryName(skill.category_name);
    setTags(skill.tags || []);
    setNewTagInput('');
    setDisplayOrder(skill.display_order);
    setIsModalOpen(true);
  };

  const handleAddTag = (e) => {
    e.preventDefault();
    const tag = newTagInput.trim();
    if (tag && !tags.includes(tag)) {
      setTags([...tags, tag]);
      setNewTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  const handleSaveSkill = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    const skillData = {
      category_name: categoryName,
      tags,
      display_order: parseInt(displayOrder, 10)
    };

    try {
      if (editingSkill) {
        // Update
        const { error: updateError } = await supabase
          .from('skills')
          .update(skillData)
          .eq('id', editingSkill.id);

        if (updateError) throw updateError;
      } else {
        // Create
        const { error: insertError } = await supabase
          .from('skills')
          .insert([skillData]);

        if (insertError) throw insertError;
      }

      setIsModalOpen(false);
      setSuccess(true);
      fetchSkills();
    } catch (err) {
      console.error('Error saving skill category:', err);
      setError('Failed to save skill details.');
    }
  };

  const handleDeleteSkill = async (id) => {
    if (!window.confirm('Are you sure you want to delete this skill category?')) return;
    setError('');
    setSuccess(false);

    try {
      const { error: deleteError } = await supabase
        .from('skills')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;
      setSuccess(true);
      fetchSkills();
    } catch (err) {
      console.error('Error deleting skill category:', err);
      setError('Failed to delete skill category.');
    }
  };

  if (loading) {
    return (
      <div className="admin-loader-container">
        <div className="admin-spinner"></div>
        <p>Loading skills setup...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h2>Technical Arsenal (Skills)</h2>
          <p>Group your skills into categories and manage their technologies</p>
        </div>
        <button className="admin-btn" onClick={handleOpenAddModal}>
          + Add Skill Category
        </button>
      </div>

      {success && (
        <div className="admin-success-banner">
          <span>✓ Skills section updated successfully!</span>
          <button onClick={() => setSuccess(false)}>×</button>
        </div>
      )}

      {error && (
        <div className="admin-error-msg" style={{ marginBottom: '20px', textAlign: 'left' }}>
          Error: {error}
        </div>
      )}

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Category Name</th>
              <th>Skills / Tags</th>
              <th style={{ width: '80px' }}>Order</th>
              <th style={{ width: '100px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {skills.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center', color: 'var(--admin-text-muted)' }}>
                  No skill categories found. Click "+ Add Skill Category" to create one.
                </td>
              </tr>
            ) : (
              skills.map((skill) => (
                <tr key={skill.id}>
                  <td style={{ fontWeight: '600', width: '250px' }}>{skill.category_name}</td>
                  <td>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {(skill.tags || []).map((tag, i) => (
                        <span key={i} className="admin-tag" style={{ background: 'rgba(139, 92, 246, 0.08)', color: '#c084fc', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td>{skill.display_order}</td>
                  <td className="admin-actions">
                    <button className="admin-action-btn admin-action-edit" onClick={() => handleOpenEditModal(skill)} title="Edit">
                      ✏️
                    </button>
                    <button className="admin-action-btn admin-action-delete" onClick={() => handleDeleteSkill(skill.id)} title="Delete">
                      🗑️
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Skills Form Modal */}
      {isModalOpen && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h3>{editingSkill ? 'Edit Skill Category' : 'Add Skill Category'}</h3>
              <button className="admin-modal-close" onClick={() => setIsModalOpen(false)}>×</button>
            </div>
            <form onSubmit={handleSaveSkill}>
              <div className="admin-modal-body">
                <div className="admin-form-group">
                  <label>Category Name (e.g. Machine Learning & AI)</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={categoryName}
                    onChange={(e) => setCategoryName(e.target.value)}
                    required
                  />
                </div>

                <div className="admin-form-group">
                  <label>Skills / Tags</label>
                  <div className="admin-tags-container">
                    {tags.length === 0 ? (
                      <span style={{ color: 'var(--admin-text-muted)', fontSize: '0.9rem', paddingLeft: '8px' }}>
                        No tags added. Use the input below to add tags.
                      </span>
                    ) : (
                      tags.map((tag, i) => (
                        <span key={i} className="admin-tag">
                          {tag}
                          <button type="button" className="admin-tag-remove" onClick={() => handleRemoveTag(tag)}>
                            ×
                          </button>
                        </span>
                      ))
                    )}
                  </div>
                  <div className="admin-tag-input-wrapper">
                    <input
                      type="text"
                      className="admin-input"
                      style={{ flex: 1 }}
                      placeholder="Type a skill (e.g. PyTorch) and click Add"
                      value={newTagInput}
                      onChange={(e) => setNewTagInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddTag(e);
                        }
                      }}
                    />
                    <button type="button" className="admin-btn" style={{ padding: '0 16px' }} onClick={handleAddTag}>
                      Add
                    </button>
                  </div>
                </div>

                <div className="admin-form-group">
                  <label>Display Order (Ascending)</label>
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
                  {editingSkill ? 'Save Changes' : 'Create Category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSkills;
