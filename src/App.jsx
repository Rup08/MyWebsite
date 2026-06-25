// src/App.jsx
import React, { useEffect, useRef } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Resume from './components/Resume';
import Extra from './components/Extra';
import Contact from './components/Contact';
import AdminApp from './admin/AdminApp';
import './index.css';

function App() {
  // Ref hooks for the 6 parallax background elements
  const blob1Ref = useRef(null);
  const blob2Ref = useRef(null);
  const blob3Ref = useRef(null);
  const blob4Ref = useRef(null);
  const blob5Ref = useRef(null);
  const blob6Ref = useRef(null);

  // 1. Force Scroll to Top on Reload
  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  }, []);

  // 2. Scroll Reveal Animations for Sections
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
        } else {
          entry.target.classList.remove('show');
        }
      });
    }, {
      threshold: 0.15, 
    });

    const sections = document.querySelectorAll('section');
    sections.forEach((section) => {
      section.classList.add('hidden-section'); 
      observer.observe(section);
    });

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  // 3. Scroll-Linked Parallax Animation for the Blobs
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;

      // Original Layer (Mid-ground)
      if (blob1Ref.current) {
        blob1Ref.current.style.transform = `translate(${scrollY * -0.15}px, ${scrollY * 0.2}px)`;
      }
      if (blob2Ref.current) {
        blob2Ref.current.style.transform = `translate(${scrollY * 0.2}px, ${scrollY * -0.1}px)`;
      }
      if (blob3Ref.current) {
        blob3Ref.current.style.transform = `translate(calc(-50% + ${scrollY * 0.1}px), calc(-50% + ${scrollY * 0.15}px))`;
      }

      // New Layer (Foreground & Deep Background)
      if (blob4Ref.current) { // Fast Foreground
        blob4Ref.current.style.transform = `translate(${scrollY * 0.35}px, ${scrollY * 0.3}px)`;
      }
      if (blob5Ref.current) { // Slow Deep Background
        blob5Ref.current.style.transform = `translate(${scrollY * -0.05}px, ${scrollY * -0.08}px)`;
      }
      if (blob6Ref.current) { // Horizontal Drifter
        blob6Ref.current.style.transform = `translate(${scrollY * -0.25}px, ${scrollY * 0.05}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Routes>
      {/* Admin Panel Console */}
      <Route path="/admin/*" element={<AdminApp />} />

      {/* Public Facing Portfolio */}
      <Route path="/" element={
        <div className="App">
          {/* Global Fixed Parallax Background */}
          <div className="global-background-effects">
            <div ref={blob1Ref} className="blob blob-1"></div>
            <div ref={blob2Ref} className="blob blob-2"></div>
            <div ref={blob3Ref} className="blob blob-3"></div>
            <div ref={blob4Ref} className="blob blob-4"></div>
            <div ref={blob5Ref} className="blob blob-5"></div>
            <div ref={blob6Ref} className="blob blob-6"></div>
          </div>

          <Navbar />
          <main>
            <Home />
            <About />
            <Projects />
            <Skills />
            <Resume />
            <Extra />
            <Contact />
          </main>
          <footer className="footer">
            <p>© 2026 Rupankar Halder | Built with React & Vite</p>
          </footer>
        </div>
      } />
    </Routes>
  );
}

export default App;