'use client';

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Resume } from '@/lib/types';
import { initialResumeData } from '@/lib/initial-data';

type ResumeContextType = {
  resume: Resume;
  updateResume: (newResume: Partial<Resume>) => void;
  setResume: (newResume: Resume) => void;
};

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

const RESUME_STORAGE_KEY = 'resumeData';

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [resume, setResumeState] = useState<Resume>(initialResumeData);
  const [isHydrated, setIsHydrated] = useState(false);

  // Load state from localStorage on mount
  useEffect(() => {
    try {
      const item = window.localStorage.getItem(RESUME_STORAGE_KEY);
      if (item) {
        setResumeState(JSON.parse(item));
      }
    } catch (error) {
      console.error('Failed to load resume from localStorage', error);
    }
    setIsHydrated(true);
  }, []);

  // Save state to localStorage on every change
  useEffect(() => {
    if (isHydrated) {
      try {
        window.localStorage.setItem(RESUME_STORAGE_KEY, JSON.stringify(resume));
      } catch (error) {
        console.error('Failed to save resume to localStorage', error);
      }
    }
  }, [resume, isHydrated]);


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
