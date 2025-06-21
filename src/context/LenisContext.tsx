'use client';

import { createContext, useContext, ReactNode, useState, useEffect } from 'react';
import Lenis from '@studio-freight/lenis';

interface LenisContextType {
  lenis: Lenis | null;
}

export const LenisContext = createContext<LenisContextType | undefined>(undefined);

export const LenisProvider = ({ children }: { children: ReactNode }) => {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const newLenis = new Lenis();
    setLenis(newLenis);

    function raf(time: number) {
      newLenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      newLenis.destroy();
      setLenis(null);
    };
  }, []);

  return (
    <LenisContext.Provider value={{ lenis }}>
      {children}
    </LenisContext.Provider>
  );
};

export const useSharedLenis = () => {
  const context = useContext(LenisContext);
  if (context === undefined) {
    throw new Error('useSharedLenis must be used within a LenisProvider');
  }
  return context.lenis;
}; 