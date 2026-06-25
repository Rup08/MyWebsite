import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import './Contact.css';

const Contact = () => {
  const [result, setResult] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("https://linkedin.com/in/yourprofile");
  const [githubUrl, setGithubUrl] = useState("https://github.com/yourusername");
  const [web3formsKey, setWeb3formsKey] = useState("ac0e405b-9d47-4615-b680-103cd094d284");

  useEffect(() => {
    const fetchContactInfo = async () => {
      try {
        const { data, error } = await supabase
          .from('contact_info')
          .select('*')
          .eq('id', 1)
          .single();

        if (error) throw error;
        if (data) {
          if (data.linkedin_url) setLinkedinUrl(data.linkedin_url);
          if (data.github_url) setGithubUrl(data.github_url);
          if (data.web3forms_key) setWeb3formsKey(data.web3forms_key);
        }
      } catch (err) {
        console.warn("Could not load contact info settings from Supabase:", err.message);
      }
    };

    fetchContactInfo();
  }, []);

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending...");
    
    const formData = new FormData(event.target);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    // Add Web3Forms token
    formData.append("access_key", web3formsKey);

    try {
      // 1. Submit to Web3Forms for email notification
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      // 2. Submit to Supabase database contact_submissions table
      const { error: dbError } = await supabase
        .from('contact_submissions')
        .insert([{ name, email, message }]);

      if (dbError) {
        console.error("Database save error:", dbError);
      }

      if (data.success) {
        setResult("Message Sent Successfully!");
        event.target.reset(); // Clear the form
      } else {
        console.log("Error", data);
        setResult(data.message);
      }
    } catch (error) {
      console.error("Submission Error", error);
      setResult("Something went wrong. Please try again.");
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-header" style={{ marginBottom: '1rem' }}>
        <h2>Let's Connect</h2>
        <p style={{ color: 'var(--text-muted)' }}>Open for collaborations, ML roles, and strategic discussions.</p>
      </div>

      <div className="contact-container">
        {/* The Form */}
        <form className="contact-form" onSubmit={onSubmit}>
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <textarea name="message" rows="6" placeholder="Your Message" required></textarea>
          
          <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>
            SEND MESSAGE
          </button>
          
          {/* Status Message Display */}
          {result && (
            <span style={{ 
              marginTop: '1rem', 
              color: result.includes("Successfully") ? '#4ade80' : 'var(--primary-accent)' 
            }}>
              {result}
            </span>
          )}
        </form>

        {/* The Social/Direct Links */}
        <div className="social-links" style={{ paddingLeft: '2rem', borderLeft: '1px solid rgba(234, 221, 203, 0.1)' }}>
          <h3 style={{ marginBottom: '1.5rem', fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.8rem', letterSpacing: '1px' }}>
            Digital Footprint
          </h3>
          
          <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">
            LinkedIn Profile
          </a>
          <a href={githubUrl} target="_blank" rel="noopener noreferrer">
            GitHub Repositories
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;