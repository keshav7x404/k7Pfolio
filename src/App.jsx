
import React, { useState, useEffect, useRef } from 'react';
import AnimatedBackground from './components/AnimatedBackground';
import FullPageLayout from './FullPageLayout';
import './App.css';

function App() {
  const [navOpen, setNavOpen] = useState(false);
  const navRef = useRef();

  useEffect(() => {
    function handleClickOutside(event) {
      if (navOpen && navRef.current && !navRef.current.contains(event.target)) {
        setNavOpen(false);
      }
    }
    function handleScroll() {
      const currentY = window.scrollY;
      if (navOpen) setNavOpen(false); // Always close menu on scroll
      if (currentY < 10) {
        setShowNavbar(true);
      } else if (currentY > lastScrollY.current) {
        setShowNavbar(false); // scrolling down
      } else if (currentY < lastScrollY.current) {
        setShowNavbar(true); // scrolling up
      }
      lastScrollY.current = currentY;
    }
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('scroll', handleScroll);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [navOpen]);

  // Smooth scroll handler for Navbar links
  const handleNavClick = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      el.focus();
    }
  };

  return (
    <>
      <AnimatedBackground />
      <nav className="navbar" ref={navRef}>
        <ul className={`nav-list${navOpen ? ' open' : ''}`}>
          <li><a href="#home" className="nav-btn" onClick={e => handleNavClick(e, 'home')}>Home</a></li>
          <li><a href="#about" className="nav-btn" onClick={e => handleNavClick(e, 'about')}>About</a></li>
          <li><a href="#projects" className="nav-btn" onClick={e => handleNavClick(e, 'projects')}>Projects</a></li>
          <li><a href="#experience" className="nav-btn" onClick={e => handleNavClick(e, 'experience')}>Experience</a></li>
          <li><a href="#skills" className="nav-btn" onClick={e => handleNavClick(e, 'skills')}>Skills</a></li>
          <li><a href="#certifications" className="nav-btn" onClick={e => handleNavClick(e, 'certifications')}>Certifications</a></li>
          <li><a href="#contact" className="nav-btn" onClick={e => handleNavClick(e, 'contact')}>Contact</a></li>
        </ul>
      </nav>

      {/* 👇 This now handles ALL sections including Home */}
      <FullPageLayout />
    </>
  );
}

export default App;
