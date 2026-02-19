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

export default function ProfilePage() {
  return (
    <Tabs defaultValue="basics" className="w-full">
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="basics">Basics</TabsTrigger>
        <TabsTrigger value="about">About</TabsTrigger>
        <TabsTrigger value="experience">Experience</TabsTrigger>
        <TabsTrigger value="education">Education</TabsTrigger>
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
    </Tabs>
  );
}
