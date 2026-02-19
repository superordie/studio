'use client';

import Image from 'next/image';
import { ExternalLink, MoreVertical, Pencil, Trash2 } from 'lucide-react';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import type { Project } from '@/lib/types';
import { useResume } from '@/context/resume-context';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface ProjectListProps {
  projects: Project[];
  onEdit: (project: Project) => void;
}

export function ProjectList({ projects, onEdit }: ProjectListProps) {
  const { resume, updateResume } = useResume();
  const { toast } = useToast();

  const handleDelete = (projectId: string) => {
    updateResume({
      projects: resume.projects.filter((p) => p.id !== projectId),
    });
    toast({
      title: 'Project Deleted',
      description: 'The project has been successfully removed.',
    });
  };
  
  const getCoverImage = (project: Project) => {
    if (project.coverImage) return project.coverImage;
    const placeholder = PlaceHolderImages.find(p => p.id === project.id);
    return placeholder ? placeholder.imageUrl : 'https://picsum.photos/seed/default/600/400';
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <Card key={project.id} className="bg-black/20 backdrop-blur-lg border-white/10 text-primary-foreground">
          <CardHeader>
            <div className="relative mb-4 h-40 w-full overflow-hidden rounded-lg">
              <Image
                src={getCoverImage(project)}
                alt={project.title}
                fill
                className="object-cover"
                data-ai-hint="abstract geometry"
              />
            </div>
            <CardTitle className="flex items-center justify-between">
              {project.title}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => onEdit(project)}>
                    <Pencil className="mr-2 h-4 w-4" />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => handleDelete(project.id)}
                    className="text-destructive focus:text-destructive"
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardTitle>
            <CardDescription>{project.description}</CardDescription>
          </CardHeader>
          <CardFooter>
            {project.evidence.find(e => e.type === 'url')?.value && (
               <a href={project.evidence.find(e => e.type === 'url')?.value} target="_blank" rel="noopener noreferrer" className="w-full">
                <Button variant="outline" className="w-full">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  View Project
                </Button>
              </a>
            )}
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
