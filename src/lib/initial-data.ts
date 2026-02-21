import type { Resume } from './types';

// This is used to create a new, empty resume document for a new user in Firestore.
export const initialResumeData: Resume = {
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
