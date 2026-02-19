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
    <Tabs defaultValue="basics" className="w-full">
      <TabsList className="grid w-full grid-cols-5">
        <TabsTrigger value="basics">Basics</TabsTrigger>
        <TabsTrigger value="about">About</TabsTrigger>
        <TabsTrigger value="experience">Experience</TabsTrigger>
        <TabsTrigger value="education">Education</TabsTrigger>
        <TabsTrigger value="autofill">AI Autofill</TabsTrigger>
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
  );
}
