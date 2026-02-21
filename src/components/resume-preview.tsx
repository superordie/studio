'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Link as LinkIcon, ExternalLink, Paperclip } from 'lucide-react';
import Image from 'next/image';
import type { Resume } from '@/lib/types';

const formatDate = (dateString: string) => {
  if (!dateString || dateString.toLowerCase() === 'present') return 'Present';

  try {
    let date;
    // Handle YYYY-MM-DD
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
      const parts = dateString.split('-');
      date = new Date(Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2])));
    } 
    // Handle DD-MM-YYYY
    else if (/^\d{2}-\d{2}-\d{4}$/.test(dateString)) {
      const parts = dateString.split('-');
      date = new Date(Date.UTC(Number(parts[2]), Number(parts[1]) - 1, Number(parts[0])));
    } else {
      // Fallback for other potential formats
      const parsedDate = new Date(dateString);
      if(isNaN(parsedDate.getTime())) throw new Error("Invalid date");
      // Create a UTC date to avoid timezone issues
      date = new Date(Date.UTC(parsedDate.getUTCFullYear(), parsedDate.getUTCMonth(), parsedDate.getUTCDate()));
    }

    if (isNaN(date.getTime())) {
      return dateString;
    }

    const day = String(date.getUTCDate()).padStart(2, '0');
    const month = String(date.getUTCMonth() + 1).padStart(2, '0');
    const year = date.getUTCFullYear();

    return `${month}-${day}-${year}`;
  } catch {
    return dateString;
  }
};

export function ResumePreview({ resume }: { resume: Resume }) {
    const { basics, about, experience, education, projects } = resume;
    return (
        <>
            <header className="text-center mb-8">
            {basics.profileImage && (
                <div className="w-32 h-32 rounded-full mx-auto mb-6 overflow-hidden relative border-4 border-primary/20 shadow-lg">
                <Image
                    src={basics.profileImage}
                    alt={basics.name}
                    layout="fill"
                    objectFit="cover"
                    data-ai-hint="person portrait"
                />
                </div>
            )}
            <h1 className="text-4xl font-bold tracking-tight text-primary">{basics.name}</h1>
            <p className="text-xl text-muted-foreground mt-1">{basics.headline}</p>
            <p className="mt-4 text-base text-foreground max-w-2xl mx-auto">{about.shortBio}</p>
            <div className="flex justify-center items-center gap-4 mt-4 text-sm text-muted-foreground">
                {basics.email && <div className="flex items-center gap-1.5"><Mail className="h-4 w-4" />{basics.email}</div>}
                {basics.phone && <div className="flex items-center gap-1.5"><Phone className="h-4 w-4" />{basics.phone}</div>}
                {basics.location && <div className="flex items-center gap-1.5"><MapPin className="h-4 w-4" />{basics.location}</div>}
                {basics.website && <a href={`https://${basics.website}`} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-primary"><LinkIcon className="h-4 w-4" />{basics.website}</a>}
            </div>
            </header>

            <Separator className="my-8" />

            <main className="space-y-12">
            <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">About Me</h2>
                <p className="text-foreground/80 leading-relaxed">{about.longAbout}</p>
            </section>

            <section>
                <h2 className="text-2xl font-semibold mb-6 text-primary">Work Experience</h2>
                <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:h-full before:w-0.5 before:bg-border before:-translate-x-px">
                {experience.map((exp) => (
                    <div key={exp.id} className="relative pl-12">
                    <div className="absolute left-5 top-1 h-2 w-2 rounded-full bg-primary -translate-x-[4.5px]"></div>
                    <p className="text-sm text-muted-foreground">{formatDate(exp.startDate)} - {formatDate(exp.endDate)}</p>
                    <h3 className="text-lg font-semibold mt-1">{exp.role}</h3>
                    <p className="text-md text-muted-foreground">{exp.company}</p>
                    <ul className="mt-2 list-disc list-inside space-y-1 text-foreground/80">
                        {exp.responsibilities.map((resp, i) => <li key={i}>{resp}</li>)}
                    </ul>
                    </div>
                ))}
                </div>
            </section>
            
            <section>
                <h2 className="text-2xl font-semibold mb-6 text-primary">Education</h2>
                <div className="space-y-6">
                {education.map((edu) => (
                    <div key={edu.id}>
                        <p className="text-sm text-muted-foreground">{formatDate(edu.startDate)} - {formatDate(edu.endDate)}</p>
                        <h3 className="text-lg font-semibold mt-1">{edu.institution}</h3>
                        <p className="text-md text-muted-foreground">{edu.degree}</p>
                    </div>
                ))}
                </div>
            </section>

            <section>
                <h2 className="text-2xl font-semibold mb-6 text-primary">Projects</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {projects.map((project) => (
                    <Card key={project.id} className="overflow-hidden">
                    {project.coverImage && (
                        <div className="h-48 w-full relative">
                        <Image src={project.coverImage} alt={project.title} layout="fill" objectFit="cover" data-ai-hint="abstract geometry"/>
                        </div>
                    )}
                    <CardHeader>
                        <CardTitle>{project.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground text-sm mb-4 whitespace-pre-line">{project.description}</p>
                        <div className="space-y-2">
                        {project.evidence.map((e, i) => (
                            <div key={i}>
                            {e.type === 'url' ? (
                                <a href={e.value} target="_blank" rel="noopener noreferrer" className="w-full">
                                    <Button variant="outline" className="w-full justify-start text-left">
                                        <ExternalLink className="mr-2 h-4 w-4 shrink-0" />
                                        <span className="truncate">{e.value}</span>
                                    </Button>
                                </a>
                            ) : (
                                <Button variant="outline" className="w-full justify-start text-left">
                                    <Paperclip className="mr-2 h-4 w-4 shrink-0" />
                                    <span className="truncate">{e.name || 'Attached File'}</span>
                                </Button>
                            )}
                            </div>
                        ))}
                        </div>
                    </CardContent>
                    </Card>
                ))}
                </div>
            </section>
            </main>
        </>
    );
}
