'use client';

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
  useCallback,
  useEffect,
} from 'react';
import type { Resume } from '@/lib/types';
import { initialResumeData, emptyResumeData } from '@/lib/initial-data';

type ResumeContextType = {
  resume: Resume;
  updateResume: (newResume: Partial<Resume>) => void;
  setResume: (newResume: Resume) => void;
};

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

const RESUME_STORAGE_KEY = 'resume-data';

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [resume, setResumeState] = useState<Resume>(emptyResumeData);

  // Load resume from local storage on initial client render
  useEffect(() => {
    try {
      const storedResume = localStorage.getItem(RESUME_STORAGE_KEY);
      if (storedResume) {
        setResumeState(JSON.parse(storedResume));
      } else {
        // If no data in storage, use the initial placeholder data
        setResumeState(initialResumeData);
      }
    } catch (error) {
      console.error('Failed to load resume from local storage', error);
      // Fallback to initial data on error
      setResumeState(initialResumeData);
    }
  }, []);

  const updateResume = useCallback((newResumeData: Partial<Resume>) => {
    setResumeState((prev) => {
      const updatedResume = { ...prev, ...newResumeData };
      try {
        localStorage.setItem(RESUME_STORAGE_KEY, JSON.stringify(updatedResume));
      } catch (error) {
        console.error('Failed to save resume to local storage', error);
      }
      return updatedResume;
    });
  }, []);

  const setResume = useCallback((newResumeData: Resume) => {
    setResumeState(newResumeData);
    try {
      localStorage.setItem(RESUME_STORAGE_KEY, JSON.stringify(newResumeData));
    } catch (error) {
      console.error('Failed to save resume to local storage', error);
    }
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
