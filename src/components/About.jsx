import React from "react";
import { motion } from "framer-motion";
import {
  FaPython,
  FaReact,
  FaJs,
  FaNodeJs,
  FaJava,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaFigma,
} from "react-icons/fa";
import {
  SiFlask,
  SiPandas,
  SiNumpy,
  SiCanva,
  SiTensorflow,
  SiArduino,
  SiCplusplus,
  SiScikitlearn,
} from "react-icons/si";
import { resumeData } from "../data/resume";

// Icon mapping for dynamic icons
const iconMap = {
  FaPython: <FaPython />,
  FaReact: <FaReact />,
  FaJs: <FaJs />,
  FaNodeJs: <FaNodeJs />,
  FaJava: <FaJava />,
  FaHtml5: <FaHtml5 />,
  FaCss3Alt: <FaCss3Alt />,
  FaGitAlt: <FaGitAlt />,
  FaFigma: <FaFigma />,
  SiFlask: <SiFlask />,
  SiPandas: <SiPandas />,
  SiNumpy: <SiNumpy />,
  SiCanva: <SiCanva />,
  SiTensorflow: <SiTensorflow />,
  SiArduino: <SiArduino />,
  SiCplusplus: <SiCplusplus />,
  SiScikitlearn: <SiScikitlearn />,
};

const About = () => {
  return (
    <section id="about" className="py-12 md:py-20 px-4 text-white relative z-10">
      <div className="container mx-auto max-w-5xl">
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 md:mb-12 bg-clip-text text-transparent bg-gradient-to-r from-star-pink to-galaxy-blue"
        >
          About Me
        </motion.h2>

        <div className="flex flex-col md:flex-row items-center md:items-start md:space-x-12 space-y-8 md:space-y-0">
          {/* Profile Picture */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex-shrink-0 w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full border-4 border-light-glow shadow-lg overflow-hidden mx-auto md:mx-0 md:order-none"
          >
            <img
              src={resumeData.personalInfo.profileImage}
              alt={resumeData.personalInfo.name}
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Bio + Skills */}
          <div className="flex-1 text-center md:text-left md:ml-10">
            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-base sm:text-lg text-gray-300 mb-6 leading-relaxed"
            >
              Hi there, my name is <span className="bg-clip-text text-transparent bg-gradient-to-r from-star-pink to-galaxy-blue drop-shadow-lg font-bold text-2xl">Ananya Rastogi</span>, and I am a final-year engineering student passionate about building and innovating. My mission is to design and create solutions that push the boundaries of technology.
            </motion.p>

            {/* Skills Heading */}
            <motion.h3
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg sm:text-xl md:text-2xl font-semibold mb-4 text-light-glow"
            >
              My Tech Arsenal
            </motion.h3>

            {/* Skills Grid */}
            <div className="flex flex-wrap justify-center md:justify-start gap-3 sm:gap-4">
              {resumeData.skills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="flex items-center space-x-2 bg-dark-nebula px-3 py-2 sm:px-4 sm:py-3 rounded-full shadow-md transition-all duration-300 hover:bg-light-glow hover:scale-105"
                >
                  <span className="text-lg sm:text-xl text-white">
                    {iconMap[skill.icon]}
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-gray-200">
                    {skill.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;