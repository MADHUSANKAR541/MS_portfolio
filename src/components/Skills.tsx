'use client';

import { motion, Variants } from 'framer-motion';
import styles from './Skills.module.scss';
import HintCharacter from './HintCharacter';

const skillGroups = [
  {
    title: 'Languages',
    skills: ['Python', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    title: 'Full Stack',
    skills: [
      'React.js',
      'Next.js',
      'NestJS',
      'FastAPI',
      'REST APIs',
      'Microservices',
    ],
  },
  {
    title: 'AI / ML',
    skills: [
      'Generative AI',
      'Agentic AI',
      'LangChain',
      'LangGraph',
      'RAG',
      'MCP',
      'A2A Protocol',
      'Machine Learning',
      'Deep Learning',
      'CNN',
      'LSTM',
    ],
  },
  {
    title: 'Databases',
    skills: ['PostgreSQL', 'MongoDB', 'Redis', 'Qdrant'],
  },
  {
    title: 'DevOps and Cloud',
    skills: ['Git', 'GitLab', 'Docker', 'Kubernetes', 'CI/CD', 'AWS Bedrock'],
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { scale: 0.5, opacity: 0 },
  visible: { scale: 1, opacity: 1 },
};

const Skills = () => {
  return (
    <motion.section
      id="skills"
      className={styles.skills}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <h2 className={styles.title}>Technical Skills</h2>
      <div className={styles.grid}>
        {skillGroups.map((group, index) => (
          <div key={index} className={styles.skillGroup}>
            <h3 className={styles.groupTitle}>{group.title}</h3>
            <div className={styles.chipContainer}>
              {group.skills.map((skill, idx) => (
                <motion.div
                  key={idx}
                  className={styles.skillChip}
                  variants={itemVariants}
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <HintCharacter />
    </motion.section>
  );
};

export default Skills;