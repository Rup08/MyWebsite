import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import './admin.css';

const AdminHome = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const [greeting, setGreeting] = useState('');
  const [titlesInput, setTitlesInput] = useState('');
  const [objectiveText, setObjectiveText] = useState('');
  const [btnLabel, setBtnLabel] = useState('');

  useEffect(() => {
    fetchHomeData();
  }, []);

  const fetchHomeData = async () => {
    try {
      setLoading(true);
      const { data, error: fetchError } = await supabase
        .from('home_section')
        .select('*')
        .eq('id', 1)
        .single();

      if (fetchError) throw fetchError;

      if (data) {
        setGreeting(data.greeting || '');
        setTitlesInput((data.titles || []).join(', '));
        setObjectiveText(data.objective_text || '');
        setBtnLabel(data.btn_label || '');
      }
    } catch (err) {
      console.error('Error fetching home section data:', err);
      setError('Failed to load home section data.');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);
    setError('');

    // Parse titles array
    const titlesArray = titlesInput
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);

    try {
      const { error: updateError } = await supabase
        .from('home_section')
        .upsert({
          id: 1,
          greeting,
          titles: titlesArray,
          objective_text: objectiveText,
          btn_label: btnLabel
        });

      if (updateError) throw updateError;
      setSuccess(true);
    } catch (err) {
      console.error('Error saving home section data:', err);
      setError('Failed to save home section details.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="admin-loader-container">
        <div className="admin-spinner"></div>
        <p>Loading home section data...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h2>Home Section</h2>
          <p>Update the greeting, typewriter roles, and intro paragraph</p>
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
        <form onSubmit={handleSave}>
          <div className="admin-form-group">
            <label>Greeting Title</label>
            <input
              type="text"
              className="admin-input"
              value={greeting}
              onChange={(e) => setGreeting(e.target.value)}
              required
            />
          </div>

          <div className="admin-form-group">
            <label>Typewriter Roles (Comma-separated)</label>
            <input
              type="text"
              className="admin-input"
              placeholder="e.g. AI / ML ENGINEER, DEVELOPER, DESIGNER"
              value={titlesInput}
              onChange={(e) => setTitlesInput(e.target.value)}
              required
            />
            <small style={{ color: 'var(--admin-text-muted)', marginTop: '6px' }}>
              Separate each role with a comma.
            </small>
          </div>

          <div className="admin-form-group">
            <label>Objective Intro Text</label>
            <textarea
              className="admin-textarea"
              value={objectiveText}
              onChange={(e) => setObjectiveText(e.target.value)}
              required
            />
          </div>

          <div className="admin-form-group">
            <label>Call-to-Action Button Label</label>
            <input
              type="text"
              className="admin-input"
              value={btnLabel}
              onChange={(e) => setBtnLabel(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="admin-btn" disabled={saving}>
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminHome;
