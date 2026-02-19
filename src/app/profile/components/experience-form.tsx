'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useFieldArray } from 'react-hook-form';
import { z } from 'zod';
import { PlusCircle, Trash2 } from 'lucide-react';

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
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { useResume } from '@/context/resume-context';
import { useToast } from '@/hooks/use-toast';
import type { Experience } from '@/lib/types';

const experienceSchema = z.object({
  id: z.string(),
  role: z.string().min(2, 'Role is too short.'),
  company: z.string().min(2, 'Company name is too short.'),
  startDate: z.string().min(1, 'Start date is required.'),
  endDate: z.string().optional(),
  responsibilities: z.array(z.string().min(10, "Responsibility is too short.")).length(3, 'You must provide exactly 3 responsibilities.'),
});

const formSchema = z.object({
  experience: z.array(experienceSchema),
});

export function ExperienceForm() {
  const { resume, updateResume } = useResume();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { experience: resume.experience },
    mode: 'onChange',
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'experience',
  });

  function onSubmit(data: z.infer<typeof formSchema>) {
    updateResume({ experience: data.experience });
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
      responsibilities: ['', '', ''],
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Work Experience</CardTitle>
            <Button type="button" variant="outline" size="sm" onClick={addExperience}>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Experience
            </Button>
          </CardHeader>
          <CardContent className="space-y-8">
            {fields.map((field, index) => (
              <div key={field.id} className="rounded-lg border p-4 space-y-4 relative">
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
                  <FormField
                    control={form.control}
                    name={`experience.${index}.role`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Role</FormLabel>
                        <FormControl>
                          <Input placeholder="Software Engineer" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={`experience.${index}.company`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Company</FormLabel>
                        <FormControl>
                          <Input placeholder="Tech Company" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                   <FormField
                    control={form.control}
                    name={`experience.${index}.startDate`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Start Date</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={`experience.${index}.endDate`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>End Date (or leave blank)</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="col-span-1 md:col-span-2 space-y-2">
                   <FormLabel>Responsibilities (must provide 3)</FormLabel>
                   {(field.responsibilities).map((_, respIndex) => (
                     <FormField
                        key={respIndex}
                        control={form.control}
                        name={`experience.${index}.responsibilities.${respIndex}`}
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Textarea placeholder={`Responsibility #${respIndex + 1}`} {...field} rows={2}/>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                   ))}
                   <FormMessage>{form.formState.errors.experience?.[index]?.responsibilities?.message}</FormMessage>
                </div>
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
