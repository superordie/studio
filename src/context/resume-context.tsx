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
import { auth, db } from '@/firebase/client';
import {
  onAuthStateChanged,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  type User,
} from 'firebase/auth';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';

type ResumeContextType = {
  resume: Resume;
  updateResume: (newResume: Partial<Resume>) => void;
  setResume: (newResume: Resume) => void;
  user: User | null;
  loading: boolean;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
};

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [resume, setResumeState] = useState<Resume>(initialResumeData);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (user) {
      setLoading(true);
      const docRef = doc(db, 'users', user.uid);
      const unsubscribe = onSnapshot(
        docRef,
        async (docSnap) => {
          if (docSnap.exists()) {
            setResumeState(docSnap.data() as Resume);
          } else {
            await setDoc(docRef, initialResumeData);
            setResumeState(initialResumeData);
          }
          setLoading(false);
        },
        (error) => {
          console.error('Firestore snapshot error:', error);
          setLoading(false);
        }
      );
      return () => unsubscribe();
    } else {
      setResumeState(initialResumeData);
    }
  }, [user]);

  const updateResume = useCallback(
    async (newResumeData: Partial<Resume>) => {
      if (user) {
        const docRef = doc(db, 'users', user.uid);
        // We optimistically update the local state for a snappier UI
        setResumeState(prev => ({...prev, ...newResumeData}));
        await setDoc(docRef, newResumeData, { merge: true });
      }
    },
    [user]
  );

  const setResume = useCallback(
    async (newResumeData: Resume) => {
      if (user) {
        const docRef = doc(db, 'users', user.uid);
        setResumeState(newResumeData);
        await setDoc(docRef, newResumeData);
      }
    },
    [user]
  );

  const signIn = async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  const signOutUser = async () => {
    await signOut(auth);
  };

  const value = {
    resume,
    updateResume,
    setResume,
    user,
    loading,
    signIn,
    signOut: signOutUser,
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
