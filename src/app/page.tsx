import { Button } from '@/components/ui/button';
import { Logo } from '@/components/icons';
import Link from 'next/link';

export default function IntroPage() {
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

<p className="text-lg md:text-xl text-neutral-200 max-w-2xl mx-auto">
  Create a polished online resume and project portfolio in minutes.
</p>
<p className="text-lg md:text-xl text-neutral-200 max-w-2xl mx-auto mt-4 mb-8">
  Our AI helps you write stronger content, organize your experience, and publish a professional personal site.
</p>

        <Link href="/profile" passHref>
            <Button size="lg" className="text-lg px-8 py-6 bg-white text-primary hover:bg-neutral-200">
                Get Started
            </Button>
        </Link>
      </div>
    </div>
  );
}
