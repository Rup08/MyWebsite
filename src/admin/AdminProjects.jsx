import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import './admin.css';

const AdminProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  // Form states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [icon, setIcon] = useState('✦');
  const [projectUrl, setProjectUrl] = useState('');
  const [displayOrder, setDisplayOrder] = useState(0);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const { data, error: fetchError } = await supabase
        .from('projects')
        .select('*')
        .order('display_order', { ascending: true });

      if (fetchError) throw fetchError;
      setProjects(data || []);
    } catch (err) {
      console.error('Error fetching projects:', err);
      setError('Failed to fetch projects list.');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAddModal = () => {
    setEditingProject(null);
    setTitle('');
    setCategory('');
    setDescription('');
    setIcon('✦');
    setProjectUrl('');
    setDisplayOrder(projects.length + 1);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (project) => {
    setEditingProject(project);
    setTitle(project.title);
    setCategory(project.category);
    setDescription(project.description);
    setIcon(project.icon);
    setProjectUrl(project.project_url || '');
    setDisplayOrder(project.display_order);
    setIsModalOpen(true);
  };

  const handleSaveProject = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    const projectData = {
      title,
      category,
      description,
      icon,
      project_url: projectUrl || null,
      display_order: parseInt(displayOrder, 10)
    };

    try {
      if (editingProject) {
        // Update
        const { error: updateError } = await supabase
          .from('projects')
          .update(projectData)
          .eq('id', editingProject.id);

        if (updateError) throw updateError;
      } else {
        // Create
        const { error: insertError } = await supabase
          .from('projects')
          .insert([projectData]);

        if (insertError) throw insertError;
      }

      setIsModalOpen(false);
      setSuccess(true);
      fetchProjects();
    } catch (err) {
      console.error('Error saving project:', err);
      setError('Failed to save project item.');
    }
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    setError('');
    setSuccess(false);

    try {
      const { error: deleteError } = await supabase
        .from('projects')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;
      setSuccess(true);
      fetchProjects();
    } catch (err) {
      console.error('Error deleting project:', err);
      setError('Failed to delete project item.');
    }
  };

  if (loading) {
    return (
      <div className="admin-loader-container">
        <div className="admin-spinner"></div>
        <p>Loading projects list...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h2>Projects</h2>
          <p>Create, modify, or delete showcase projects on your main portfolio</p>
        </div>
        <button className="admin-btn" onClick={handleOpenAddModal}>
          + Add Project
        </button>
      </div>

      {success && (
        <div className="admin-success-banner">
          <span>✓ Projects list updated successfully!</span>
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
              <th>Project Title</th>
              <th>Category</th>
              <th>Description</th>
              <th style={{ width: '80px' }}>Order</th>
              <th style={{ width: '100px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', color: 'var(--admin-text-muted)' }}>
                  No projects found. Click "+ Add Project" to create one.
                </td>
              </tr>
            ) : (
              projects.map((project) => (
                <tr key={project.id}>
                  <td style={{ fontSize: '1.5rem', textAlign: 'center' }}>{project.icon}</td>
                  <td style={{ fontWeight: '600' }}>
                    {project.title}
                    {project.project_url && (
                      <span style={{ fontSize: '0.8rem', display: 'block', color: 'var(--admin-accent)' }}>
                        {project.project_url}
                      </span>
                    )}
                  </td>
                  <td>
                    <span className="admin-tag" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}>
                      {project.category}
                    </span>
                  </td>
                  <td style={{ fontSize: '0.9rem', color: 'var(--admin-text-muted)', maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {project.description}
                  </td>
                  <td>{project.display_order}</td>
                  <td className="admin-actions">
                    <button className="admin-action-btn admin-action-edit" onClick={() => handleOpenEditModal(project)} title="Edit">
                      ✏️
                    </button>
                    <button className="admin-action-btn admin-action-delete" onClick={() => handleDeleteProject(project.id)} title="Delete">
                      🗑️
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Projects Form Modal */}
      {isModalOpen && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h3>{editingProject ? 'Edit Project' : 'Add Project'}</h3>
              <button className="admin-modal-close" onClick={() => setIsModalOpen(false)}>×</button>
            </div>
            <form onSubmit={handleSaveProject}>
              <div className="admin-modal-body">
                <div className="admin-row">
                  <div className="admin-form-group">
                    <label>Project Title</label>
                    <input
                      type="text"
                      className="admin-input"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                    />
                  </div>
                  <div className="admin-form-group">
                    <label>Category (e.g. RAG Application)</label>
                    <input
                      type="text"
                      className="admin-input"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="admin-row">
                  <div className="admin-form-group">
                    <label>Icon Symbol (e.g. ✦, ◈, ✧, 🚀)</label>
                    <input
                      type="text"
                      className="admin-input"
                      value={icon}
                      onChange={(e) => setIcon(e.target.value)}
                      required
                    />
                  </div>
                  <div className="admin-form-group">
                    <label>Project URL (Optional)</label>
                    <input
                      type="url"
                      className="admin-input"
                      placeholder="https://github.com/..."
                      value={projectUrl}
                      onChange={(e) => setProjectUrl(e.target.value)}
                    />
                  </div>
                </div>

                <div className="admin-form-group">
                  <label>Description</label>
                  <textarea
                    className="admin-textarea"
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
                  {editingProject ? 'Save Changes' : 'Create Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProjects;
