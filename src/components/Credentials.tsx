'use client';

import { motion, Variants } from 'framer-motion';
import styles from './Credentials.module.scss';
import { FaGraduationCap, FaCertificate } from 'react-icons/fa';

const education = {
  institution: "St. Joseph's Institute of Technology, Chennai",
  degree: "B.Tech in Artificial Intelligence and Data Science",
  year: "2022 – 2026",
  cgpa: "8.92",
};

const certifications = [
  {
    title: 'Next Gen Leaders Program',
    issuer: 'DWDG',
    url: '#',
  },
  {
    title: 'Database Management System',
    issuer: 'NPTEL',
    url: '#',
  },
  {
    title: 'Java Programming',
    issuer: 'NPTEL',
    url: '#',
  },
  {
    title: 'OpenAI Generative AI',
    issuer: 'Infosys',
    url: '#',
  },
  {
    title: 'Introduction to MongoDB',
    issuer: 'MongoDB',
    url: '#',
  },
  {
    title: 'IIT Bombay Java Certification',
    issuer: 'IIT Bombay',
    url: '#',
  },
  {
    title: 'Raspberry Pi Course Certificate',
    issuer: '',
    url: '#',
  },
];

const achievements = [
  {
    title: 'Winner, Thiran national hackathon',
    organiser: 'Sri Eshwar College of Engineering',
    detail: '2025',
  },
  {
    title: 'Winner, Blaze the Trail 2.0',
    organiser: "St. Joseph's Institute of Technology",
    detail: '2025',
  },
  {
    title: 'Best Outgoing Student',
    organiser: 'Department of AI and Data Science',
  },
  {
    title: 'Award winner at AI Frenzy',
    organiser: 'Digital art project',
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.3 }
  }
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

const Credentials = () => {
  return (
    <motion.section 
      id="credentials" 
      className={styles.credentials}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <h2 className={styles.title}>Credentials</h2>
      <div className={styles.grid}>
        <motion.div className={styles.education} variants={itemVariants}>
          <h3 className={styles.subTitle}><FaGraduationCap /> Education</h3>
          <h4>{education.institution}</h4>
          <p>{education.degree}</p>
          <p>{education.year}</p>
          <p>CGPA: {education.cgpa}</p>
        </motion.div>
        <motion.div className={styles.certifications} variants={itemVariants}>
          <h3 className={styles.subTitle}><FaCertificate /> Certifications</h3>
          <ul>
            {certifications.map((cert, idx) => (
              <li key={idx}>
                <span className={styles.certTitle}>{cert.title}</span>
                {cert.issuer && <span className={styles.issuer}> &ndash; {cert.issuer}</span>}
                <br />
                <a href={cert.url} target="_blank" rel="noopener noreferrer" className={styles.link}>
                  View Certificate
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
        <motion.div className={styles.achievements} variants={itemVariants}>
          <h3 className={styles.subTitle}>Achievements</h3>
          <ul>
            {achievements.map((achievement) => (
              <li key={achievement.title} className={styles.achievementCard}>
                <strong>{achievement.title}</strong>
                <span className={styles.achievementOrganiser}>
                  {' '}&ndash; {achievement.organiser}
                </span>
                {achievement.detail && (
                  <span className={styles.achievementDetail}> | {achievement.detail}</span>
                )}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Credentials; 