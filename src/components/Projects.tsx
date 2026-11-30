'use client';

import { motion, Variants } from 'framer-motion';
import styles from './Projects.module.scss';
import Magnetic from './Magnetic';
import { useModal } from '@/context/ModalContext';

const projects = [
  
  {
    title: "Taskify - Minimalist To-Do Web App",
    description: "A secure, responsive task management app with real-time filtering and user authentication.",
    tech: ["React", "Next.js", "Elasticsearch", "Clerk.dev"],
    link: "https://github.com/MADHUSANKAR541/todoapp",
    liveLink: "https://todoapp-plum-seven.vercel.app/"
  },

  {
    title: "AI-Powered Digital Art Creation",
    description: "Award Winning Project @ AI Frenzy. Explored creative prompt engineering to generate AI-based digital artworks.",
    tech: ["Prompt Engineering", "GenAI"],
    link: "#",
    liveLink: "#"
  },
  
  {
    title: "The Journal App",
    description: "A full-featured journaling application with rich text editing and secure authentication.",
    tech: ["Next.js", "AI", "Prisma", "Clerk.dev"],
    link: "https://github.com/MADHUSANKAR541/task-journal",
    liveLink: "https://task-journal-kappa.vercel.app/"
  },
  {
    title: "Synesthetic Experience Generator",
    description: "Converts audio into real-time visual waveforms to assist people with hearing impairments.",
    tech: ["JavaScript", "Web Speech API"],
    link: "https://github.com/MADHUSANKAR541/SynestheticGen",
    liveLink: "https://madhusankar541.github.io/SynestheticGen/"
  },
  {
    title: "My Portfolio",
    description: "The interactive portfolio you are currently viewing, built with Next.js, Framer Motion, and tsparticles for the generative background.",
    tech: ["Next.js", "React", "TypeScript", "SCSS", "Framer Motion"],
    link: "https://github.com/MADHUSANKAR541/portfolio"
  },
  {
    title: "Prompt Engineering for Creative Design",
    description: "Applied GenAI to design sugar cube patterns with innovative AI prompts and analytics.",
    tech: ["GenAI", "Prompt Engineering"],
    link: "#"
  },
  {
    title: "VCatalyst - Startup Accelerator Platform",
    description: "A platform supporting startup growth using mentorship tools and data analytics.",
    tech: ["React", "Data Analytics"],
    link: "#"
  },
  {
    title: "GreenShift - Carbon Neutrality Platform",
    description: "AI-powered system to quantify emissions in Indian coal mines and suggest reduction strategies.",
    tech: ["AI", "Machine Learning"],
    link: "#"
  },
  
  {
    title: "LearnX - Interactive Learning Platform",
    description: "Live collaboration features with React to boost real-time learning engagement.",
    tech: ["React"],
    link: "#"
  },
  {
    title: "Hack A Bot - RPA Automation",
    description: "Automated certificate generation using UiPath Studio and Orchestrator.",
    tech: ["RPA", "UiPath"],
    link: "#"
  },
  
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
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
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDescription}>{project.description}</p>
              </div>
              <div className={styles.cardFooter}>
                <div className={styles.techStack}>
                  {project.tech.map((t, i) => (
                    <span key={i} className={styles.techItem}>{t}</span>
                  ))}
                </div>
                <div className={styles.projectLink}>
                  View Details
                </div>
              </div>
            </motion.div>
          </Magnetic>
        ))}
      </motion.div>
    </motion.section>
  );
};

export default Projects; 