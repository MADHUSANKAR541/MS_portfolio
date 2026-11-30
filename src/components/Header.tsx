'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import styles from './Header.module.scss';
import ThemeToggleButton from './ThemeToggleButton';
import Magnetic from './Magnetic';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuVariants = {
    hidden: { opacity: 0, x: '-100%' },
    visible: { opacity: 1, x: 0, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.header 
      className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          MS
        </Link>
        <div className={styles.rightSection}>
          <nav className={styles.desktopNav}>
            <Magnetic><Link href="#about">About</Link></Magnetic>
            <Magnetic><Link href="#projects">Projects</Link></Magnetic>
            <Magnetic><Link href="#experience">Experience</Link></Magnetic>
            <Magnetic><Link href="#contact">Contact</Link></Magnetic>
          </nav>
          <div className={styles.themeToggleWrapper}>
            <Magnetic><ThemeToggleButton /></Magnetic>
          </div>
        </div>
        <div className={styles.mobileNav}>
          <Magnetic><ThemeToggleButton /></Magnetic>
          <Magnetic>
            <button onClick={toggleMenu} className={styles.menuButton}>
              {isOpen ? <HiX /> : <HiMenu />}
            </button>
          </Magnetic>
          {isOpen && (
            <motion.div 
              className={styles.mobileMenu}
              variants={menuVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
            >
              <Magnetic><motion.a href="#about" onClick={toggleMenu} variants={itemVariants}>About</motion.a></Magnetic>
              <Magnetic><motion.a href="#projects" onClick={toggleMenu} variants={itemVariants}>Projects</motion.a></Magnetic>
              <Magnetic><motion.a href="#experience" onClick={toggleMenu} variants={itemVariants}>Experience</motion.a></Magnetic>
              <Magnetic><motion.a href="#contact" onClick={toggleMenu} variants={itemVariants}>Contact</motion.a></Magnetic>
            </motion.div>
          )}
        </div>
      </div>
    </motion.header>
  );
};

export default Header; 