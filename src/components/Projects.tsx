'use client';

import { motion, Variants } from 'framer-motion';
import styles from './Projects.module.scss';
import Magnetic from './Magnetic';
import { useModal } from '@/context/ModalContext';

const projects = [
  {
    title: 'AI-Based Deepfake Detection Using Physiological Signals',
    description:
      'Detects manipulated videos by analysing subtle facial skin colour changes caused by blood circulation, using remote photoplethysmography (rPPG) and physiological signal patterns.',
    tech: ['Python', 'Computer Vision', 'AI', 'Signal Analysis'],
    badge: 'Ongoing',
    link: '',
  },
  {
    title: 'Bearing Fault Diagnosis Using CNN and LSTM',
    description:
      'Uses CNN for feature extraction and LSTM for temporal patterns, aimed at predictive maintenance.',
    tech: ['Python', 'CNN', 'LSTM', 'Deep Learning'],
    badge: 'Final-year project',
  },
  {
    title: 'GreenShift - Carbon Neutrality Platform',
    description:
      'AI-powered system to quantify emissions in Indian coal mines and suggest reduction strategies.',
    tech: ['AI', 'Machine Learning'],
  },
  {
    title: 'Synesthetic Experience Generator',
    description:
      'Converts audio into real-time visual waveforms to assist people with hearing impairments.',
    tech: ['JavaScript', 'Web Speech API'],
    link: 'https://github.com/MADHUSANKAR541/SynestheticGen',
    liveLink: 'https://madhusankar541.github.io/SynestheticGen/',
  },
  {
    title: 'Taskify - Minimalist To-Do Web App',
    description:
      'A secure, responsive task management app with real-time filtering and user authentication.',
    tech: ['React', 'Next.js', 'Elasticsearch', 'Clerk.dev'],
    link: 'https://github.com/MADHUSANKAR541/todoapp',
    liveLink: 'https://todoapp-plum-seven.vercel.app/',
  },
  {
    title: 'The Journal App',
    description:
      'A full-featured journaling application with rich text editing and secure authentication.',
    tech: ['Next.js', 'AI', 'Prisma', 'Clerk.dev'],
    link: 'https://github.com/MADHUSANKAR541/task-journal',
    liveLink: 'https://task-journal-kappa.vercel.app/',
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

const Projects = () => {
  const { setSelectedProject } = useModal();

  return (
    <motion.section
      id="projects"
      className={styles.projects}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <h2 className={styles.title}>Projects</h2>
      <motion.div className={styles.grid} variants={containerVariants}>
        {projects.map((project, index) => (
          <Magnetic key={index}>
            <motion.div
              className={styles.card}
              variants={itemVariants}
              onClick={() => setSelectedProject(project)}
            >
              <div className={styles.cardContent}>
                {project.badge && (
                  <span className={styles.badge}>{project.badge}</span>
                )}
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDescription}>
                  {project.description}
                </p>
              </div>
              <div className={styles.cardFooter}>
                <div className={styles.techStack}>
                  {project.tech.map((t, i) => (
                    <span key={i} className={styles.techItem}>
                      {t}
                    </span>
                  ))}
                </div>
                {(project.link || project.liveLink) && (
                  <div className={styles.projectLink}>View Details</div>
                )}
              </div>
            </motion.div>
          </Magnetic>
        ))}
      </motion.div>
      {/* TODO: Identify the project names used for the Thiran and Blaze the Trail 2.0 wins before adding Hackathon winner badges. */}
    </motion.section>
  );
};

export default Projects;