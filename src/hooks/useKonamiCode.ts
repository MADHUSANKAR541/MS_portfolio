'use client';

import { useEffect, useState } from 'react';

const konamiCode = [
  'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
  'b', 'a'
];

export const useKonamiCode = (callback: () => void) => {
  const [keys, setKeys] = useState<string[]>([]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const newKeys = [...keys, e.key];

      if (newKeys.length > konamiCode.length) {
        newKeys.shift();
      }

      if (JSON.stringify(newKeys) === JSON.stringify(konamiCode)) {
        callback();
        setKeys([]); // Reset after successful entry
      } else {
        setKeys(newKeys);
      }
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [keys, callback]);
}; 