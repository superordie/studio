'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useFieldArray, useFormContext } from 'react-hook-form';
import { z } from 'zod';
import { PlusCircle, Trash2, Wand2 } from 'lucide-react';
import { useState, useEffect } from 'react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { useResume } from '@/context/resume-context';
import { useToast } from '@/hooks/use-toast';
import { rewriteResponsibilitiesAction } from '@/lib/actions';
import type { Experience } from '@/lib/types';
import { Checkbox } from '@/components/ui/checkbox';

const experienceSchema = z.object({
  id: z.string(),
  role: z.string().min(2, 'Role is too short.'),
  company: z.string().min(2, 'Company name is too short.'),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  responsibilities: z.array(z.string()),
});

const formSchema = z.object({
  experience: z.array(experienceSchema),
});

const aiHelperSchema = z.object({
  rawBullets: z.string().min(10, 'Please provide some notes on your responsibilities.'),
  targetRole: z.string().min(2, 'Please provide a target role.'),
});


function ResponsibilitiesArray({ experienceIndex }: { experienceIndex: number }) {
  const { control, formState: { errors } } = useFormContext<z.infer<typeof formSchema>>();
    
  const { fields, append, remove } = useFieldArray({
    control,
    name: `experience.${experienceIndex}.responsibilities`,
  });

  return (
      <div className="col-span-1 md:col-span-2 space-y-2">
          <FormLabel>Responsibilities</FormLabel>
          {fields.length === 0 && <p className="text-sm text-muted-foreground pt-2">No responsibilities added yet.</p>}
          {fields.map((field, index) => (
              <div key={field.id} className="flex items-start gap-2">
                  <FormField
                      control={control}
                      name={`experience.${experienceIndex}.responsibilities.${index}`}
                      render={({ field }) => (
                          <FormItem className="flex-grow">
                              <FormControl>
                                  <Textarea placeholder={`Responsibility #${index + 1}`} {...field} rows={2} className="bg-transparent"/>
                              </FormControl>
                              <FormMessage />
                          </FormItem>
                      )}
                  />
                  <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 mt-2 shrink-0 text-muted-foreground hover:text-destructive"
                      onClick={() => remove(index)}
                  >
                      <Trash2 className="h-4 w-4" />
                  </Button>
              </div>
          ))}
          <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => append('')}
          >
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Responsibility
          </Button>
          <FormMessage>{errors.experience?.[experienceIndex]?.responsibilities?.message}</FormMessage>
      </div>
  );
}


export function ExperienceForm() {
  const { resume, updateResume } = useResume();
  const { toast } = useToast();

  const [aiState, setAiState] = useState<Record<string, { rawBullets?: string; targetRole?: string; isGenerating: boolean }>>({});

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { experience: resume.experience },
    mode: 'onChange',
  });

  useEffect(() => {
    form.reset({ experience: resume.experience });
  }, [resume.experience, form]);

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'experience',
  });

  function onSubmit(data: z.infer<typeof formSchema>) {
    // Filter out experiences with no role or company
    const filteredExperience = data.experience.filter(
      (exp) =>
        exp.role &&
        exp.company
    );
    updateResume({ experience: filteredExperience });
    toast({
      title: 'Success',
      description: 'Your experience has been updated.',
    });
  }

  function addExperience() {
    append({
      id: crypto.randomUUID(),
      role: '',
      company: '',
      startDate: '',
      endDate: '',
      responsibilities: [],
    });
  }

  async function handleRewrite(index: number) {
    const experienceItem = form.getValues().experience[index];
    const aiData = aiState[experienceItem.id];

    if (!aiData || !aiData.rawBullets || !aiData.targetRole) {
      toast({
        title: 'Missing information',
        description: 'Please provide your raw notes and a target role to use the AI assistant.',
        variant: 'destructive',
      });
      return;
    }
    
    setAiState(prev => ({ ...prev, [experienceItem.id]: { ...aiData, isGenerating: true } }));

    const result = await rewriteResponsibilitiesAction({
      rawBullets: aiData.rawBullets.split('\n').filter(b => b.trim() !== ''),
      jobTitle: experienceItem.role,
      company: experienceItem.company,
      targetRole: aiData.targetRole,
    });
    
    setAiState(prev => ({ ...prev, [experienceItem.id]: { ...aiData, isGenerating: false } }));

    if (result.success && result.data) {
      form.setValue(`experience.${index}.responsibilities`, result.data.bullets, { shouldValidate: true });
      toast({
        title: 'Responsibilities Rewritten!',
        description: 'The AI has rewritten your responsibilities.',
      });
    } else {
      toast({
        title: 'Error',
        description: result.error,
        variant: 'destructive',
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <Card className="bg-black/20 backdrop-blur-lg border-white/10">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Work Experience</CardTitle>
            <Button type="button" variant="outline" size="sm" onClick={addExperience}>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Experience
            </Button>
          </CardHeader>
          <CardContent className="space-y-8">
            {fields.map((field, index) => (
              <div key={field.id} className="rounded-lg border border-white/10 p-4 space-y-4 relative bg-transparent">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 h-7 w-7 text-muted-foreground hover:text-destructive"
                  onClick={() => remove(index)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField control={form.control} name={`experience.${index}.role`} render={({ field }) => (<FormItem><FormLabel>Role</FormLabel><FormControl><Input placeholder="Software Engineer" {...field} className="bg-transparent"/></FormControl><FormMessage /></FormItem>)} />
                  <FormField control={form.control} name={`experience.${index}.company`} render={({ field }) => (<FormItem><FormLabel>Company</FormLabel><FormControl><Input placeholder="Tech Company" {...field} className="bg-transparent"/></FormControl><FormMessage /></FormItem>)} />
                  <FormField control={form.control} name={`experience.${index}.startDate`} render={({ field }) => (<FormItem><FormLabel>Start Date</FormLabel><FormControl><Input type="date" {...field} value={field.value || ''} className="bg-transparent"/></FormControl><FormMessage /></FormItem>)} />
                  <FormField
                    control={form.control}
                    name={`experience.${index}.endDate`}
                    render={({ field }) => {
                        const isPresent = field.value === 'Present';
                        return (
                            <FormItem>
                                <FormLabel>End Date</FormLabel>
                                <FormControl>
                                    <Input
                                        type="date"
                                        {...field}
                                        value={isPresent ? '' : field.value || ''}
                                        disabled={isPresent}
                                        className="bg-transparent disabled:cursor-not-allowed disabled:opacity-50"
                                    />
                                </FormControl>
                                <div className="flex items-center space-x-2 pt-2">
                                    <Checkbox
                                        id={`experience-${index}-present`}
                                        checked={isPresent}
                                        onCheckedChange={(checked) => {
                                            form.setValue(`experience.${index}.endDate`, checked ? 'Present' : '', { shouldValidate: true });
                                        }}
                                    />
                                    <label
                                        htmlFor={`experience-${index}-present`}
                                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                    >
                                        I currently work here
                                    </label>
                                </div>
                                <FormMessage />
                            </FormItem>
                        );
                    }}
                  />
                </div>
                
                <ResponsibilitiesArray experienceIndex={index} />
                
                {/* AI Helper Collapsible */}
                <Collapsible>
                  <CollapsibleTrigger asChild>
                    <Button variant="outline" size="sm" className="text-sm">
                      <Wand2 className="mr-2 h-4 w-4" />
                      AI Rewrite Assistant
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="mt-4 space-y-4 rounded-md border bg-transparent p-4">
                    <p className="text-sm text-muted-foreground">
                      Add some rough notes or existing bullet points below, provide a target role you're applying for, and the AI will rewrite them into a professional list of responsibilities.
                    </p>
                    <Textarea
                      placeholder="- Managed a team of developers...
- Worked on the front-end...
- Increased performance by 10%"
                      rows={4}
                      className="bg-transparent"
                      value={aiState[field.id]?.rawBullets || ''}
                      onChange={(e) => setAiState(prev => ({...prev, [field.id]: {...(prev[field.id] || { isGenerating: false }), rawBullets: e.target.value}}))}
                    />
                     <Input
                      placeholder="Target Role (e.g., Senior Frontend Engineer)"
                      className="bg-transparent"
                      value={aiState[field.id]?.targetRole || ''}
                      onChange={(e) => setAiState(prev => ({...prev, [field.id]: {...(prev[field.id] || { isGenerating: false }), targetRole: e.target.value}}))}
                    />
                    <Button type="button" onClick={() => handleRewrite(index)} disabled={aiState[field.id]?.isGenerating}>
                      {aiState[field.id]?.isGenerating ? 'Rewriting...' : 'Rewrite with AI'}
                    </Button>
                  </CollapsibleContent>
                </Collapsible>
              </div>
            ))}
          </CardContent>
          <CardFooter>
            <Button type="submit">Save Changes</Button>
          </CardFooter>
        </Card>
      </form>
    </Form>
  );
}
