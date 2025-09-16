// src/components/Hero.js
import React from 'react';
import { motion } from 'framer-motion';

const sentence = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      delay: 0.5,
      staggerChildren: 0.2,
    },
  },
};

const letter = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
  },
};

const Hero = ({ handleNavLinkClick }) => {
  // Option 1: Forging Constellations of Code
  const words = "Forging Constellations of Code".split(" ");

  return (
    <section className="h-screen flex flex-col justify-center items-center text-center text-white relative z-10">
      <motion.h2
        className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-star-pink to-galaxy-blue"
        variants={sentence}
        initial="hidden"
        animate="visible"
      >
        {words.map((word, index) => (
          <motion.span key={index} variants={letter} className="inline-block mr-2">
            {word}
          </motion.span>
        ))}
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1 }}
        className="text-lg md:text-xl font-light max-w-2xl"
      >
        Charting a course through the universe of innovation. Welcome to my portfolio.
      </motion.p>
      
      {/* Container for the two buttons */}
      <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4 mt-8">
        <motion.a
          href="#about"
          onClick={(e) => handleNavLinkClick(e, 'about')}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 1.5 }}
          className="px-8 py-3 rounded-full text-white font-semibold shadow-lg transition-transform duration-300 transform hover:scale-105"
          style={{
            background: 'linear-gradient(45deg, #e91e63, #03a9f4)',
          }}
        >
          Launch Mission
        </motion.a>

        <motion.a
          href="https://drive.google.com/file/d/1BVgN-tURZ4yumqqWLrCRAo2hLJgC4OT_/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 1.7 }}
          className="px-8 py-3 rounded-full text-white font-semibold shadow-lg border-2 border-white transition-transform duration-300 transform hover:scale-105"
        >
          Download Resume
        </motion.a>
      </div>
    </section>
  );
};

export default Hero;