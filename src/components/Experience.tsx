'use client';

import { useRef } from 'react';
import { motion, Variants, useScroll, useTransform } from 'framer-motion';
import styles from './Experience.module.scss';

const experience = [
  {
    role: "Software Developer Intern",
    company: "C1x",
    duration: "Ongoing",
    description: "Developed responsive frontend components with a focus on scalability and performance."
  },
  {
    role: "Prompt Engineering Intern",
    company: "Ozibook",
    duration: "Dec 2024 – Mar 2025",
    description: "Crafted and tested advanced AI prompts for real-world applications."
  },
  {
    role: "Machine Learning Intern",
    company: "Ybi Foundations",
    duration: "June 2024",
    description: "Built and deployed industry-specific ML models with robust preprocessing and evaluation."
  },
  {
    role: "Python Intern",
    company: "SystemTron",
    duration: "May 2024",
    description: "Automated tasks using Python scripts to streamline internal workflows."
  }
];

const itemVariants: Variants = {
  hidden: { x: -100, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.6, type: 'spring' } }
};

const Experience = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="experience" className={styles.experience}>
      <h2 className={styles.title}>Experience</h2>
      <div className={styles.timelineWrapper} ref={ref}>
        <motion.div className={styles.timelineLine} style={{ height: lineHeight }} />
        <div className={styles.timeline}>
          {experience.map((job, index) => (
            <motion.div
              key={index}
              className={styles.timelineItem}
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
            >
              <motion.div
                className={styles.timelineDot}
                animate={{
                  scale: [1, 1.2, 1],
                  boxShadow: [
                    '0 0 0px 0px var(--primary-color)',
                    '0 0 16px 4px var(--primary-color)',
                    '0 0 0px 0px var(--primary-color)'
                  ]
                }}
                transition={{ repeat: Infinity, duration: 2, delay: index * 0.2 }}
              />
              <div className={styles.timelineContent}>
                <h3 className={styles.jobRole}>{job.role}</h3>
                <p className={styles.jobCompany}>{job.company} | {job.duration}</p>
                <p className={styles.jobDescription}>{job.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience; 