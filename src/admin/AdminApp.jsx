import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import AdminLogin from './AdminLogin';
import AdminLayout from './AdminLayout';
import AdminHome from './AdminHome';
import AdminAbout from './AdminAbout';
import AdminProjects from './AdminProjects';
import AdminSkills from './AdminSkills';
import AdminResume from './AdminResume';
import AdminExtra from './AdminExtra';
import AdminContact from './AdminContact';
import './admin.css';

const AdminApp = () => {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Check current session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    // 2. Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="admin-body" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <div className="admin-loader-container">
          <div className="admin-spinner"></div>
          <p>Verifying admin session...</p>
        </div>
      </div>
    );
  }

  // Render Login page if not authenticated
  if (!session) {
    return <AdminLogin onLoginSuccess={(user) => console.log('Admin logged in:', user)} />;
  }

  return (
    <AdminLayout user={session.user}>
      <Routes>
        <Route path="/" element={<AdminHome />} />
        <Route path="/about" element={<AdminAbout />} />
        <Route path="/projects" element={<AdminProjects />} />
        <Route path="/skills" element={<AdminSkills />} />
        <Route path="/resume" element={<AdminResume />} />
        <Route path="/extra" element={<AdminExtra />} />
        <Route path="/contact" element={<AdminContact />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </AdminLayout>
  );
};

export default AdminApp;
