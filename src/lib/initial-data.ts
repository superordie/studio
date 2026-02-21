import type { Resume } from './types';

// This is used to create an empty resume for the initial server render to prevent hydration errors.
export const emptyResumeData: Resume = {
  basics: {
    name: '',
    email: '',
    headline: '',
    profileImage: '',
    location: '',
    phone: '',
    website: '',
  },
  about: {
    shortBio: '',
    longAbout: '',
  },
  experience: [],
  education: [],
  projects: [],
};


// This is used to create a new, example resume document for a new user.
export const initialResumeData: Resume = {
  basics: {
    name: 'Alex Doe',
    email: 'alex.doe@example.com',
    headline: 'Full-Stack Developer & AI Enthusiast',
    profileImage: 'https://i.postimg.cc/050FkLLz/RUID09f9bf3e46d044ec94fb33ede6dbed11.jpg',
    location: 'San Francisco, CA',
    phone: '123-456-7890',
    website: 'alexdoe.com',
  },
  about: {
    shortBio: 'Innovative developer with a passion for building intelligent applications. Skilled in modern web technologies and always eager to tackle new challenges.',
    longAbout: 'As a skilled full-stack developer with over five years of experience, I specialize in creating robust and scalable web applications. My expertise lies in front-end technologies like React and Next.js, as well as back-end development with Node.js and Python. I am passionate about leveraging AI and machine learning to build smarter, more intuitive user experiences. I thrive in collaborative environments and am always eager to learn new technologies to drive impactful results.',
  },
  experience: [
    {
      id: 'exp1',
      role: 'Senior Software Engineer',
      company: 'Tech Solutions Inc.',
      startDate: '2021-01-15',
      endDate: 'Present',
      responsibilities: [
        'Led the development of a new client-facing dashboard using React, Redux, and TypeScript, improving user engagement by 25%.',
        'Architected and implemented a new RESTful API service with Node.js and Express, handling over 1 million requests per day.',
        'Mentored junior developers, conducting code reviews and providing technical guidance to foster team growth and improve code quality.',
      ],
    },
     {
      id: 'exp2',
      role: 'Software Engineer',
      company: 'Digital Innovations LLC',
      startDate: '2019-06-01',
      endDate: '2021-01-10',
      responsibilities: [
        'Developed and maintained features for a large-scale e-commerce platform using Python and Django.',
        'Contributed to the migration of legacy code to a modern microservices architecture.',
        'Collaborated with the product team to define feature requirements and timelines.',
      ],
    },
  ],
  education: [
    {
      id: 'edu1',
      institution: 'University of Technology',
      degree: 'Bachelor of Science in Computer Science',
      startDate: '2017-09-01',
      endDate: '2021-06-15',
    },
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'AI-Powered Content Summarizer',
      description: 'A web application that uses a custom-trained NLP model to summarize long articles and documents, providing users with quick insights.\n\nKey aspects:\n- Deployed a Python backend with Flask.\n- Built a responsive front-end with React.\n- Achieved a 90% accuracy rate in text summarization.',
      evidence: [
        {
          type: 'url',
          value: 'https://github.com/example/content-summarizer',
        },
      ],
      coverImage: `https://picsum.photos/seed/summarizer/600/400`,
    },
    {
      id: 'proj-2',
      title: 'E-commerce Analytics Platform',
      description: 'A comprehensive dashboard for e-commerce businesses to track sales, customer behavior, and inventory in real-time.\n\nKey aspects:\n- Integrated with Shopify and WooCommerce APIs.\n- Visualized data using D3.js for interactive charts.\n- Processed and analyzed large datasets with PostgreSQL.',
      evidence: [
        {
          type: 'url',
          value: 'https://github.com/example/ecommerce-analytics',
        },
      ],
      coverImage: `https://picsum.photos/seed/ecommerce/600/400`,
    },
  ],
};
