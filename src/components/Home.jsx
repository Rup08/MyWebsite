// src/components/Home.jsx
import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import './Home.css';

const Home = () => {
  const [greeting, setGreeting] = useState("Hi, I'm Rupankar Halder");
  const [titles, setTitles] = useState([
    "AI / ML ENGINEER", 
    "PYTHON DEVELOPER", 
    "DATA SCIENTIST", 
    "PHOTOGRAPHER", 
    "GAMER"
  ]);
  const [objective, setObjective] = useState(
    "My objective is to push the boundaries of Artificial Intelligence and Automation by creating scalable, high-performance applications that reduce latency and manual effort. I envision a future where intelligent assistants and optimized models empower users to achieve more with their data."
  );
  const [btnLabel, setBtnLabel] = useState("VIEW MY WORK");

  const [typedText, setTypedText] = useState("");
  const [titleIndex, setTitleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [hasStartedTyping, setHasStartedTyping] = useState(false);

  // Generate an array of 20 lines for the Valorant effect
  const lines = Array.from({ length: 20 });

  useEffect(() => {
    const fetchHomeContent = async () => {
      try {
        const { data, error } = await supabase
          .from('home_section')
          .select('*')
          .eq('id', 1)
          .single();

        if (error) throw error;
        if (data) {
          if (data.greeting) setGreeting(data.greeting);
          if (data.titles && data.titles.length > 0) setTitles(data.titles);
          if (data.objective_text) setObjective(data.objective_text);
          if (data.btn_label) setBtnLabel(data.btn_label);
        }
      } catch (err) {
        console.warn("Could not load Home content from Supabase, using defaults:", err.message);
      }
    };

    fetchHomeContent();
  }, []);

  useEffect(() => {
    const startDelay = setTimeout(() => setHasStartedTyping(true), 1000);
    return () => clearTimeout(startDelay);
  }, []);

  useEffect(() => {
    if (!hasStartedTyping || titles.length === 0) return;

    const currentTitle = titles[titleIndex % titles.length];
    const typingSpeed = isDeleting ? 40 : 100; 
    const pauseTime = 2000; 

    let timeout;

    if (!isDeleting && typedText === currentTitle) {
      timeout = setTimeout(() => setIsDeleting(true), pauseTime);
    } else if (isDeleting && typedText === "") {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
    } else {
      timeout = setTimeout(() => {
        setTypedText(currentTitle.substring(0, typedText.length + (isDeleting ? -1 : 1)));
      }, typingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, titleIndex, hasStartedTyping, titles]);

  return (
    <section id="home" className="home-section">
      <div className="ambient-glow"></div>

      {/* --- VALORANT PARTICLE LINES --- */}
      <div className="valorant-lines-container">
        {lines.map((_, i) => {
          // Generate random values for each line to make it look organic
          const randomTop = Math.random() * 100;
          const randomLeft = Math.random() * 100;
          const randomDelay = Math.random() * 5;
          const randomDuration = Math.random() * 4 + 3; // between 3s and 7s
          const randomWidth = Math.random() * 150 + 50; // between 50px and 200px

          return (
            <div 
              key={i} 
              className="valorant-line" 
              style={{
                top: `${randomTop}%`,
                left: `${randomLeft}%`,
                width: `${randomWidth}px`,
                animationDelay: `${randomDelay}s`,
                animationDuration: `${randomDuration}s`
              }}
            ></div>
          );
        })}
      </div>

      <div className="home-content">
        {/* --- Top Centered Portion --- */}
        <h2 className="home-greeting">{greeting}</h2>
        
        <div className="home-dynamic-wrapper">
          <h1 className="home-dynamic-title">
            {typedText}<span className="cursor"></span>
          </h1>
        </div> 

        {/* --- Bottom Section --- */}
        <p className="home-objective">{objective}</p>
        
        <button className="home-btn" onClick={() => {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        }}>
          {btnLabel}
        </button>
      </div>
    </section>
  );
};

export default Home;