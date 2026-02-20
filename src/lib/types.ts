export type Basics = {
  name: string;
  email: string;
  phone?: string;
  location?: string;
  website?: string;
  headline: string;
  profileImage?: string;
};

export type About = {
  longAbout: string;
  shortBio: string;
};

export type Experience = {
  id: string;
  role: string;
  company: string;
  startDate?: string;
  endDate?: string;
  responsibilities: [string, string, string];
};

export type Education = {
  id: string;
  institution: string;
  degree: string;
  startDate?: string;
  endDate?: string;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  evidence: {
    type: 'url' | 'file';
    value: string;
    name?: string;
  }[];
  coverImage?: string;
};

export type Resume = {
  basics: Basics;
  about: About;
  experience: Experience[];
  education: Education[];
  projects: Project[];
};
