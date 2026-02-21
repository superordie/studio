'use client';

import { AppLayout } from '@/components/app-layout';
import { usePathname } from 'next/navigation';
import { useResume } from '@/context/resume-context';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/icons';
import { Skeleton } from '@/components/ui/skeleton';
import { useUser } from '@/firebase';

function LoginScreen() {
    const { signIn } = useResume();
    return (
        <div 
          className="relative flex flex-col items-center justify-center min-h-screen p-4 text-center bg-cover bg-center"
          style={{
            backgroundImage: "url('https://i.postimg.cc/ncGmzxZc/Gemini-Generated-Image-crznsvcrznsvcrzn.png')"
          }}
        >
          <div className="absolute inset-0 bg-black/60" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-8 justify-center">
                <Logo className="h-16 w-16 text-white" />
                <h1 className="text-4xl font-bold tracking-tighter text-white">ResumeKeeper</h1>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-extrabold tracking-tighter max-w-3xl mb-4 text-white">
                Build Your Professional Story, Powered by AI
            </h2>
    
            <p className="text-lg md:text-xl text-neutral-200 max-w-2xl mx-auto mb-8">
              Please sign in with your Google account to continue.
            </p>
    
            <Button size="lg" className="text-lg px-8 py-6 bg-white text-primary hover:bg-neutral-200" onClick={signIn}>
                Sign In with Google
            </Button>
          </div>
        </div>
    );
}

function PageLoader() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <div className="space-y-4 w-1/2">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
            </div>
        </div>
    )
}

export function ConditionalLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const { user, isUserLoading: loading } = useUser();
    
    const isProtectedPage = pathname !== '/';

    if (loading && isProtectedPage) {
        return (
            <AppLayout>
                <PageLoader />
            </AppLayout>
        );
    }

    if (!user && isProtectedPage) {
        return <LoginScreen />;
    }
    
    if (pathname === '/') {
        return <>{children}</>;
    }

    return <AppLayout>{children}</AppLayout>;
}
