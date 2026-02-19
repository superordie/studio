'use client';

import { ResumeProvider } from '@/context/resume-context';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <TooltipProvider>
      <ResumeProvider>
        {children}
        <Toaster />
      </ResumeProvider>
    </TooltipProvider>
  );
}
