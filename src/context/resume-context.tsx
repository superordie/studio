'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
  useCallback,
} from 'react';
import type { Resume } from '@/lib/types';
import { initialResumeData } from '@/lib/initial-data';
import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { useUser, useFirestore, useAuth } from '@/firebase';

type ResumeContextType = {
  resume: Resume;
  updateResume: (newResume: Partial<Resume>) => void;
  setResume: (newResume: Resume) => void;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
};

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [resume, setResumeState] = useState<Resume>(initialResumeData);
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const auth = useAuth();

  useEffect(() => {
    if (user && firestore) {
      const docRef = doc(firestore, 'users', user.uid);
      const unsubscribe = onSnapshot(
        docRef,
        async (docSnap) => {
          if (docSnap.exists()) {
            setResumeState(docSnap.data() as Resume);
          } else {
            const initialDataForUser = {
              ...initialResumeData,
              basics: {
                ...initialResumeData.basics,
                email: user.email || '',
                name: user.displayName || '',
              },
            };
            await setDoc(docRef, initialDataForUser);
            setResumeState(initialDataForUser);
          }
        },
        (error) => {
          console.error('Firestore snapshot error:', error);
        }
      );
      return () => unsubscribe();
    } else if (!isUserLoading) {
      setResumeState(initialResumeData);
    }
  }, [user, firestore, isUserLoading]);

  const updateResume = useCallback(
    async (newResumeData: Partial<Resume>) => {
      if (user && firestore) {
        const docRef = doc(firestore, 'users', user.uid);
        setResumeState((prev) => ({ ...prev, ...newResumeData }));
        await setDoc(docRef, newResumeData, { merge: true });
      }
    },
    [user, firestore]
  );

  const setResume = useCallback(
    async (newResumeData: Resume) => {
      if (user && firestore) {
        const docRef = doc(firestore, 'users', user.uid);
        setResumeState(newResumeData);
        await setDoc(docRef, newResumeData);
      }
    },
    [user, firestore]
  );

  const signIn = async () => {
    if (!auth) return;
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  const signOut = async () => {
    if (!auth) return;
    await firebaseSignOut(auth);
  };

  const value = {
    resume,
    updateResume,
    setResume,
    signIn,
    signOut,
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
