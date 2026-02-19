'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useFieldArray } from 'react-hook-form';
import { z } from 'zod';
import { Link, Paperclip, PlusCircle, Trash2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { useResume } from '@/context/resume-context';
import { useToast } from '@/hooks/use-toast';
import type { Project } from '@/lib/types';

const evidenceSchema = z.object({
    type: z.enum(['url', 'file']),
    value: z.string().min(1, 'Evidence value is required.'),
    name: z.string().optional(),
});

const projectSchema = z.object({
  id: z.string(),
  title: z.string().min(2, 'Title is too short.'),
  description: z.string().min(10, 'Description is too short.'),
  evidence: z.array(evidenceSchema).min(1, 'At least one evidence source is required.'),
  coverImage: z.string().optional(),
});

interface ProjectDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  project?: Project;
}

export function ProjectDialog({ isOpen, setIsOpen, project }: ProjectDialogProps) {
  const { resume, updateResume } = useResume();
  const { toast } = useToast();
  const isEditing = !!project;

  const form = useForm<Project>({
    resolver: zodResolver(projectSchema),
    defaultValues: project || {
      id: crypto.randomUUID(),
      title: '',
      description: '',
      evidence: [],
      coverImage: `https://picsum.photos/seed/${crypto.randomUUID()}/600/400`,
    },
    mode: 'onChange',
  });
  
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'evidence',
  });

  function onSubmit(data: Project) {
    if (isEditing) {
      const updatedProjects = resume.projects.map((p) =>
        p.id === data.id ? data : p
      );
      updateResume({ projects: updatedProjects });
      toast({ title: 'Success', description: 'Project updated.' });
    } else {
      updateResume({ projects: [...resume.projects, data] });
      toast({ title: 'Success', description: 'Project added.' });
    }
    setIsOpen(false);
    form.reset();
  }
  
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      form.reset(project || { id: crypto.randomUUID(), title: '', description: '', evidence: [] });
    }
    setIsOpen(open);
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle>{isEditing ? 'Edit Project' : 'Add New Project'}</DialogTitle>
          <DialogDescription>
            Fill in the details of your project. Provide at least one link or file as evidence.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Project Title</FormLabel>
                  <FormControl>
                    <Input placeholder="My Awesome Project" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="A brief description of your project." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div>
              <FormLabel>Evidence</FormLabel>
               {fields.map((field, index) => (
                  <div key={field.id} className="flex items-center gap-2 mt-2">
                    {field.type === 'url' ? <Link className="h-4 w-4" /> : <Paperclip className="h-4 w-4" />}
                     <FormField
                        control={form.control}
                        name={`evidence.${index}.value`}
                        render={({ field: f }) => (
                          <FormItem className="flex-1">
                             <FormControl>
                                <Input 
                                  placeholder={field.type === 'url' ? "https://github.com/user/repo" : "File name"} 
                                  {...f} 
                                  type={field.type === 'file' ? 'file' : 'text'}
                                  onChange={(e) => {
                                      if (field.type === 'file') {
                                        form.setValue(`evidence.${index}.name`, (e.target as HTMLInputElement).files?.[0].name);
                                      }
                                      f.onChange(e);
                                  }}
                                />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                    <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)} className="h-8 w-8 shrink-0">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
                 <FormMessage>{form.formState.errors.evidence?.message}</FormMessage>
                <div className="flex gap-2 mt-2">
                    <Button type="button" variant="outline" size="sm" onClick={() => append({type: 'url', value: ''})}>
                        <PlusCircle className="mr-2 h-4 w-4" /> Add URL
                    </Button>
                    <Button type="button" variant="outline" size="sm" onClick={() => append({type: 'file', value: ''})}>
                        <PlusCircle className="mr-2 h-4 w-4" /> Add File
                    </Button>
                </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => setIsOpen(false)}>Cancel</Button>
              <Button type="submit">Save Project</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
