'use client';

import { motion } from 'framer-motion';
import styles from './KonamiEffect.module.scss';
import { 
  FaPython, FaJava, FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaGitAlt, FaGithub, FaDatabase 
} from 'react-icons/fa';
import { SiTypescript, SiNextdotjs, SiSass, SiNumpy, SiPandas, SiElasticsearch } from 'react-icons/si';
import { CgCPlusPlus } from 'react-icons/cg';
import { AiOutlineHighlight } from 'react-icons/ai';
import { useEffect } from 'react';

const iconComponents = [
  FaPython, CgCPlusPlus, FaJava, FaDatabase, SiTypescript,
  FaHtml5, FaCss3Alt, FaJsSquare, FaReact, SiNextdotjs,
  AiOutlineHighlight, SiNumpy, SiPandas, SiSass, 
  SiElasticsearch, FaGitAlt, FaGithub
];

const KonamiEffect = ({ onComplete }: { onComplete: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 5000); // Effect lasts for 5 seconds
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className={styles.container}>
      {iconComponents.map((Icon, index) => (
        <motion.div
          key={index}
          className={styles.icon}
          initial={{ 
            x: Math.random() * window.innerWidth, 
            y: -100,
            rotate: Math.random() * 360
          }}
          animate={{
            x: Math.random() * window.innerWidth,
            y: window.innerHeight + 100,
            rotate: Math.random() * 360 + 360,
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            ease: 'linear',
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        >
          <Icon />
        </motion.div>
      ))}
    </div>
  );
};

export default KonamiEffect; 