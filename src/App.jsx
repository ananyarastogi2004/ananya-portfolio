// src/App.js
import React from 'react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import GalaxyBackground from './components/GalaxyBackground';
import Projects from './components/Projects';
import Contact from './components/Contact';
import About from './components/About';
import Experience from './components/Experience';
import Education from './components/Education';
import Footer from './components/Footer';

function App() {
  const handleNavLinkClick = (e, sectionId) => {
    e.preventDefault();
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-deep-space text-white overflow-hidden">
      {/* Galaxy background is visual-only, so disable pointer events */}
      <div className="absolute inset-0 pointer-events-none">
        <GalaxyBackground />
      </div>

      {/* Navbar always above background */}
      <Navbar handleNavLinkClick={handleNavLinkClick} />

      <main className="relative z-10">
        <Hero handleNavLinkClick={handleNavLinkClick} />
        <div className="container mx-auto px-4">
          <About />
          <Experience />
          <Education />
          <Projects />
          <Contact />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;