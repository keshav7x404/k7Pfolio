import React, { useEffect, useRef } from 'react';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Experience from './pages/Experience';
import Skills from './pages/Skills';
import Contact from './pages/Contact';
import Certifications from './pages/Certifications';

const SECTION_ORDER = [
  { id: 'home', Component: Home },
  { id: 'about', Component: About },
  { id: 'projects', Component: Projects },
  { id: 'experience', Component: Experience },
  { id: 'skills', Component: Skills },
  { id: 'certifications', Component: Certifications },
  { id: 'contact', Component: Contact },
];

const FullPageLayout = () => {
  const containerRef = useRef();

  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        el.focus();
      }
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="fullpage-scroll-container"
      tabIndex={-1}
    >
      {SECTION_ORDER.map(({ id, Component }) => (
        <section
          key={id}
          id={id}
          tabIndex={-1}
          className="fullpage-section"
        >
          <Component />
        </section>
      ))}
    </div>
  );
};

export default FullPageLayout;
