'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useState, useEffect } from 'react';
import { Wand2 } from 'lucide-react';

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
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useResume } from '@/context/resume-context';
import { useToast } from '@/hooks/use-toast';
import type { About } from '@/lib/types';
import { generateAboutAction } from '@/lib/actions';
import { GenerateAboutInputSchema } from '@/ai/schemas';

const aboutSchema = z.object({
  shortBio: z.string().max(280, 'Short bio is too long.').min(10, 'Short bio is too short.'),
  longAbout: z.string().max(1000, 'About paragraph is too long.').min(50, 'About paragraph is too short.'),
});

const aiHelperSchema = GenerateAboutInputSchema.pick({tone: true}).extend({
  targetRoles: z.string().min(1, 'Please provide at least one target role.'),
  strengths: z.string().min(1, 'Please provide at least one strength.'),
  industries: z.string().min(1, 'Please provide at least one industry.'),
  achievements: z.string().min(1, 'Please provide at least one achievement.'),
});


export function AboutForm() {
  const { resume, updateResume } = useResume();
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);

  const form = useForm<About>({
    resolver: zodResolver(aboutSchema),
    defaultValues: resume.about,
    mode: 'onChange',
  });

  useEffect(() => {
    form.reset(resume.about);
  }, [resume.about, form]);

  const aiForm = useForm<z.infer<typeof aiHelperSchema>>({
    resolver: zodResolver(aiHelperSchema),
    defaultValues: { targetRoles: '', strengths: '', industries: '', achievements: '', tone: 'professional' },
  })

  async function handleGenerate(data: z.infer<typeof aiHelperSchema>) {
    setIsGenerating(true);
    
    const input = {
        targetRoles: data.targetRoles.split(',').map(s => s.trim()),
        strengths: data.strengths.split(',').map(s => s.trim()),
        industries: data.industries.split(',').map(s => s.trim()),
        achievements: data.achievements.split(',').map(s => s.trim()),
        tone: data.tone,
    };

    const result = await generateAboutAction(input);

    setIsGenerating(false);

    if (result.success && result.data) {
      form.setValue('shortBio', result.data.shortBio, { shouldValidate: true });
      form.setValue('longAbout', result.data.longAbout, { shouldValidate: true });
      toast({
        title: 'Content Generated!',
        description: 'The AI has generated your about section. You can now edit and save it.',
      });
    } else {
      toast({
        title: 'Error',
        description: result.error,
        variant: 'destructive',
      });
    }
  }

  function onSave(data: About) {
    updateResume({ about: data });
    toast({
      title: 'Success',
      description: 'Your about section has been updated.',
    });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSave)}>
            <Card className="bg-black/20 backdrop-blur-lg border-white/10">
              <CardHeader>
                <CardTitle>About Section</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <FormField
                  control={form.control}
                  name="shortBio"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Short Bio</FormLabel>
                      <FormControl>
                        <Textarea placeholder="A 1-2 sentence bio for your resume." {...field} className="bg-transparent"/>
                      </FormControl>
                      <FormDescription>A concise, impactful statement for a quick introduction.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="longAbout"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>About Paragraph</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="An 80-120 word paragraph summarizing your professional profile."
                          {...field}
                          rows={6}
                          className="bg-transparent"
                        />
                      </FormControl>
                      <FormDescription>A compelling summary of your professional profile, highlighting your strengths and aspirations.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter>
                <Button type="submit">Save Changes</Button>
              </CardFooter>
            </Card>
          </form>
        </Form>
      </div>

      <div>
        <Form {...aiForm}>
          <form onSubmit={aiForm.handleSubmit(handleGenerate)}>
            <Card className="bg-black/20 backdrop-blur-lg border-white/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Wand2 className="text-primary"/> AI Assistant</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Generate your "About" section with AI. Provide some details and a desired tone.
                </p>
                <FormField
                  control={aiForm.control}
                  name="targetRoles"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Target Roles</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., Product Manager, Front-end Developer" {...field} className="bg-transparent"/>
                      </FormControl>
                      <FormDescription>Separate with commas.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={aiForm.control}
                  name="strengths"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Strengths</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., Leadership, Problem-solving" {...field} className="bg-transparent"/>
                      </FormControl>
                      <FormDescription>Separate with commas.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={aiForm.control}
                  name="industries"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Industries</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., SaaS, Fintech, Healthcare" {...field} className="bg-transparent"/>
                      </FormControl>
                      <FormDescription>Separate with commas.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={aiForm.control}
                  name="achievements"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Achievements</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., Increased sales by 20%, Launched a new feature" {...field} className="bg-transparent"/>
                      </FormControl>
                      <FormDescription>Separate with commas.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={aiForm.control}
                  name="tone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tone</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-transparent">
                            <SelectValue placeholder="Select a tone" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="professional">Professional</SelectItem>
                          <SelectItem value="friendly">Friendly</SelectItem>
                          <SelectItem value="innovative">Innovative</SelectItem>
                          <SelectItem value="creative">Creative</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter>
                <Button type="submit" disabled={isGenerating}>
                  {isGenerating ? 'Generating...' : 'Generate Content'}
                </Button>
              </CardFooter>
            </Card>
          </form>
        </Form>
      </div>
    </div>
  );
}
