'use client';

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { BasicsForm } from './components/basics-form';
import { AboutForm } from './components/about-form';
import { ExperienceForm } from './components/experience-form';
import { EducationForm } from './components/education-form';
import { AutofillForm } from './components/autofill-form';

export default function ProfilePage() {
  return (
    <div 
      className="relative -m-4 md:-m-6 p-4 md:p-6 bg-cover bg-center min-h-full dark"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1677756119517-756a188d2d94?q=80&w=1920&auto=format&fit=crop')"
      }}
    >
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10">
        <Tabs defaultValue="basics" className="w-full">
          <TabsList className="grid w-full grid-cols-5 bg-black/20 backdrop-blur-sm border border-white/10 text-primary-foreground">
            <TabsTrigger value="basics" className="text-primary-foreground data-[state=active]:bg-white/20 data-[state=active]:text-white">Basics</TabsTrigger>
            <TabsTrigger value="about" className="text-primary-foreground data-[state=active]:bg-white/20 data-[state=active]:text-white">About</TabsTrigger>
            <TabsTrigger value="experience" className="text-primary-foreground data-[state=active]:bg-white/20 data-[state=active]:text-white">Experience</TabsTrigger>
            <TabsTrigger value="education" className="text-primary-foreground data-[state=active]:bg-white/20 data-[state=active]:text-white">Education</TabsTrigger>
            <TabsTrigger value="autofill" className="text-primary-foreground data-[state=active]:bg-white/20 data-[state=active]:text-white">AI Autofill</TabsTrigger>
          </TabsList>
          <TabsContent value="basics">
            <BasicsForm />
          </TabsContent>
          <TabsContent value="about">
            <AboutForm />
          </TabsContent>
          <TabsContent value="experience">
            <ExperienceForm />
          </TabsContent>
          <TabsContent value="education">
            <EducationForm />
          </TabsContent>
          <TabsContent value="autofill">
            <AutofillForm />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
