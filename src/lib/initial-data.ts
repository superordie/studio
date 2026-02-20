import type { Resume } from './types';

export const initialResumeData: Resume = {
  basics: {
    name: 'Alex Doe',
    email: 'alex.doe@email.com',
    phone: '123-456-7890',
    location: 'San Francisco, CA',
    website: 'alexdoe.dev',
    headline: 'Full-Stack Developer | Building for the Web',
    profileImage: 'https://picsum.photos/seed/alex-doe/200/200',
  },
  about: {
    shortBio: 'Innovative Full-Stack Developer with a passion for creating seamless user experiences and robust back-end solutions.',
    longAbout:
      "As a results-driven Full-Stack Developer with over 5 years of experience, I specialize in building and scaling web applications using modern technologies like React, Node.js, and Next.js. My journey in software development has been fueled by a commitment to quality and a desire to solve complex problems. I thrive in collaborative environments, contributing to both front-end and back-end development to deliver high-quality products from concept to deployment. I am constantly learning and adapting to new challenges, with a strong focus on writing clean, efficient, and maintainable code. My goal is to leverage my skills to create meaningful digital experiences that make a difference.",
  },
  experience: [
    {
      id: 'exp1',
      role: 'Senior Software Engineer',
      company: 'Tech Solutions Inc.',
      startDate: '2021-01-01',
      endDate: 'Present',
      responsibilities: [
        'Led the development of a new client-facing dashboard using React and TypeScript.',
        'Mentored junior developers, providing code reviews and technical guidance.',
        'Architected and implemented a new microservices-based backend.',
      ],
    },
    {
      id: 'exp2',
      role: 'Software Engineer',
      company: 'Innovate Co.',
      startDate: '2018-06-01',
      endDate: '2020-12-31',
      responsibilities: [
        'Developed and maintained features for a large-scale e-commerce platform.',
        'Collaborated with designers to implement responsive and accessible user interfaces.',
        'Improved application performance by optimizing database queries and front-end code.',
      ],
    },
  ],
  education: [
    {
      id: 'edu1',
      institution: 'University of Technology',
      degree: 'B.S. in Computer Science',
      startDate: '2014-09-01',
      endDate: '2018-05-31',
    },
  ],
  projects: [
    {
      id: 'proj1',
      title: 'Portfolio Website',
      description: 'A personal portfolio website to showcase my projects and skills, built with Next.js and Tailwind CSS.',
      evidence: [{ type: 'url', value: 'https://alexdoe.dev' }],
      coverImage: 'https://picsum.photos/seed/proj1/600/400',
    },
    {
      id: 'proj2',
      title: 'E-commerce Store API',
      description: 'A RESTful API for an e-commerce store with features like product management, user authentication, and order processing.',
      evidence: [{ type: 'url', value: 'https://github.com/alexdoe/ecommerce-api' }],
      coverImage: 'https://picsum.photos/seed/proj2/600/400',
    },
  ],
};
