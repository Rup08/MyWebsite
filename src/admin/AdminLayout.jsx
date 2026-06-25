import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import './admin.css';

const AdminLayout = ({ children, user }) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      navigate('/admin');
      window.location.reload(); // Hard reload to clear states
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  return (
    <div className="admin-body">
      <div className="admin-layout">
        <aside className="admin-sidebar">
          <div className="admin-sidebar-header">
            <h1>Nexus Admin</h1>
            <span>Portfolio Console</span>
          </div>

          <nav className="admin-nav">
            <NavLink to="/admin" end className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}>
              <span>🏠</span> Home Section
            </NavLink>
            <NavLink to="/admin/about" className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}>
              <span>🧑‍💻</span> About & Timeline
            </NavLink>
            <NavLink to="/admin/projects" className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}>
              <span>📂</span> Projects
            </NavLink>
            <NavLink to="/admin/skills" className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}>
              <span>⚡</span> Skills
            </NavLink>
            <NavLink to="/admin/resume" className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}>
              <span>💼</span> Resume Timeline
            </NavLink>
            <NavLink to="/admin/extra" className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}>
              <span>🚀</span> Beyond Code
            </NavLink>
            <NavLink to="/admin/contact" className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}>
              <span>✉️</span> Contact Info & Inbox
            </NavLink>
            <a href="/" target="_blank" rel="noopener noreferrer" className="admin-nav-item" style={{ marginTop: '20px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '20px' }}>
              <span>🌐</span> View Live Website ↗
            </a>
          </nav>

          <button onClick={handleLogout} className="admin-logout-btn">
            <span>🚪</span> Sign Out
          </button>
        </aside>

        <main className="admin-content">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
