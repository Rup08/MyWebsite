import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import './admin.css';

const AdminExtra = () => {
  const [passions, setPassions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  // Modal form states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [icon, setIcon] = useState('🎸');
  const [displayOrder, setDisplayOrder] = useState(0);

  useEffect(() => {
    fetchPassions();
  }, []);

  const fetchPassions = async () => {
    try {
      setLoading(true);
      const { data, error: fetchError } = await supabase
        .from('extra_passions')
        .select('*')
        .order('display_order', { ascending: true });

      if (fetchError) throw fetchError;
      setPassions(data || []);
    } catch (err) {
      console.error('Error fetching passions:', err);
      setError('Failed to fetch passions list.');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAddModal = () => {
    setEditingItem(null);
    setCategory('');
    setDescription('');
    setIcon('🎸');
    setDisplayOrder(passions.length + 1);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (item) => {
    setEditingItem(item);
    setCategory(item.category);
    setDescription(item.description);
    setIcon(item.icon);
    setDisplayOrder(item.display_order);
    setIsModalOpen(true);
  };

  const handleSavePassion = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    const passionData = {
      category,
      description,
      icon,
      display_order: parseInt(displayOrder, 10)
    };

    try {
      if (editingItem) {
        // Update
        const { error: updateError } = await supabase
          .from('extra_passions')
          .update(passionData)
          .eq('id', editingItem.id);

        if (updateError) throw updateError;
      } else {
        // Create
        const { error: insertError } = await supabase
          .from('extra_passions')
          .insert([passionData]);

        if (insertError) throw insertError;
      }

      setIsModalOpen(false);
      setSuccess(true);
      fetchPassions();
    } catch (err) {
      console.error('Error saving passion item:', err);
      setError('Failed to save details.');
    }
  };

  const handleDeletePassion = async (id) => {
    if (!window.confirm('Are you sure you want to delete this passion/extra card?')) return;
    setError('');
    setSuccess(false);

    try {
      const { error: deleteError } = await supabase
        .from('extra_passions')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;
      setSuccess(true);
      fetchPassions();
    } catch (err) {
      console.error('Error deleting passion card:', err);
      setError('Failed to delete.');
    }
  };

  if (loading) {
    return (
      <div className="admin-loader-container">
        <div className="admin-spinner"></div>
        <p>Loading passions list...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h2>Beyond the Code (Passions)</h2>
          <p>Create, update, or remove personal hobbies or details displayed in the Beyond Code cards</p>
        </div>
        <button className="admin-btn" onClick={handleOpenAddModal}>
          + Add Card
        </button>
      </div>

      {success && (
        <div className="admin-success-banner">
          <span>✓ Passions list updated successfully!</span>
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
              <th style={{ width: '60px' }}>Icon</th>
              <th>Category Title</th>
              <th>Description</th>
              <th style={{ width: '80px' }}>Order</th>
              <th style={{ width: '100px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {passions.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', color: 'var(--admin-text-muted)' }}>
                  No cards found. Click "+ Add Card" to create one.
                </td>
              </tr>
            ) : (
              passions.map((passion) => (
                <tr key={passion.id}>
                  <td style={{ fontSize: '1.5rem', textAlign: 'center' }}>{passion.icon}</td>
                  <td style={{ fontWeight: '600' }}>{passion.category}</td>
                  <td style={{ fontSize: '0.9rem', color: 'var(--admin-text-muted)', maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {passion.description}
                  </td>
                  <td>{passion.display_order}</td>
                  <td className="admin-actions">
                    <button className="admin-action-btn admin-action-edit" onClick={() => handleOpenEditModal(passion)} title="Edit">
                      ✏️
                    </button>
                    <button className="admin-action-btn admin-action-delete" onClick={() => handleDeletePassion(passion.id)} title="Delete">
                      🗑️
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Passions Form Modal */}
      {isModalOpen && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h3>{editingItem ? 'Edit Passion Card' : 'Add Passion Card'}</h3>
              <button className="admin-modal-close" onClick={() => setIsModalOpen(false)}>×</button>
            </div>
            <form onSubmit={handleSavePassion}>
              <div className="admin-modal-body">
                <div className="admin-row">
                  <div className="admin-form-group">
                    <label>Category Title</label>
                    <input
                      type="text"
                      className="admin-input"
                      placeholder="e.g. Photography"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      required
                    />
                  </div>
                  <div className="admin-form-group">
                    <label>Icon / Emoji (e.g. 🎸, 🎮, 📸)</label>
                    <input
                      type="text"
                      className="admin-input"
                      value={icon}
                      onChange={(e) => setIcon(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="admin-form-group">
                  <label>Description Details</label>
                  <textarea
                    className="admin-textarea"
                    placeholder="Tell something interesting..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                  />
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
                  {editingItem ? 'Save Changes' : 'Create Card'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminExtra;
