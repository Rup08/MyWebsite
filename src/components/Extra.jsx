import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import './Extra.css';


const Extra = () => {
  const [passions, setPassions] = useState([
    {
      category: "Music & Composition",
      description: "I enjoy composing on the guitar and have a deep love for fast-paced romantic tracks like 'Chand Sifarish'.",
      icon: "🎸"
    },
    {
      category: "Gaming & Strategy",
      description: "Huge fan of immersive worlds like Red Dead Redemption 2 and competitive play in Valorant.",
      icon: "🎮"
    },
    {
      category: "Cultural Leadership",
      description: "I organized 'PROMINATI MOHOTSAV 2026', a large-scale dance and cultural festival.",
      icon: "🎭"
    },
    {
      category: "Creative Arts",
      description: "Passionate about photography and video editing, blending tech with visual storytelling.",
      icon: "📸"
    }
  ]);

  useEffect(() => {
    const fetchPassions = async () => {
      try {
        const { data, error } = await supabase
          .from('extra_passions')
          .select('*')
          .order('display_order', { ascending: true });

        if (error) throw error;
        if (data && data.length > 0) {
          setPassions(data);
        }
      } catch (err) {
        console.warn("Could not load extra passions from Supabase, using defaults:", err.message);
      }
    };

    fetchPassions();
  }, []);

  return (
    <section id="extra" className="extra-section">
      <h2>Beyond the Code</h2>
      <div className="passions-grid">
        {passions.map((item, index) => (
          <div key={item.id || index} className="passion-card">
            <span className="icon">{item.icon}</span>
            <h3>{item.category}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Extra;