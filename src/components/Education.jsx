import React from "react";
import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";
import { resumeData } from "../data/resume";

const Education = () => {
  return (
    <section id="education" className="py-12 md:py-20 px-4 text-white relative z-10">
      <div className="container mx-auto max-w-4xl">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 md:mb-12 bg-clip-text text-transparent bg-gradient-to-r from-star-pink to-galaxy-blue"
        >
          My Academic Journey
        </motion.h2>

        <div className="relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-px h-full bg-light-glow/50"></div>
          </div>
          <div className="space-y-12">
            {resumeData.education.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative flex items-center justify-start"
              >
                <div className="flex-shrink-0 z-10 p-3 rounded-full bg-galaxy-blue text-white shadow-lg border-2 border-star-pink">
                  <FaGraduationCap size={20} />
                </div>
                <div className="ml-4 w-full md:w-3/4 p-6 rounded-lg bg-dark-nebula shadow-lg">
                  <h3 className="text-xl font-semibold text-light-glow">
                    {edu.institution}
                  </h3>
                  <p className="text-gray-400">{edu.degree}</p>
                  <p className="text-sm text-gray-500">
                    {edu.startDate} - {edu.endDate}
                  </p>
                  <p className="mt-2 text-gray-300">{edu.cgpa}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;