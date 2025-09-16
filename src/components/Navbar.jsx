import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react"; // hamburger + close icons
import { useScrollDirection } from "../hooks/useScrollDirection"; // Import the custom hook

const Navbar = ({ handleNavLinkClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const links = ["About", "Experience", "Education", "Projects", "Contact"];
  const scrollDirection = useScrollDirection();

  return (
    <motion.nav
      initial={{ y: 0 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 w-full z-50 px-4 py-3 md:px-6 bg-transparent transition-transform duration-500 ease-in-out ${
        scrollDirection === "down" ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-xl md:text-2xl font-bold tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-star-pink to-galaxy-blue drop-shadow-lg font-bold">
          ANANYA RASTOGI
        </h1>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-8">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-white text-lg"
              onClick={(e) => handleNavLinkClick(e, link.toLowerCase())}
            >
              <motion.span
                whileHover={{
                  scale: 1.15,
                  color: "var(--color-light-glow)",
                  textShadow:
                    "0 0 8px var(--color-light-glow), 0 0 16px var(--color-light-glow)",
                }}
                transition={{ duration: 0.3 }}
                style={{ display: "inline-block" }}
              >
                {link}
              </motion.span>
            </a>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="md:hidden mt-4 bg-dark-nebula/80 rounded-xl backdrop-blur-md p-6 space-y-4 text-center shadow-lg"
          >
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="block text-lg text-white"
                onClick={(e) => {
                  handleNavLinkClick(e, link.toLowerCase());
                  setIsOpen(false); // close after click
                }}
              >
                {link}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;