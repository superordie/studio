'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useEffect } from 'react';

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
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { useResume } from '@/context/resume-context';
import { useToast } from '@/hooks/use-toast';
import type { Basics } from '@/lib/types';

const basicsSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  headline: z.string().min(5, 'Headline must be at least 5 characters.'),
  email: z.string().email('Invalid email address.'),
  phone: z.string().optional(),
  location: z.string().optional(),
  website: z.string().url('Invalid URL.').optional().or(z.literal('')),
  profileImage: z.string().url('Invalid URL for profile image.').optional().or(z.literal('')),
});

export function BasicsForm() {
  const { resume, updateResume } = useResume();
  const { toast } = useToast();

  const form = useForm<Basics>({
    resolver: zodResolver(basicsSchema),
    defaultValues: resume.basics,
    mode: 'onChange',
  });

  useEffect(() => {
    form.reset(resume.basics);
  }, [resume.basics, form]);

  function onSubmit(data: Basics) {
    updateResume({ basics: data });
    toast({
      title: 'Success',
      description: 'Your basic information has been updated.',
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <Card className="bg-transparent border-0 shadow-none">
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-6 md:grid-cols-2">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Alex Doe" {...field} className="bg-transparent border-white/20" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="headline"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Headline</FormLabel>
                  <FormControl>
                    <Input placeholder="Full-Stack Developer" {...field} className="bg-transparent border-white/20" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="alex.doe@email.com" {...field} className="bg-transparent border-white/20" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone Number</FormLabel>
                  <FormControl>
                    <Input placeholder="123-456-7890" {...field} className="bg-transparent border-white/20" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Location</FormLabel>
                  <FormControl>
                    <Input placeholder="San Francisco, CA" {...field} className="bg-transparent border-white/20" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="website"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Website</FormLabel>
                  <FormControl>
                    <Input placeholder="https://your-portfolio.com" {...field} className="bg-transparent border-white/20" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="md:col-span-2">
              <FormField
                control={form.control}
                name="profileImage"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Profile Image URL</FormLabel>
                    <FormControl>
                      <Input placeholder="https://your-image.com/profile.png" {...field} className="bg-transparent border-white/20" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit">Save Changes</Button>
          </CardFooter>
        </Card>
      </form>
    </Form>
  );
}
