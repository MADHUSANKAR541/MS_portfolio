'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import Tippy from '@tippyjs/react';
import Typewriter from 'typewriter-effect';
import styles from './Hero.module.scss';
import { FiArrowDown, FiGithub, FiLinkedin, FiInstagram, FiMail, FiPhone } from 'react-icons/fi';
import GenerativeBackground from './GenerativeBackground';
import { useSharedLenis } from '@/context/LenisContext';

const Hero = () => {
  const lenis = useSharedLenis();
  const [showArrow, setShowArrow] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setShowArrow(false);
      } else {
        setShowArrow(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    e.preventDefault();
    lenis?.scrollTo('#about', {
      duration: 1.5,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
  };

  return (
    <section className={styles.hero}>
      <GenerativeBackground />
      <div className={styles.heroContent}>
        <motion.div 
          className={styles.content}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.div 
            className={styles.greeting}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Hello, I&apos;m
          </motion.div>
          <motion.h1 
            className={styles.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Madhu Sankar S
          </motion.h1>
          <motion.div 
            className={styles.subtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {prefersReducedMotion ? (
              <span>AI and Full Stack Developer</span>
            ) : (
              <Typewriter
                options={{
                  strings: ['AI and Full Stack Developer', 'Agentic AI with Python', 'React and NestJS'],
                  autoStart: true,
                  loop: true,
                }}
              />
            )}
          </motion.div>
          <motion.div className={styles.socials}>
            <Tippy content="GitHub: MADHUSANKAR541" placement="top" theme="dark-preview">
              <a href="https://github.com/MADHUSANKAR541" target="_blank" rel="noopener noreferrer"><FiGithub /></a>
            </Tippy>
            <Tippy content="LinkedIn: ms056" placement="top" theme="dark-preview">
              <a href="https://www.linkedin.com/in/ms056" target="_blank" rel="noopener noreferrer"><FiLinkedin /></a>
            </Tippy>
            <Tippy content="Instagram: Choco_boy057" placement="top" theme="dark-preview">
              <a href="https://www.instagram.com/Choco_boy057/#" target="_blank" rel="noopener noreferrer"><FiInstagram /></a>
            </Tippy>
            <Tippy content="Email: madhusankar0a56@gmail.com" placement="top" theme="dark-preview">
              <a href="mailto:madhusankar0a56@gmail.com"><FiMail /></a>
            </Tippy>
            <Tippy content="Phone: +91 9342311827" placement="top" theme="dark-preview">
              <a href="tel:+919342311827"><FiPhone /></a>
            </Tippy>
          </motion.div>
        </motion.div>
      </div>
      <AnimatePresence>
        {showArrow && (
          <motion.div
            className={styles.scrollIndicatorWrapper}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <a href="#about" className={styles.scrollIndicator} onClick={handleScroll}>
              <FiArrowDown />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Hero; 