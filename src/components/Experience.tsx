'use client';

import { useRef } from 'react';
import { motion, Variants, useScroll, useTransform } from 'framer-motion';
import styles from './Experience.module.scss';

const experience = [
  {
    role: 'Specialist Programmer (L1)',
    company: 'Infosys, Mysore',
    duration: 'Aug 2026 – Present',
    description: [
      'Part of the Python – Agentic AI specialist programmer training programme. Completed all four stream assessments and the L&D assessment without retests.',
      'Worked on Agentic AI applications using Python, LangGraph, FastAPI, RAG, Qdrant, PostgreSQL, Redis and Docker',
    ],
  },
  {
    role: 'Software Developer Intern',
    company: 'C1x',
    duration: 'Mar 2025 – Apr 2026',
    description: [
      'Worked on two client projects, one of them for Microsoft Japan, covering full stack development (React, NestJS) and AI integration.',
      'Received a full-time offer from the company during my undergraduate studies.',
    ],
  },
  {
    role: 'Prompt Engineering Intern',
    company: 'Ozibook',
    duration: 'Dec 2024 – Mar 2025',
    description: [
      'Crafted and tested advanced AI prompts for real-world applications.',
      'Designed structured prompts with clear instructions, context and output formats to improve response relevance.',
      'Evaluated and refined generated outputs for accuracy, consistency and edge cases.',
    ],
  },
];

const itemVariants: Variants = {
  hidden: { x: -100, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.6, type: 'spring' } },
};

const Experience = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="experience" className={styles.experience}>
      <h2 className={styles.title}>Experience</h2>
      <div className={styles.timelineWrapper} ref={ref}>
        <motion.div
          className={styles.timelineLine}
          style={{ height: lineHeight }}
        />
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
                    '0 0 0px 0px var(--primary-color)',
                  ],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                  delay: index * 0.2,
                }}
              />
              <div className={styles.timelineContent}>
                <h3 className={styles.jobRole}>{job.role}</h3>
                <p className={styles.jobCompany}>
                  {job.company} | {job.duration}
                </p>
                {Array.isArray(job.description) ? (
                  <ul className={styles.jobDescription}>
                    {job.description.map((desc, i) => (
                      <li key={i}>{desc}</li>
                    ))}
                  </ul>
                ) : (
                  <p className={styles.jobDescription}>
                    {job.description}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;