import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import './admin.css';

const AdminContact = () => {
  const [loading, setLoading] = useState(true);
  const [savingInfo, setSavingInfo] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  // Info form states
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [web3formsKey, setWeb3formsKey] = useState('');
  const [resumeDownloadUrl, setResumeDownloadUrl] = useState('');

  // Submissions state
  const [submissions, setSubmissions] = useState([]);
  const [loadingInbox, setLoadingInbox] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // 1. Fetch info settings
      const { data: infoData, error: infoError } = await supabase
        .from('contact_info')
        .select('*')
        .eq('id', 1)
        .single();

      if (infoError) throw infoError;
      if (infoData) {
        setLinkedinUrl(infoData.linkedin_url || '');
        setGithubUrl(infoData.github_url || '');
        setEmailAddress(infoData.email_address || '');
        setWeb3formsKey(infoData.web3forms_key || '');
        setResumeDownloadUrl(infoData.resume_download_url || '');
      }

      // 2. Fetch submissions
      await fetchInbox();

    } catch (err) {
      console.error('Error fetching Contact details:', err);
      setError('Failed to fetch contact details.');
    } finally {
      setLoading(false);
    }
  };

  const fetchInbox = async () => {
    try {
      setLoadingInbox(true);
      const { data, error: inboxError } = await supabase
        .from('contact_submissions')
        .select('*')
        .order('created_at', { ascending: false });

      if (inboxError) throw inboxError;
      setSubmissions(data || []);
    } catch (err) {
      console.error('Error fetching inbox entries:', err);
    } finally {
      setLoadingInbox(false);
    }
  };

  const handleSaveInfo = async (e) => {
    e.preventDefault();
    setSavingInfo(true);
    setSuccess(false);
    setError('');

    try {
      const { error: updateError } = await supabase
        .from('contact_info')
        .upsert({
          id: 1,
          linkedin_url: linkedinUrl,
          github_url: githubUrl,
          email_address: emailAddress,
          web3forms_key: web3formsKey,
          resume_download_url: resumeDownloadUrl
        });

      if (updateError) throw updateError;
      setSuccess(true);
    } catch (err) {
      console.error('Error saving contact settings:', err);
      setError('Failed to save contact settings.');
    } finally {
      setSavingInfo(false);
    }
  };

  const handleDeleteSubmission = async (id) => {
    if (!window.confirm('Are you sure you want to delete this submission entry?')) return;
    setError('');

    try {
      const { error: deleteError } = await supabase
        .from('contact_submissions')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;
      setSuccess(true);
      fetchInbox(); // Reload
    } catch (err) {
      console.error('Error deleting submission:', err);
      setError('Failed to delete inbox submission.');
    }
  };

  if (loading) {
    return (
      <div className="admin-loader-container">
        <div className="admin-spinner"></div>
        <p>Loading Contact Info & Inbox...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h2>Contact Info & Inbox Submissions</h2>
          <p>Configure API tokens, social media profiles, and read message submissions</p>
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

      <div className="admin-row" style={{ alignItems: 'start' }}>
        {/* Contact Info Form */}
        <div className="admin-card" style={{ flex: 1 }}>
          <h3 className="admin-card-title">Settings & Links</h3>
          <form onSubmit={handleSaveInfo}>
            <div className="admin-form-group">
              <label>LinkedIn URL</label>
              <input
                type="url"
                className="admin-input"
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
                required
              />
            </div>

            <div className="admin-form-group">
              <label>GitHub URL</label>
              <input
                type="url"
                className="admin-input"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                required
              />
            </div>

            <div className="admin-form-group">
              <label>Email Address</label>
              <input
                type="email"
                className="admin-input"
                value={emailAddress}
                onChange={(e) => setEmailAddress(e.target.value)}
              />
            </div>

            <div className="admin-form-group">
              <label>Web3Forms Access Key</label>
              <input
                type="text"
                className="admin-input"
                value={web3formsKey}
                onChange={(e) => setWeb3formsKey(e.target.value)}
                required
              />
              <small style={{ color: 'var(--admin-text-muted)', marginTop: '4px' }}>
                Used to deliver email alerts on portfolio contact submissions.
              </small>
            </div>

            <div className="admin-form-group">
              <label>Resume Download PDF Path / URL</label>
              <input
                type="text"
                className="admin-input"
                value={resumeDownloadUrl}
                onChange={(e) => setResumeDownloadUrl(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="admin-btn" disabled={savingInfo}>
              {savingInfo ? 'Saving...' : 'Save Settings'}
            </button>
          </form>
        </div>

        {/* Submissions Inbox */}
        <div className="admin-card" style={{ flex: 2, minWidth: '350px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid var(--admin-border)', paddingBottom: '12px' }}>
            <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 600 }}>Submissions Inbox</h3>
            <button className="admin-btn admin-btn-secondary" style={{ padding: '6px 12px', fontSize: '0.85rem' }} onClick={fetchInbox} disabled={loadingInbox}>
              {loadingInbox ? 'Refreshing...' : '🔄 Refresh'}
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxHeight: '550px', overflowY: 'auto', paddingRight: '8px' }}>
            {submissions.length === 0 ? (
              <p style={{ textAlign: 'center', color: 'var(--admin-text-muted)', padding: '20px' }}>
                Inbox is empty. No contact submissions received yet.
              </p>
            ) : (
              submissions.map((sub) => (
                <div key={sub.id} className="admin-card" style={{ margin: 0, padding: '16px', background: 'rgba(255,255,255,0.02)', position: 'relative' }}>
                  <button 
                    onClick={() => handleDeleteSubmission(sub.id)} 
                    style={{ position: 'absolute', top: '12px', right: '12px', background: 'none', border: 'none', color: 'var(--admin-danger)', cursor: 'pointer', fontSize: '1.2rem', padding: '4px' }}
                    title="Delete Message"
                  >
                    🗑️
                  </button>
                  <div style={{ fontWeight: '600', fontSize: '1rem', color: '#fff', marginBottom: '4px' }}>
                    {sub.name}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--admin-accent)', marginBottom: '8px' }}>
                    {sub.email}
                  </div>
                  <p style={{ margin: '0 0 12px 0', fontSize: '0.95rem', color: 'var(--admin-text-muted)', lineHeight: '1.5', whiteSpace: 'pre-wrap' }}>
                    {sub.message}
                  </p>
                  <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)' }}>
                    Received: {new Date(sub.created_at).toLocaleString()}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminContact;
