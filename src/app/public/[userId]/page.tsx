'use client';

import { useState, useEffect } from 'react';
import { getResumeFromFirestore } from '@/lib/firestore-client';
import { emptyResumeData } from '@/lib/initial-data';
import { ResumePreview } from '@/components/resume-preview';
import { Skeleton } from '@/components/ui/skeleton';
import { useFirestore } from '@/firebase/provider';
import type { Resume } from '@/lib/types';


export default function PublicProfilePage({ params }: { params: { userId: string } }) {
    const firestore = useFirestore();
    const [resume, setResume] = useState<Resume | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    
    useEffect(() => {
        if (!params.userId || !firestore) return;
        
        const fetchResume = async () => {
            setIsLoading(true);
            try {
                const fetchedResume = await getResumeFromFirestore(firestore, params.userId);
                if (fetchedResume) {
                    setResume(fetchedResume);
                } else {
                    setError('This profile could not be found.');
                }
            } catch (e) {
                console.error(e);
                setError('An error occurred while fetching the profile.');
            } finally {
                setIsLoading(false);
            }
        };
        
        fetchResume();

    }, [params.userId, firestore]);

    if (isLoading) {
        return (
            <div className="max-w-4xl mx-auto bg-card p-8 rounded-lg shadow-lg space-y-8">
                <div className="text-center space-y-4">
                    <Skeleton className="w-32 h-32 rounded-full mx-auto" />
                    <Skeleton className="h-10 w-64 mx-auto" />
                    <Skeleton className="h-6 w-80 mx-auto" />
                </div>
                <Skeleton className="h-px w-full" />
                <div className="space-y-6">
                    <Skeleton className="h-8 w-48" />
                    <Skeleton className="h-20 w-full" />
                </div>
                 <div className="space-y-6">
                    <Skeleton className="h-8 w-48" />
                    <Skeleton className="h-24 w-full" />
                    <Skeleton className="h-24 w-full" />
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="max-w-4xl mx-auto text-center bg-card p-8 rounded-lg shadow-lg">
                <h2 className="text-2xl font-bold text-destructive">{error}</h2>
            </div>
        )
    }

    if (!resume) {
        return null;
    }

    return (
        <div className="max-w-4xl mx-auto bg-card p-8 rounded-lg shadow-lg">
            <ResumePreview resume={resume} />
        </div>
    );
}
