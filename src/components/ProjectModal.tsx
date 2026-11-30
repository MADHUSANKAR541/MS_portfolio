'use client';

import { motion, AnimatePresence, Variants } from 'framer-motion';
import styles from './ProjectModal.module.scss';
import { HiX } from 'react-icons/hi';
import Magnetic from './Magnetic';

// Define the type for a single project
type Project = {
  title: string;
  description: string;
  tech: string[];
  link?: string;
  liveLink?: string;
  badge?: string;
};

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const dropIn: Variants = {
  hidden: {
    y: "-100vh",
    opacity: 0,
  },
  visible: {
    y: "0",
    opacity: 1,
    transition: {
      duration: 0.1,
      type: "spring",
      damping: 25,
      stiffness: 500,
    },
  },
  exit: {
    y: "100vh",
    opacity: 0,
  },
};

const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        className={styles.overlay}
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className={styles.modal}
          variants={dropIn}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={(e) => e.stopPropagation()}
        >
          <h2>{project.title}</h2>
          <p>{project.description}</p>
          <div className={styles.techStack}>
            {project.tech.map((t, i) => (
              <span key={i} className={styles.techItem}>{t}</span>
            ))}
          </div>
          <div className={styles.modalActions}>
            {project.link && project.link !== '#' && (
              <Magnetic>
                <a href={project.link} target="_blank" rel="noopener noreferrer" className={styles.projectLink}>
                  View Project
                </a>
              </Magnetic>
            )}
            {project.liveLink && project.liveLink !== '#' && (
              <Magnetic>
                <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className={`${styles.projectLink} ${styles.liveLink}`}>
                  Live
                </a>
              </Magnetic>
            )}
          </div>
          <button onClick={onClose} className={styles.closeButton}>
            <HiX />
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProjectModal; 