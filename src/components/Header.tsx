'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import styles from './Header.module.scss';
import ThemeToggleButton from './ThemeToggleButton';
import Magnetic from './Magnetic';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sectionIds = navItems.map((item) => item.href.slice(1));
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 160) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    handleScroll();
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
            {navItems.map((item) => (
              <Magnetic key={item.label}>
                <Link
                  href={item.href}
                  className={activeSection === item.href.slice(1) ? styles.active : ''}
                >
                  {item.label}
                </Link>
              </Magnetic>
            ))}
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
              {navItems.map((item) => (
                <Magnetic key={item.label}>
                  <motion.a
                    href={item.href}
                    onClick={toggleMenu}
                    variants={itemVariants}
                    className={activeSection === item.href.slice(1) ? styles.active : ''}
                  >
                    {item.label}
                  </motion.a>
                </Magnetic>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </motion.header>
  );
};

export default Header; 