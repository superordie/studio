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
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight">My Projects</h2>
        <Button onClick={handleAddProject}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Project
        </Button>
      </div>
      
      {resume.projects.length > 0 ? (
        <ProjectList projects={resume.projects} onEdit={handleEditProject} />
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-card p-12 text-center">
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
  );
}
