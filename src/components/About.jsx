// src/components/About.jsx
import React, { useEffect, useState, useRef } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { supabase } from '../lib/supabase';
import './About.css';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false); 
  const [animationKey, setAnimationKey] = useState(0); 
  const sectionRef = useRef(null);

  // Supabase states
  const [leadText, setLeadText] = useState("It's me Rupankar Halder.");
  const [bioParagraphs, setBioParagraphs] = useState([
    "My academic journey began with a Bachelor of Science in Cyber Security at Netaji Subhash Engineering College, where I built a strong foundational understanding of technical architecture and secure systems. I later expanded my expertise by earning my Master of Computer Applications (MCA) from Adamas University, developing deep proficiency in programming languages like Python, C++, MySQL, HTML, CSS, and JavaScript alongside advanced machine learning frameworks.",
    "Now, my focus has been entirely dedicated to building scalable AI architectures and optimizing traditional ML pipelines to significantly boost engineering efficiency. I specialize in utilizing Python, predictive modeling, and NLP to solve real-world technical challenges. By designing end-to-end AI solutions and automated benchmarking systems, I strive to create intelligent, impactful technology."
  ]);
  const [stats, setStats] = useState([
    { number: "AI/ML", label: "Engineering" },
    { number: "Python", label: "Development" },
    { number: "Data", label: "Analysis" }
  ]);
  const [timelineItems, setTimelineItems] = useState([
    { years: "2023-2025", title: "MCA", subtitle: "Adamas University" },
    { years: "2020-2023", title: "BSc Cyber Security", subtitle: "NSEC" },
    { years: "2020", title: "CBSE Class 12", subtitle: "Bodhisukha School" },
    { years: "2018", title: "CBSE Class 10", subtitle: "BDMI School" }
  ]);

  useEffect(() => {
    const fetchAboutData = async () => {
      try {
        // Fetch bio
        const { data: bioData, error: bioError } = await supabase
          .from('about_section')
          .select('*')
          .eq('id', 1)
          .single();

        if (bioError) throw bioError;
        if (bioData) {
          if (bioData.lead_text) setLeadText(bioData.lead_text);
          if (bioData.bio_paragraphs) setBioParagraphs(bioData.bio_paragraphs);
          if (bioData.stats) setStats(bioData.stats);
        }
      } catch (err) {
        console.warn("Could not load About bio details from Supabase:", err.message);
      }

      try {
        // Fetch timeline nodes
        const { data: timelineData, error: timelineError } = await supabase
          .from('about_timeline')
          .select('*')
          .order('display_order', { ascending: true });

        if (timelineError) throw timelineError;
        if (timelineData && timelineData.length > 0) {
          setTimelineItems(timelineData);
        }
      } catch (err) {
        console.warn("Could not load About timeline from Supabase:", err.message);
      }
    };

    fetchAboutData();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 } 
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleToggleFlip = () => {
    if (isFlipped) {
      setAnimationKey(prevKey => prevKey + 1);
    }
    setIsFlipped(!isFlipped);
  };

  return (
    <section id="about" className="about-section" ref={sectionRef}>
      <div className="about-container">
        <div className="about-header">
          <h2>The Architect Behind the Models</h2>
        </div>
        
        <div className="about-grid">
          {/* Left Side: Professional Biography */}
          <div className="about-text">
            <p className="lead-text">{leadText}</p>
            {bioParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
            
            <div className="about-stats">
              {stats.map((stat, idx) => (
                <div key={idx} className="stat-item">
                  <span className="stat-number">{stat.number}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Right Side: 3D Roadmap/Passion Container */}
          <div className="about-visual side-boxes">
            <h3 className="section-subheading">
              {isFlipped ? "Creative Space" : "Academic Journey"}
            </h3>
            
            <div className="info-box-wrapper">
              <div className={`info-box-inner ${isFlipped ? 'is-flipped' : ''}`}>
                
                {/* Front Page: Sequential Roadmap */}
                <div className="info-box-front">
                  <div key={animationKey} className={`about-timeline ${isVisible ? 'animate' : ''}`}>
                    {timelineItems.map((item, idx) => (
                      <div key={item.id || idx} className="timeline-entry">
                        <div className="timeline-node"></div>
                        <div className="timeline-date">{item.years}</div>
                        <div className="timeline-details">
                          {item.title}
                          <br />
                          {item.subtitle}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Back Page: Passion Grid */}
                <div className="info-box-back">
                  <div className="passion-grid">
                    <div className="passion-box">
                      <DotLottieReact src="/images/coding.lottie" loop autoplay className="passion-image" />
                      <span className="passion-text">Coding</span>
                    </div>
                    <div className="passion-box">
                      <DotLottieReact src="/images/photography.lottie" loop autoplay className="passion-image" />
                      <span className="passion-text">Photography</span>
                    </div>
                    <div className="passion-box">
                      <DotLottieReact src="/images/gaming.lottie" loop autoplay className="passion-image" />
                      <span className="passion-text">Gaming</span>
                    </div>
                    <div className="passion-box">
                      <DotLottieReact src="/images/guitar.lottie" loop autoplay className="passion-image" />
                      <span className="passion-text">Guitar</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            <button className="creative-btn" onClick={handleToggleFlip}>
              {isFlipped ? "← Back to Journey" : "Creative Space →"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;