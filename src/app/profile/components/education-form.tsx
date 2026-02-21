'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useFieldArray } from 'react-hook-form';
import { z } from 'zod';
import { PlusCircle, Trash2 } from 'lucide-react';
import { useEffect } from 'react';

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
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { useResume } from '@/context/resume-context';
import { useToast } from '@/hooks/use-toast';
import type { Education } from '@/lib/types';
import { Checkbox } from '@/components/ui/checkbox';

const educationSchema = z.object({
  id: z.string(),
  institution: z.string().min(2, 'Institution name is too short.'),
  degree: z.string().min(2, 'Degree is too short.'),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
});

const formSchema = z.object({
  education: z.array(educationSchema),
});

export function EducationForm() {
  const { resume, updateResume } = useResume();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { education: resume.education },
    mode: 'onChange',
  });

  useEffect(() => {
    form.reset({ education: resume.education });
  }, [resume.education, form]);

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'education',
  });

  function onSubmit(data: z.infer<typeof formSchema>) {
    updateResume({ education: data.education });
    toast({
      title: 'Success',
      description: 'Your education history has been updated.',
    });
  }

  function addEducation() {
    append({
      id: crypto.randomUUID(),
      institution: '',
      degree: '',
      startDate: '',
      endDate: '',
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <Card className="bg-black/20 backdrop-blur-lg border-white/10">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Education</CardTitle>
            <Button type="button" variant="outline" size="sm" onClick={addEducation}>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Education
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
                  <FormField
                    control={form.control}
                    name={`education.${index}.institution`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Institution</FormLabel>
                        <FormControl>
                          <Input placeholder="University of Technology" {...field} className="bg-transparent"/>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={`education.${index}.degree`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Degree</FormLabel>
                        <FormControl>
                          <Input placeholder="B.S. in Computer Science" {...field} className="bg-transparent"/>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                   <FormField
                    control={form.control}
                    name={`education.${index}.startDate`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Start Date</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} value={field.value || ''} className="bg-transparent"/>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={`education.${index}.endDate`}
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
                                        id={`education-${index}-present`}
                                        checked={isPresent}
                                        onCheckedChange={(checked) => {
                                            form.setValue(`education.${index}.endDate`, checked ? 'Present' : '', { shouldValidate: true });
                                        }}
                                    />
                                    <label
                                        htmlFor={`education-${index}-present`}
                                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                    >
                                        I currently study here
                                    </label>
                                </div>
                                <FormMessage />
                            </FormItem>
                        );
                    }}
                  />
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
