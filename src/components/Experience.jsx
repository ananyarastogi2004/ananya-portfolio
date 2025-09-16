import React, { useState } from "react";
import { motion } from "framer-motion";
import { resumeData } from "../data/resume";

const Experience = () => {
  const [selectedExp, setSelectedExp] = useState(resumeData.experience[0]);

  const handleSelect = (exp) => {
    setSelectedExp(exp);
  };

  return (
    <section id="experience" className="py-12 md:py-20 px-4 text-white relative z-10">
      <div className="container mx-auto max-w-5xl">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 md:mb-12 bg-clip-text text-transparent bg-gradient-to-r from-galaxy-blue to-light-glow"
        >
          Where I've Worked
        </motion.h2>

        <div className="flex flex-col md:flex-row bg-dark-nebula rounded-xl shadow-lg border-2 border-transparent p-4 md:p-8">
          {/* Company Sidebar */}
          <div className="md:w-1/4 flex-shrink-0 mb-4 md:mb-0 md:mr-6 flex md:flex-col overflow-x-auto">
            {resumeData.experience.map((exp) => (
              <button
                key={exp.id}
                onClick={() => handleSelect(exp)}
                className={`py-2 px-4 whitespace-nowrap md:w-full text-left transition-colors duration-300 relative ${
                  selectedExp.id === exp.id
                    ? "text-light-glow font-semibold"
                    : "text-gray-400 hover:text-galaxy-blue"
                }`}
              >
                {exp.company}
                {/* Active tab indicator */}
                {selectedExp.id === exp.id && (
                  <motion.div
                    layoutId="underline"
                    className="absolute bottom-0 left-0 h-0.5 w-full md:w-0.5 md:h-full bg-light-glow md:rounded-r-full"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Job Details Content */}
          <div className="md:w-3/4">
            <motion.div
              key={selectedExp.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-xl sm:text-2xl font-bold mb-2 text-light-glow">
                {selectedExp.title}
              </h3>
              <p className="text-sm text-gray-400 mb-4">
                {selectedExp.startDate} - {selectedExp.endDate}
              </p>
              <ul className="list-disc pl-5 space-y-2 text-sm text-gray-300">
                {selectedExp.description.map((desc, i) => (
                  <li key={i}>{desc}</li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;