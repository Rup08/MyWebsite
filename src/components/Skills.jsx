import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import './Skills.css';

const Skills = () => {
  const [skills, setSkills] = useState([
    {
      id: 1,
      category_name: 'Machine Learning & AI',
      tags: ['Python', 'RAG Architectures', 'NLP / Sentiment Analysis', 'Predictive Modeling', 'Data Engineering']
    },
    {
      id: 2,
      category_name: 'Cyber Security',
      tags: ['Vulnerability Assessment', 'Network Defense', 'Secure Application Design', 'Threat Analysis', 'Cryptography']
    },
    {
      id: 3,
      category_name: 'Development & Tools',
      tags: ['React & Vite', 'JavaScript / HTML / CSS', 'Git & Version Control', 'LaTeX (Typesetting)', 'UI/UX Strategy']
    }
  ]);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const { data, error } = await supabase
          .from('skills')
          .select('*')
          .order('display_order', { ascending: true });

        if (error) throw error;
        if (data && data.length > 0) {
          setSkills(data);
        }
      } catch (err) {
        console.warn("Could not load skills from Supabase, using defaults:", err.message);
      }
    };

    fetchSkills();
  }, []);

  return (
    <section id="skills" className="skills-section">
      <div className="skills-header">
        <h2>Technical Arsenal</h2>
        <p className="skills-subtitle">The tools and technologies I use to build and secure.</p>
      </div>

      <div className="skills-grid">
        {skills.map((category) => (
          <div key={category.id} className="skill-category">
            <div className="category-header">
              <h3>{category.category_name}</h3>
            </div>
            <div className="skill-tags">
              {(category.tags || []).map((tag, idx) => (
                <span key={idx} className="tag">{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;