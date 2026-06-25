import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import './admin.css';

const AdminResume = () => {
  const [timelineItems, setTimelineItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  // Modal form states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [periodLabel, setPeriodLabel] = useState('');
  const [role, setRole] = useState('');
  const [institution, setInstitution] = useState('');
  const [description, setDescription] = useState('');
  const [displayOrder, setDisplayOrder] = useState(0);

  useEffect(() => {
    fetchTimeline();
  }, []);

  const fetchTimeline = async () => {
    try {
      setLoading(true);
      const { data, error: fetchError } = await supabase
        .from('resume_timeline')
        .select('*')
        .order('display_order', { ascending: true });

      if (fetchError) throw fetchError;
      setTimelineItems(data || []);
    } catch (err) {
      console.error('Error fetching resume timeline:', err);
      setError('Failed to fetch timeline items.');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAddModal = () => {
    setEditingItem(null);
    setPeriodLabel('');
    setRole('');
    setInstitution('');
    setDescription('');
    setDisplayOrder(timelineItems.length + 1);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (item) => {
    setEditingItem(item);
    setPeriodLabel(item.period_label);
    setRole(item.role);
    setInstitution(item.institution);
    setDescription(item.description);
    setDisplayOrder(item.display_order);
    setIsModalOpen(true);
  };

  const handleSaveTimelineItem = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    const itemData = {
      period_label: periodLabel,
      role,
      institution,
      description,
      display_order: parseInt(displayOrder, 10)
    };

    try {
      if (editingItem) {
        // Update
        const { error: updateError } = await supabase
          .from('resume_timeline')
          .update(itemData)
          .eq('id', editingItem.id);

        if (updateError) throw updateError;
      } else {
        // Create
        const { error: insertError } = await supabase
          .from('resume_timeline')
          .insert([itemData]);

        if (insertError) throw insertError;
      }

      setIsModalOpen(false);
      setSuccess(true);
      fetchTimeline();
    } catch (err) {
      console.error('Error saving resume timeline item:', err);
      setError('Failed to save timeline node.');
    }
  };

  const handleDeleteTimelineItem = async (id) => {
    if (!window.confirm('Are you sure you want to delete this resume timeline node?')) return;
    setError('');
    setSuccess(false);

    try {
      const { error: deleteError } = await supabase
        .from('resume_timeline')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;
      setSuccess(true);
      fetchTimeline();
    } catch (err) {
      console.error('Error deleting timeline node:', err);
      setError('Failed to delete timeline node.');
    }
  };

  if (loading) {
    return (
      <div className="admin-loader-container">
        <div className="admin-spinner"></div>
        <p>Loading resume timeline...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h2>Resume Timeline</h2>
          <p>Configure the timeline milestones displayed in the Journey section of your resume page</p>
        </div>
        <button className="admin-btn" onClick={handleOpenAddModal}>
          + Add Milestone
        </button>
      </div>

      {success && (
        <div className="admin-success-banner">
          <span>✓ Resume timeline updated successfully!</span>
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
              <th style={{ width: '120px' }}>Period</th>
              <th>Role / Title</th>
              <th>Company / School</th>
              <th>Description</th>
              <th style={{ width: '80px' }}>Order</th>
              <th style={{ width: '100px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {timelineItems.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', color: 'var(--admin-text-muted)' }}>
                  No timeline entries found. Click "+ Add Milestone" to create one.
                </td>
              </tr>
            ) : (
              timelineItems.map((item) => (
                <tr key={item.id}>
                  <td style={{ fontWeight: '600' }}>
                    <span className="admin-tag" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--admin-text)', border: '1px solid var(--admin-border)' }}>
                      {item.period_label}
                    </span>
                  </td>
                  <td style={{ fontWeight: '600' }}>{item.role}</td>
                  <td>{item.institution}</td>
                  <td style={{ fontSize: '0.9rem', color: 'var(--admin-text-muted)', maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {item.description}
                  </td>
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

      {/* Timeline Form Modal */}
      {isModalOpen && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h3>{editingItem ? 'Edit Milestone' : 'Add Milestone'}</h3>
              <button className="admin-modal-close" onClick={() => setIsModalOpen(false)}>×</button>
            </div>
            <form onSubmit={handleSaveTimelineItem}>
              <div className="admin-modal-body">
                <div className="admin-form-group">
                  <label>Period Label (e.g. Present, 2020-2023, Foundation)</label>
                  <input
                    type="text"
                    className="admin-input"
                    placeholder="e.g. Present"
                    value={periodLabel}
                    onChange={(e) => setPeriodLabel(e.target.value)}
                    required
                  />
                </div>

                <div className="admin-row">
                  <div className="admin-form-group">
                    <label>Role / Position</label>
                    <input
                      type="text"
                      className="admin-input"
                      placeholder="e.g. Master of Computer Applications (MCA)"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      required
                    />
                  </div>
                  <div className="admin-form-group">
                    <label>Institution / Workplace</label>
                    <input
                      type="text"
                      className="admin-input"
                      placeholder="e.g. Adamas University"
                      value={institution}
                      onChange={(e) => setInstitution(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="admin-form-group">
                  <label>Description Details</label>
                  <textarea
                    className="admin-textarea"
                    placeholder="Briefly describe what you did or studied..."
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
                  {editingItem ? 'Save Changes' : 'Add Milestone'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminResume;
