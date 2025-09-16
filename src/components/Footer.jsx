import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { resumeData } from "../data/resume";
import { motion } from "framer-motion";

// Icon mapping for dynamic icons
const iconMap = {
  FaGithub: <FaGithub />,
  FaLinkedin: <FaLinkedin />,
  FaEnvelope: <FaEnvelope />,
};


const Footer = () => {
  return (
    <footer className="w-full bg-dark-nebula py-8 px-4 text-white text-center border-t border-gray-700 relative z-10">
      <div className="container mx-auto flex flex-col items-center space-y-4">

        {/* Social Links */}
        <div className="mt-6 sm:mt-8 flex flex-wrap justify-center gap-6">
          {resumeData.socialLinks.map((link, index) => (
            <motion.a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.2 }}
              className="text-2xl sm:text-3xl text-white hover:text-light-glow transition-colors duration-300 transform hover:scale-125"
              title={`${link.name}: ${link.username}`}
            >
              {iconMap[link.icon]}
            </motion.a>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-sm text-gray-500">
          © 2025 Ananya Rastogi. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;