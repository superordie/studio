'use client';

import { useState, useEffect } from 'react';
import { useResume } from '@/context/resume-context';
import { Button } from '@/components/ui/button';
import { Send, Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAuth, useUser, useFirestore } from '@/firebase';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';
import { saveResumeToFirestore } from '@/lib/firestore-client';
import { ResumePreview } from '@/components/resume-preview';

export default function PublishPage() {
  const { resume } = useResume();
  const { toast } = useToast();
  const auth = useAuth();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();

  const [isPublishing, setIsPublishing] = useState(false);
  const [publicUrl, setPublicUrl] = useState('');

  useEffect(() => {
    if (!isUserLoading && !user) {
      initiateAnonymousSignIn(auth);
    }
    if (user) {
      setPublicUrl(`${window.location.origin}/public/${user.uid}`);
    }
  }, [user, isUserLoading, auth]);

  const handlePublish = async () => {
    if (!user) {
      toast({
        title: 'Authentication Error',
        description: 'Could not authenticate user. Please try again.',
        variant: 'destructive',
      });
      return;
    }
    setIsPublishing(true);
    try {
      await saveResumeToFirestore(firestore, user.uid, resume);
      setPublicUrl(`${window.location.origin}/public/${user.uid}`);
      toast({
        title: 'Profile published successfully.',
      });
    } catch (error) {
      console.error('Failed to publish resume:', error);
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
      toast({
        title: 'Publishing Failed',
        description: errorMessage,
        variant: 'destructive',
      });
    } finally {
      setIsPublishing(false);
    }
  };

  const handleCopy = () => {
    if (!publicUrl) {
      toast({
        title: 'Publish First',
        description: 'You need to publish your profile to get a shareable link.',
        variant: 'destructive',
      });
      return;
    }
    navigator.clipboard.writeText(publicUrl);
    toast({
      title: 'Link copied!',
    });
  };
  
  return (
    <div className="max-w-4xl mx-auto bg-card p-8 rounded-lg shadow-lg">
       <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Preview & Publish</h1>
        <div className="flex gap-2">
          <Button onClick={handlePublish} disabled={isPublishing || isUserLoading}>
            <Send className="mr-2 h-4 w-4" />
            {isPublishing ? 'Publishing...' : 'Publish'}
          </Button>
          <Button onClick={handleCopy} variant="outline" disabled={!publicUrl}>
            <Copy className="mr-2 h-4 w-4" />
            Copy Link
          </Button>
        </div>
      </div>
      <ResumePreview resume={resume} />
    </div>
  );
}
