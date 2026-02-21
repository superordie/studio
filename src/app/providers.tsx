'use client';

import { ResumeProvider } from '@/context/resume-context';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { FirebaseClientProvider } from '@/firebase';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <FirebaseClientProvider>
      <TooltipProvider>
        <ResumeProvider>
          {children}
          <Toaster />
        </ResumeProvider>
      </TooltipProvider>
    </FirebaseClientProvider>
  );
}
