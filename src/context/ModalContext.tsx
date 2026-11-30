'use client';

import React, { createContext, useState, useContext, ReactNode } from 'react';

// Define the type for a single project
type Project = {
  title: string;
  description: string;
  tech: string[];
  link?: string;
  liveLink?: string;
  badge?: string;
};

interface ModalContextType {
  selectedProject: Project | null;
  setSelectedProject: (project: Project | null) => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider = ({ children }: { children: ReactNode }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <ModalContext.Provider value={{ selectedProject, setSelectedProject }}>
      {children}
    </ModalContext.Provider>
  );
};

export const useModal = () => {
  const context = useContext(ModalContext);
  if (context === undefined) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context;
}; 