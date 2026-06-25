import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import './Resume.css';

const Resume = () => {
  const [timelineItems, setTimelineItems] = useState([
    {
      id: 1,
      period_label: 'Present',
      role: 'Master of Computer Applications (MCA)',
      institution: 'Adamas University',
      description: 'Advancing expertise in software architecture, advanced computing, and intelligent systems development.'
    },
    {
      id: 2,
      period_label: 'Recent Work',
      role: 'Machine Learning Engineer',
      institution: 'Independent Projects',
      description: 'Architecting AI solutions including \'Aura\' (a RAG application), a desktop voice assistant, and custom sentiment analysis tools.'
    },
    {
      id: 3,
      period_label: 'Foundation',
      role: 'BSc in Cyber Security',
      institution: 'Netaji Subhash Engineering College',
      description: 'Developed a rigorous foundation in system vulnerabilities, network defense, and secure application development.'
    }
  ]);
  const [resumeUrl, setResumeUrl] = useState('/Rupankar_Halder_Resume.pdf');

  useEffect(() => {
    const fetchResumeData = async () => {
      try {
        const { data, error } = await supabase
          .from('resume_timeline')
          .select('*')
          .order('display_order', { ascending: true });

        if (error) throw error;
        if (data && data.length > 0) {
          setTimelineItems(data);
        }
      } catch (err) {
        console.warn("Could not load resume timeline from Supabase, using defaults:", err.message);
      }

      try {
        const { data, error } = await supabase
          .from('contact_info')
          .select('resume_download_url')
          .eq('id', 1)
          .single();

        if (error) throw error;
        if (data && data.resume_download_url) {
          setResumeUrl(data.resume_download_url);
        }
      } catch (err) {
        console.warn("Could not load resume download link from Supabase:", err.message);
      }
    };

    fetchResumeData();
  }, []);

  return (
    <section id="resume" className="resume-section">
      <div className="resume-header">
        <h2>The Journey</h2>
        <p className="resume-subtitle">A timeline of academic foundation and technical execution.</p>
      </div>

      <div className="resume-content">
        <div className="timeline">
          {timelineItems.map((item) => (
            <div key={item.id} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-date">{item.period_label}</div>
              <div className="timeline-box">
                <h3>{item.role}</h3>
                <h4>{item.institution}</h4>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="resume-cta">
          <p>For a comprehensive look at my technical stack and experience:</p>
          <a href={resumeUrl} download className="btn-primary download-btn">
            DOWNLOAD FULL RESUME
          </a>
        </div>
      </div>
    </section>
  );
};

export default Resume;