'use client';

import { motion } from 'framer-motion';
import { useMousePosition } from '@/hooks/useMousePosition';
import { useCursor } from '@/components/CursorContext';
import styles from './CustomCursor.module.scss';

const CustomCursor = () => {
  const { x, y } = useMousePosition();
  const { cursorVariant } = useCursor();

  const variants = {
    default: {
      x: x - 8,
      y: y - 8,
      width: 16,
      height: 16,
      backgroundColor: 'transparent',
      mixBlendMode: 'difference',
    },
    link: {
      x: x - 25,
      y: y - 25,
      width: 50,
      height: 50,
      backgroundColor: 'var(--primary-color)',
      mixBlendMode: 'difference',
    }
  };

  return (
    <motion.div
      className={styles.customCursor}
      variants={variants}
      animate={cursorVariant}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
    />
  );
};

export default CustomCursor; 