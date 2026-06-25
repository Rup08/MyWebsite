import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const scrollToSection = (e, sectionId) => {
    e.preventDefault(); 
    setIsOpen(false); // Close mobile menu when clicked
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start' 
      });
    }
  };

  return (
    <nav className="navbar">
      <div className="logo">RH.</div>
      
      {/* Hamburger icon */}
      <button 
        className={`hamburger ${isOpen ? 'active' : ''}`} 
        onClick={toggleMenu}
        aria-label="Toggle navigation menu"
      >
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </button>

      <ul className={`nav-links ${isOpen ? 'open' : ''}`}>
        <li>
          <a href="#home" onClick={(e) => scrollToSection(e, 'home')}>Home</a>
        </li>
        <li>
          <a href="#about" onClick={(e) => scrollToSection(e, 'about')}>About</a>
        </li>
        <li>
          <a href="#projects" onClick={(e) => scrollToSection(e, 'projects')}>Projects</a>
        </li>
        <li>
          <a href="#skills" onClick={(e) => scrollToSection(e, 'skills')}>Skills</a>
        </li>
        <li>
          <a href="#resume" onClick={(e) => scrollToSection(e, 'resume')}>Resume</a>
        </li>
        <li>
          <a href="#extra" onClick={(e) => scrollToSection(e, 'extra')}>Extra</a>
        </li>
        <li>
          <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')}>Contact</a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;