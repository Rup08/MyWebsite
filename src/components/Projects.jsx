import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import './Projects.css';

const Projects = () => {
  const [projects, setProjects] = useState([
    {
      id: 1,
      icon: '✦',
      title: 'Aura',
      category: 'RAG Application',
      description: 'An advanced AI application leveraging Retrieval-Augmented Generation (RAG) architecture to provide highly contextual, accurate, and source-grounded responses by querying custom data environments.'
    },
    {
      id: 2,
      icon: '◈',
      title: 'Desktop Voice Assistant',
      category: 'Interactive AI Agent',
      description: 'A locally hosted, voice-activated assistant designed to automate desktop tasks, retrieve information, and execute system commands seamlessly using speech recognition and NLP.'
    },
    {
      id: 3,
      icon: '✧',
      title: 'Sentiment Analysis Tool',
      category: 'Data Processing Pipeline',
      description: 'A machine learning model built to analyze textual data streams, extracting emotional sentiment and classifying user intent with high accuracy for predictive modeling.'
    }
  ]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .order('display_order', { ascending: true });

        if (error) throw error;
        if (data && data.length > 0) {
          setProjects(data);
        }
      } catch (err) {
        console.warn("Could not load projects from Supabase, using defaults:", err.message);
      }
    };

    fetchProjects();
  }, []);

  return (
    <section id="projects" className="projects-section">
      <div className="projects-header" style={{ marginBottom: '3rem' }}>
        <h2>Selected Works</h2>
        <p style={{ color: 'var(--text-muted)' }}>Intelligent systems and analytical architectures.</p>
      </div>

      <div className="project-grid">
        {projects.map((project) => {
          const cardContent = (
            <>
              <span className="icon">{project.icon}</span>
              <h3 style={{ marginBottom: '0.5rem' }}>{project.title}</h3>
              <p style={{ color: 'var(--primary-accent)', fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                {project.category}
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                {project.description}
              </p>
              {project.project_url && (
                <span className="project-link" style={{ display: 'inline-block', marginTop: '1rem', fontSize: '0.85rem', color: 'var(--primary-accent)', textDecoration: 'underline' }}>
                  Explore Project ↗
                </span>
              )}
            </>
          );

          if (project.project_url) {
            return (
              <a 
                href={project.project_url} 
                target="_blank" 
                rel="noopener noreferrer" 
                key={project.id} 
                className="project-card" 
                style={{ textDecoration: 'none', color: 'inherit', display: 'block', cursor: 'pointer' }}
              >
                {cardContent}
              </a>
            );
          }

          return (
            <div key={project.id} className="project-card">
              {cardContent}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;