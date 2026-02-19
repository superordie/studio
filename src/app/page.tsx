import { Button } from '@/components/ui/button';
import { Logo } from '@/components/icons';
import Link from 'next/link';

export default function IntroPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
        <div className="flex items-center gap-4 mb-8">
            <Logo className="h-16 w-16 text-primary" />
            <h1 className="text-4xl font-bold tracking-tighter">ResumeKeeper</h1>
        </div>
        
        <h2 className="text-5xl md:text-6xl font-extrabold tracking-tighter max-w-3xl mb-4 text-primary">
            Build Your Professional Story, Powered by AI
        </h2>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Create a stunning, professional online resume and portfolio in minutes. Let our AI assistant help you craft the perfect content, from your bio to project descriptions.
        </p>

        <Link href="/profile" passHref>
            <Button size="lg" className="text-lg px-8 py-6">
                Get Started
            </Button>
        </Link>
    </div>
  );
}
