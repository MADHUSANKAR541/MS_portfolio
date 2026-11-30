'use client';

import { motion, Variants } from 'framer-motion';
import styles from './Skills.module.scss';
import { 
  FaPython, FaJava, FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaGitAlt, FaGithub, FaDatabase 
} from 'react-icons/fa';
import { SiTypescript, SiNextdotjs, SiSass, SiNumpy, SiPandas, SiElasticsearch } from 'react-icons/si';
import { CgCPlusPlus } from 'react-icons/cg';
import { AiOutlineHighlight } from 'react-icons/ai';
import HintCharacter from './HintCharacter';

const skills = [
  { name: 'Python', icon: <FaPython /> },
  { name: 'C', icon: <CgCPlusPlus /> },
  { name: 'Java', icon: <FaJava /> },
  { name: 'SQL', icon: <FaDatabase /> },
  { name: 'TypeScript', icon: <SiTypescript /> },
  { name: 'HTML', icon: <FaHtml5 /> },
  { name: 'CSS', icon: <FaCss3Alt /> },
  { name: 'JavaScript', icon: <FaJsSquare /> },
  { name: 'React', icon: <FaReact /> },
  { name: 'Next.js', icon: <SiNextdotjs /> },
  { name: 'Prompt Engineering', icon: <AiOutlineHighlight /> },
  { name: 'NumPy', icon: <SiNumpy /> },
  { name: 'Pandas', icon: <SiPandas /> },
  { name: 'SCSS', icon: <SiSass /> },
  { name: 'Elasticsearch', icon: <SiElasticsearch /> },
  { name: 'Git', icon: <FaGitAlt /> },
  { name: 'GitHub', icon: <FaGithub /> },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants: Variants = {
  hidden: { scale: 0.5, opacity: 0 },
  visible: { scale: 1, opacity: 1 }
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
        {skills.map((skill, index) => (
          <motion.div key={index} className={styles.skillCard} variants={itemVariants}>
            <div className={styles.skillIcon}>{skill.icon}</div>
            <span className={styles.skillName}>{skill.name}</span>
          </motion.div>
        ))}
      </div>
      <HintCharacter />
    </motion.section>
  );
};

export default Skills; 