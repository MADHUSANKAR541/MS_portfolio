'use client';

import React, { useState, useEffect, ReactNode, useCallback } from 'react';
import { ThemeProvider } from '@/components/ThemeContext';
import { CursorProvider } from '@/components/CursorContext';
import CustomCursor from '@/components/CustomCursor';
import Header from '@/components/Header';
import { useKonamiCode } from '@/hooks/useKonamiCode';
import KonamiEffect from './KonamiEffect';
import { AnimatePresence } from 'framer-motion';
import ProjectModal from './ProjectModal';
import { ModalProvider, useModal } from '@/context/ModalContext';

const PageContent = ({ children }: { children: ReactNode }) => {
  const { selectedProject, setSelectedProject } = useModal();
  const [isClient, setIsClient] = useState(false);
  const [showKonami, setShowKonami] = useState(false);
  
  const onKonami = useCallback(() => {
    setShowKonami(true);
  }, []);

  useKonamiCode(onKonami);

  useEffect(() => {
    setIsClient(true);
  }, []);
  
  return (
    <ThemeProvider>
      <CursorProvider>
        {isClient && <CustomCursor />}
        {showKonami && <KonamiEffect onComplete={() => setShowKonami(false)} />}
        <Header />
        {children}
        <AnimatePresence>
          {selectedProject && (
            <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
          )}
        </AnimatePresence>
      </CursorProvider>
    </ThemeProvider>
  )
}

export default function PageWrapper({ children }: { children: ReactNode }) {
  return (
    <ModalProvider>
      <PageContent>{children}</PageContent>
    </ModalProvider>
  )
} 