'use client';

import { motion, Variants } from 'framer-motion';
import styles from './About.module.scss';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';

const About = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100 },
    },
  };

  return (
    <motion.section 
      id="about" 
      className={styles.about}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className={styles.container}>
        <div className={styles.textCol}>
          <motion.h2 variants={itemVariants} className={styles.title}>About Me</motion.h2>
          <motion.p variants={itemVariants} className={styles.description}>
            AI and full stack developer with over a year of industry experience on client projects, working with React and NestJS and integrating AI features into those applications. I now work at Infosys as a Specialist Programmer, building Agentic AI applications in Python with LangGraph, FastAPI and RAG. I also work on computer vision research, including a deepfake detection project, and hold a B.Tech in Artificial Intelligence and Data Science (2026) with a CGPA of 8.92.
          </motion.p>
          <motion.div variants={itemVariants} className={styles.socialLinks}>
            <a href="https://www.linkedin.com/in/ms056" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
            <a href="https://github.com/MADHUSANKAR541" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href="mailto:madhusankar0a56@gmail.com" aria-label="Email">
              <FaEnvelope />
            </a>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default About; 