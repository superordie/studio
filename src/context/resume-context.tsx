'use client';

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
  useCallback,
} from 'react';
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

  const updateResume = useCallback((newResumeData: Partial<Resume>) => {
    setResumeState((prev) => ({ ...prev, ...newResumeData }));
  }, []);

  const setResume = useCallback((newResumeData: Resume) => {
    setResumeState(newResumeData);
  }, []);

  const value = {
    resume,
    updateResume,
    setResume,
  };

  return (
    <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>
  );
}

export function useResume() {
  const context = useContext(ResumeContext);
  if (context === undefined) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
}
