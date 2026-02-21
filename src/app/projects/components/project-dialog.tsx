'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useFieldArray } from 'react-hook-form';
import { z } from 'zod';
import { Link, Paperclip, PlusCircle, Trash2, Wand2 } from 'lucide-react';
import { useState } from 'react';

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
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { useResume } from '@/context/resume-context';
import { useToast } from '@/hooks/use-toast';
import type { Project } from '@/lib/types';
import { buildProjectAction } from '@/lib/actions';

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

const aiHelperSchema = z.object({
    role: z.string().min(2, 'Role is required.'),
    techStack: z.string().min(2, 'Tech stack is required.'),
    evidenceTextOrUrlSummary: z.string().min(10, 'Evidence summary is required.'),
});

interface ProjectDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  project?: Project;
}

// The form is extracted into its own component to ensure it fully remounts
// with fresh state every time the dialog opens.
function ProjectForm({ 
    project: projectProp, 
    onSave,
    onCancel 
}: {
    project?: Project;
    onSave: (data: Project) => void;
    onCancel: () => void;
}) {
    const { toast } = useToast();
    const [isGenerating, setIsGenerating] = useState(false);
    const isEditing = !!projectProp;

    const form = useForm<Project>({
        resolver: zodResolver(projectSchema),
        defaultValues: isEditing ? projectProp : {
            id: crypto.randomUUID(),
            title: '',
            description: '',
            evidence: [],
            coverImage: `https://picsum.photos/seed/${crypto.randomUUID()}/600/400`,
        },
        mode: 'onChange',
    });

    const aiForm = useForm<z.infer<typeof aiHelperSchema>>({
        resolver: zodResolver(aiHelperSchema),
        defaultValues: { role: '', techStack: '', evidenceTextOrUrlSummary: '' },
    });

    const { fields, append, remove } = useFieldArray({
        control: form.control,
        name: 'evidence',
    });

    async function handleGenerate(aiData: z.infer<typeof aiHelperSchema>) {
        setIsGenerating(true);
        const projectName = form.getValues('title');
        if (!projectName) {
            toast({
                title: 'Project Title Required',
                description: 'Please enter a project title before generating content.',
                variant: 'destructive',
            });
            setIsGenerating(false);
            return;
        }

        const result = await buildProjectAction({
            projectName,
            role: aiData.role,
            techStack: aiData.techStack.split(',').map(t => t.trim()),
            evidenceTextOrUrlSummary: aiData.evidenceTextOrUrlSummary,
        });

        setIsGenerating(false);

        if (result.success && result.data) {
            const { summary, bullets } = result.data;
            const newDescription = `${summary}\n\nKey aspects:\n- ${bullets.join('\n- ')}`;
            form.setValue('description', newDescription, { shouldValidate: true });
            toast({
                title: 'Project Description Generated!',
                description: 'The AI has created a summary and highlights for your project.',
            });
        } else {
            toast({
                title: 'Error',
                description: result.error,
                variant: 'destructive',
            });
        }
    }

    function onSubmit(data: Project) {
        onSave(data);
    }

    return (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Project Title</FormLabel>
                  <FormControl>
                    <Input placeholder="My Awesome Project" {...field} className="bg-transparent text-white caret-white"/>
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
                    <Textarea placeholder="A brief description of your project." {...field} rows={5} className="bg-transparent text-white caret-white"/>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Collapsible>
              <CollapsibleTrigger asChild>
                <Button type="button" variant="outline" size="sm" className="text-sm text-primary-foreground">
                  <Wand2 className="mr-2 h-4 w-4" />
                  AI Project Assistant
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="mt-4 space-y-4 rounded-md border border-white/10 bg-black/20 p-4">
                 <Form {...aiForm}>
                    <div className="space-y-4">
                    <FormField
                      control={aiForm.control}
                      name="role"
                      render={({ field }) => (
                        <FormItem><FormLabel>Your Role</FormLabel><FormControl><Input placeholder="e.g., Lead Developer" {...field} className="bg-transparent text-white caret-white"/></FormControl><FormMessage /></FormItem>
                      )}
                    />
                    <FormField
                      control={aiForm.control}
                      name="techStack"
                      render={({ field }) => (
                        <FormItem><FormLabel>Tech Stack</FormLabel><FormControl><Input placeholder="e.g., React, Node.js, PostgreSQL" {...field} className="bg-transparent text-white caret-white"/></FormControl><FormDescription>Separate with commas.</FormDescription><FormMessage /></FormItem>
                      )}
                    />
                    <FormField
                      control={aiForm.control}
                      name="evidenceTextOrUrlSummary"
                      render={({ field }) => (
                        <FormItem><FormLabel>Evidence Summary</FormLabel><FormControl><Textarea placeholder="Summarize your project, or paste content from a URL or document." {...field} rows={4} className="bg-transparent text-white caret-white"/></FormControl><FormMessage /></FormItem>
                      )}
                    />
                    <Button type="button" onClick={aiForm.handleSubmit(handleGenerate)} disabled={isGenerating}>
                      {isGenerating ? 'Generating...' : 'Generate Description'}
                    </Button>
                    </div>
                 </Form>
              </CollapsibleContent>
            </Collapsible>
            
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
                                  className="bg-transparent text-white caret-white"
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
                    <Button type="button" variant="outline" size="sm" onClick={() => append({type: 'url', value: ''})} className="text-primary-foreground">
                        <PlusCircle className="mr-2 h-4 w-4" /> Add URL
                    </Button>
                    <Button type="button" variant="outline" size="sm" onClick={() => append({type: 'file', value: ''})} className="text-primary-foreground">
                        <PlusCircle className="mr-2 h-4 w-4" /> Add File
                    </Button>
                </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
              <Button type="submit">Save Project</Button>
            </DialogFooter>
          </form>
        </Form>
    );
}


export function ProjectDialog({ isOpen, setIsOpen, project }: ProjectDialogProps) {
  const { resume, updateResume } = useResume();
  const { toast } = useToast();
  const isEditing = !!project;

  function handleSave(data: Project) {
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
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[625px] dark bg-black/20 backdrop-blur-lg border-white/10">
        <DialogHeader>
          <DialogTitle>{isEditing ? 'Edit Project' : 'Add New Project'}</DialogTitle>
          <DialogDescription>
            Fill in the details of your project. You can also use the AI assistant to generate a description.
          </DialogDescription>
        </DialogHeader>
        {isOpen && (
            <ProjectForm 
                key={project?.id || 'new-project'}
                project={project}
                onSave={handleSave}
                onCancel={() => setIsOpen(false)}
            />
        )}
      </DialogContent>
    </Dialog>
  );
}
