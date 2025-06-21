'use client';

import styles from './HintCharacter.module.scss';
import { useState } from 'react';
import { FaInfoCircle } from 'react-icons/fa';

const HintCharacter = () => {
  const [showHint, setShowHint] = useState(false);

  return (
    <div
      className={styles.characterContainer}
      onMouseEnter={() => setShowHint(true)}
      onMouseLeave={() => setShowHint(false)}
    >
      <FaInfoCircle className={styles.infoIcon} size={40} color="#4F46E5" />
      {showHint && (
        <div className={styles.speechBubble}>
          Psst! Try the classic code... ↑↑↓↓←→←→BA
        </div>
      )}
    </div>
  );
};

export default HintCharacter; 