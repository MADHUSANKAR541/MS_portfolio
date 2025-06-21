'use client';

import { motion, Variants } from 'framer-motion';
import styles from './Contact.module.scss';
import { FaLinkedin, FaGithub, FaEnvelope, FaPhone } from 'react-icons/fa';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.3 }
  }
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

const Contact = () => {
  return (
    <motion.footer 
      id="contact" 
      className={styles.contact}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className={styles.container}>
        <motion.h2 variants={itemVariants} className={styles.title}>Get In Touch</motion.h2>
        <motion.p variants={itemVariants} className={styles.description}>
          I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of an ambitious vision.
        </motion.p>
        <div className={styles.contactInfo}>
          <motion.a href="mailto:madhusankar0a56@gmail.com" className={styles.infoItem} variants={itemVariants}>
            <FaEnvelope /> madhusankar0a56@gmail.com
          </motion.a>
          <motion.a href="tel:+919342311827" className={styles.infoItem} variants={itemVariants}>
            <FaPhone /> +91 9342311827
          </motion.a>
        </div>
        <div className={styles.socialLinks}>
          <motion.a href="https://www.linkedin.com/in/ms056" target="_blank" rel="noopener noreferrer" variants={itemVariants}><FaLinkedin /></motion.a>
          <motion.a href="https://github.com/MADHUSANKAR541" target="_blank" rel="noopener noreferrer" variants={itemVariants}><FaGithub /></motion.a>
        </div>
        <motion.div variants={itemVariants} className={styles.copy}>
          &copy; {new Date().getFullYear()} Madhu Sankar S. All Rights Reserved.
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Contact; 