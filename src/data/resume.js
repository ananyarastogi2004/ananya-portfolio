// src/data/resume.js
import campus from '../assets/campus.png';
import profile from '../assets/profile.jpg';
import fashion from '../assets/fashion.jpeg';
import ipl from '../assets/ipl.png';

export const resumeData = {
  personalInfo: {
    name: "Ananya Rastogi",
    title: "Software Engineer | Aspiring AI/ML Specialist",
    bio: "As a final-year engineering student, I'm passionate about building and innovating. My mission is to design and create solutions that push the boundaries of technology.",
    profileImage: profile,
    location: "New Delhi, India",
    email: "ananyarastogi.1703@gmail.com",
    phone: "+91-7982474834",
  },
  socialLinks: [
    {
      name: "GitHub",
      icon: "FaGithub",
      url: "https://github.com/ananyarastogi2004",
      username: "ananyarastogi2004",
    },
    {
      name: "LinkedIn",
      icon: "FaLinkedin",
      url: "https://www.linkedin.com/in/ananyarastogi2004/",
      username: "ananyarastogi2004",
    },
    {
      name: "Email",
      icon: "FaEnvelope",
      url: "mailto:ananyarastogi.1703@gmail.com",
      username: "ananyarastogi.1703@gmail.com",
    },
  ],
  skills: [
    { name: "Java", icon: "SiJava", category: "programming" },
    { name: "Python", icon: "FaPython", category: "programming" },
    { name: "HTML", icon: "FaHtml5", category: "programming" },
    { name: "CSS", icon: "FaCss3Alt", category: "programming" },
    { name: "Javascript", icon: "FaJs", category: "programming" },
    { name: "Flask", icon: "SiFlask", category: "frameworks" },
    { name: "Pandas", icon: "SiPandas", category: "libraries" },
    { name: "NumPy", icon: "SiNumpy", category: "libraries" },
    { name: "React", icon: "FaReact", category: "frameworks" },
    { name: "Node", icon: "FaNodeJs", category: "frameworks" },
    { name: "Git", icon: "FaGitAlt", category: "tools" },
    { name: "Figma", icon: "FaFigma", category: "tools" },
    { name: "Canva", icon: "SiCanva", category: "tools" },
  ],
  education: [
    {
      id: 1,
      degree: "B.Tech Computer Science Engineering AI",
      institution: "Indira Gandhi Delhi Technical University for Women, Delhi",
      location: "Delhi, India",
      startDate: "2022",
      endDate: "2026",
      cgpa: "8.83",
      description: "",
    },
    {
      id: 2,
      degree: "CBSE (XII)",
      institution: "ASN Sr Sec School, New Delhi",
      location: "New Delhi, India",
      startDate: "2022",
      endDate: "2022",
      cgpa: "95.8%",
      description: "",
    },
    {
      id: 3,
      degree: "CBSE (X)",
      institution: "ASN Sr Sec School, New Delhi",
      location: "New Delhi, India",
      startDate: "2020",
      endDate: "2020",
      cgpa: "93.8%",
      description: "",
    },
  ],
  experience: [
    {
      id: 1,
      title: "Technology, Data and Innovation Intern",
      company: "Deutsche Bank",
      location: "India",
      startDate: "June 2025",
      endDate: "July 2025",
      description: [
        "Developed a full-stack AI-powered incident management application using React and Tailwind CSS for a responsive frontend, and Flask with Python for a scalable backend, integrating T-5 and miniLM-L6-v2 models for query processing, enabling real-time incident tracking.",
        "Designed and implemented an interactive drill-down dashboard using React and Recharts to visualize 11k+ incident records extracted from Excel, providing robust analytics for leadership to gain a broader operational view.",
      ],
      technologies: [
        "React",
        "Tailwind CSS",
        "Flask",
        "Python",
        "Recharts",
        "AI Models",
      ],
    },
    {
      id: 2,
      title: "Research Intern",
      company: "SSPL, DRDO",
      location: "Delhi, India",
      startDate: "January 2025",
      endDate: "February 2025",
      description: [
        "Created a customer churn prediction model using machine learning techniques such as Decision Tree, Random Forest, and XGBoost during a winter internship at DRDO SSPL, Delhi.",
        "Optimized data preprocessing and class balancing with SMOTE, label encoding, and exploratory data analysis to enhance model performance and accuracy.",
      ],
      technologies: [
        "Machine Learning",
        "Decision Tree",
        "Random Forest",
        "XGBoost",
        "SMOTE",
      ],
    },
  ],
  projects: [
    {
      id: 1,
      title: "Campus Line Up",
      description:
        "A centralised platform showcasing college events with categorisation, real-time updates, and automated Instagram integration.",
      longDescription:
        "Campus Line-Up is a centralised platform showcasing college events with categorisation, real-time updates, and automated Instagram integration. I contributed as a core developer by designing responsive frontend components in React.js and implementing select backend features for seamless data flow and dynamic content rendering.",
      tech: ["MERN Stack", "React.js"],
      github: "https://github.com/ananyarastogi2004/campusLine-up",
      demo: "",
      image: campus,
      featured: true,
      status: "completed",
      startDate: "April 2025",
      endDate: "April 2025",
    },
    {
      id: 2,
      title: "Smart Fashion Assistant",
      description:
        "Crafted innovative fashion features including seasonal colour analysis and outfit completor during the Myntra Hackerramp hackathon event in a team of two.",
      longDescription:
        "Crafted innovative fashion features including seasonal colour analysis and outfit completor during the Myntra Hackerramp hackathon event in a team of two. Led the creation of the color analysis feature and processed Kaggle datasets to generate sample data for the features.",
      tech: ["Flutter", "Python", "Machine Learning"],
      github: "https://github.com/ananyarastogi2004/Myntra-Hackerramp",
      demo: "",
      image: fashion,
      featured: true,
      status: "completed",
      startDate: "July 2024",
      endDate: "July 2024",
    },
    {
      id: 3,
      title: "IPL Match Prediction",
      description:
        "Constructed and deployed an IPL Match Prediction model in a 3-person team.",
      longDescription:
        "Constructed and deployed an IPL Match Prediction model in a 3-person team. The model predicts the IPL Match Score using various ML algorithms and forecasts the IPL Match Winning Probability with logistic regression.",
      tech: ["Machine Learning", "Deep Learning", "Streamlit"],
      github: "https://github.com/ananyarastogi2004/IPL_Match_Prediction",
      demo: "",
      image: ipl,
      featured: false,
      status: "completed",
      startDate: "August 2023",
      endDate: "August 2023",
    },
  ],
  certifications: [],
  achievements: [
    {
      id: 1,
      title: "Myntra Hacker Ramp 2024",
      description:
        "Shortlisted among the top 1200 teams out of 6000+ nationwide in the ideation round and advanced to the prototype round.",
      date: "2024",
    },
    {
      id: 2,
      title: "Google Cloud Study Jam 2024",
      description:
        "Participated and completed the program, gaining skills in prompt designing and developing GenAI apps. Earned four badges by completing Qwiklabs on Google Cloud.",
      date: "2024",
    },
    {
      id: 3,
      title: "Celestial-Themed Netflix UI",
      description:
        "Designed an intuitive, celestial-themed UI similar to Netflix using Figma during the no-code Hackathon, as part of a three-member team, reaching the top 10 out of 60+ teams.",
      date: "2024",
    },
  ],
};
export default resumeData;