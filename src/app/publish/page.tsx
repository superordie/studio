'use client';

import { useResume } from '@/context/resume-context';
import { ResumePreview } from '@/components/resume-preview';

export default function PublishPage() {
  const { resume } = useResume();

  return (
    <div className="max-w-4xl mx-auto bg-card p-8 rounded-lg shadow-lg">
       <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Preview & Publish</h1>
      </div>
      <ResumePreview resume={resume} />
    </div>
  );
}
