'use client';

import { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useResume } from '@/context/resume-context';
import type { Project } from '@/lib/types';
import { ProjectList } from './components/project-list';
import { ProjectDialog } from './components/project-dialog';

export default function ProjectsPage() {
  const { resume } = useResume();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | undefined>(undefined);

  const handleAddProject = () => {
    setSelectedProject(undefined);
    setDialogOpen(true);
  };

  const handleEditProject = (project: Project) => {
    setSelectedProject(project);
    setDialogOpen(true);
  };

  return (
    <div 
      className="relative -m-4 md:-m-6 p-4 md:p-6 bg-cover bg-center min-h-full dark"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1678483749292-9a4a15a31a9c?q=80&w=1920&auto=format&fit=crop')"
      }}
      data-ai-hint="AI robot coding"
    >
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-primary-foreground">My Projects</h2>
          <Button onClick={handleAddProject}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Project
          </Button>
        </div>
        
        {resume.projects.length > 0 ? (
          <ProjectList projects={resume.projects} onEdit={handleEditProject} />
        ) : (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-white/10 bg-black/20 backdrop-blur-lg p-12 text-center text-primary-foreground">
              <h3 className="text-xl font-medium">No projects yet</h3>
              <p className="text-sm text-muted-foreground mt-2 mb-4">Add your first project to showcase your work.</p>
              <Button onClick={handleAddProject}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Project
              </Button>
          </div>
        )}

        <ProjectDialog
          isOpen={dialogOpen}
          setIsOpen={setDialogOpen}
          project={selectedProject}
        />
      </div>
    </div>
  );
}
