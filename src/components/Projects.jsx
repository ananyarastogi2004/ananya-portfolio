import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { resumeData } from "../data/resume";

const Projects = () => {
  return (
    <section id="projects" className="py-12 md:py-20 px-4 text-white relative z-10">
      <div className="container mx-auto max-w-6xl">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 md:mb-12 bg-clip-text text-transparent bg-gradient-to-r from-galaxy-blue to-light-glow"
        >
          Some Things I've Built
        </motion.h2>

        {/* Projects List */}
        <div className="space-y-16 md:space-y-24">
          {resumeData.projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col md:flex-row items-center  bg-dark-nebula gap-6 md:gap-12 p-6 md:p-10 rounded-xl shadow-lg border-2 border-transparent transition-all duration-300 hover:border-galaxy-blue ${
                index % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row"
              }`}
            >
              {/* Image Section */}
              <div className="md:w-1/2 flex-shrink-0">
                <img
                  src={project.image}
                  alt={project.title}
                  className="rounded-lg shadow-xl border border-gray-700 w-full"
                />
              </div>

              {/* Text Content Section */}
              <div
                className={`md:w-1/2 text-center ${
                  index % 2 === 0 ? "md:text-left" : "md:text-right"
                }`}
              >
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 text-light-glow">
                  {project.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-300 mb-4 leading-relaxed">
                  {project.longDescription}
                </p>

                {/* Tech Tags */}
                <div
                  className={`flex flex-wrap gap-2 mb-4 ${
                    index % 2 === 0 ? "justify-center md:justify-start" : "justify-center md:justify-end"
                  }`}
                >
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs sm:text-sm px-3 py-1 bg-dark-nebula rounded-full text-white font-medium border border-light-glow/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div
                  className={`flex gap-4 mt-4 ${
                    index % 2 === 0 ? "justify-center md:justify-start" : "justify-center md:justify-end"
                  }`}
                >
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-2xl text-white hover:text-galaxy-blue transition-colors duration-300 transform hover:scale-110"
                      aria-label="GitHub"
                    >
                      <FaGithub />
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-2xl text-white hover:text-star-pink transition-colors duration-300 transform hover:scale-110"
                      aria-label="Live Demo"
                    >
                      <FaExternalLinkAlt />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;