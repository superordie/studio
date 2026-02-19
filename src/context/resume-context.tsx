'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Resume } from '@/lib/types';
import { initialResumeData } from '@/lib/initial-data';

type ResumeContextType = {
  resume: Resume;
  updateResume: (newResume: Partial<Resume>) => void;
  setResume: (newResume: Resume) => void;
};

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [resume, setResumeState] = useState<Resume>(initialResumeData);

  const updateResume = (newResume: Partial<Resume>) => {
    setResumeState((prev) => ({ ...prev, ...newResume }));
  };

  const setResume = (newResume: Resume) => {
    setResumeState(newResume);
  };

  return (
    <ResumeContext.Provider value={{ resume, updateResume, setResume }}>
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const context = useContext(ResumeContext);
  if (context === undefined) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
}
