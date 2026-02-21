'use client';

import {
  collection,
  doc,
  getDoc,
  getDocs,
  writeBatch,
  type Firestore,
} from 'firebase/firestore';
import type { Resume } from '@/lib/types';
import { emptyResumeData } from './initial-data';

// This function clears all documents in a subcollection.
// It's used here to ensure that when a user publishes, the Firestore data
// is a mirror of their current local state, removing old items.
async function clearSubcollection(
  firestore: Firestore,
  collectionPath: string
) {
  const collectionRef = collection(firestore, collectionPath);
  const snapshot = await getDocs(collectionRef);
  if (snapshot.empty) {
    return;
  }
  const batch = writeBatch(firestore);
  snapshot.docs.forEach((doc) => {
    batch.delete(doc.ref);
  });
  await batch.commit();
}

/**
 * Saves the entire resume object to Firestore, overwriting the previous public version.
 */
export async function saveResumeToFirestore(
  firestore: Firestore,
  userId: string,
  resume: Resume
) {
  const batch = writeBatch(firestore);

  // 1. Save UserProfile (Basics + About)
  const profileRef = doc(firestore, 'users', userId, 'userProfile', 'data');
  const userProfileData = {
    userId: userId,
    id: 'data',
    firstName: resume.basics.name.split(' ')[0] || '',
    lastName: resume.basics.name.split(' ').slice(1).join(' ') || '',
    title: resume.basics.headline,
    email: resume.basics.email,
    phone: resume.basics.phone,
    website: resume.basics.website,
    location: resume.basics.location,
    shortBio: resume.about.shortBio,
    aboutParagraph: resume.about.longAbout,
    profileImageUrl: resume.basics.profileImage,
  };
  batch.set(profileRef, userProfileData, { merge: true });

  // 2. Clear and save all Job Experiences
  const expCollectionPath = `users/${userId}/jobExperiences`;
  await clearSubcollection(firestore, expCollectionPath);
  resume.experience.forEach((exp) => {
    const expRef = doc(collection(firestore, expCollectionPath));
    const experienceData = {
      ...exp,
      title: exp.role,
      companyName: exp.company,
      id: expRef.id,
      userId: userId,
      responsibility1: exp.responsibilities[0] || '',
      responsibility2: exp.responsibilities[1] || '',
      responsibility3: exp.responsibilities[2] || '',
    };
    delete (experienceData as any).responsibilities;
    delete (experienceData as any).role;
    delete (experienceData as any).company;
    batch.set(expRef, experienceData);
  });

  // 3. Clear and save all Education entries
  const eduCollectionPath = `users/${userId}/education`;
  await clearSubcollection(firestore, eduCollectionPath);
  resume.education.forEach((edu) => {
    const eduRef = doc(collection(firestore, eduCollectionPath));
    batch.set(eduRef, { ...edu, id: eduRef.id, institutionName: edu.institution, userId: userId });
  });

  // 4. Clear and save all Projects
  const projCollectionPath = `users/${userId}/projects`;
  await clearSubcollection(firestore, projCollectionPath);
  resume.projects.forEach((proj) => {
    const projRef = doc(collection(firestore, projCollectionPath));
    const projectData = {
      userId,
      id: projRef.id,
      title: proj.title,
      description: proj.description,
      thumbnailUrl: proj.coverImage,
      displayOrder: 0,
      projectUrl: proj.evidence.find(e => e.type === 'url')?.value || '',
    };
    batch.set(projRef, projectData);
    // Note: ProjectEvidence subcollection is not handled in this version
    // for simplicity, as it would require file upload handling.
  });

  await batch.commit();
}

/**
 * Fetches and reconstructs the entire resume object from Firestore.
 */
export async function getResumeFromFirestore(
  firestore: Firestore,
  userId: string
): Promise<Resume | null> {
  const resume: Resume = { ...emptyResumeData };
  let hasData = false;

  // 1. Get UserProfile
  const profileRef = doc(firestore, 'users', userId, 'userProfile', 'data');
  const profileSnap = await getDoc(profileRef);

  if (profileSnap.exists()) {
    hasData = true;
    const profileData = profileSnap.data();
    resume.basics = {
      name: `${profileData.firstName || ''} ${profileData.lastName || ''}`.trim(),
      headline: profileData.title || '',
      email: profileData.email || '',
      phone: profileData.phone || '',
      location: profileData.location || '',
      website: profileData.website || '',
      profileImage: profileData.profileImageUrl || '',
    };
    resume.about = {
      shortBio: profileData.shortBio || '',
      longAbout: profileData.aboutParagraph || '',
    };
  } else {
    return null; // If there's no profile, we assume no resume exists.
  }

  // 2. Get Experience
  const expCollectionRef = collection(firestore, 'users', userId, 'jobExperiences');
  const expSnap = await getDocs(expCollectionRef);
  resume.experience = expSnap.docs.map(doc => {
    const data = doc.data();
    return {
      id: doc.id,
      role: data.title,
      company: data.companyName,
      startDate: data.startDate,
      endDate: data.endDate,
      responsibilities: [data.responsibility1, data.responsibility2, data.responsibility3].filter(Boolean),
    };
  });

  // 3. Get Education
  const eduCollectionRef = collection(firestore, 'users', userId, 'education');
  const eduSnap = await getDocs(eduCollectionRef);
  resume.education = eduSnap.docs.map(doc => {
      const data = doc.data();
      return {
          id: doc.id,
          institution: data.institutionName,
          degree: data.degree,
          startDate: data.startDate,
          endDate: data.endDate,
      }
  });

  // 4. Get Projects
  const projCollectionRef = collection(firestore, 'users', userId, 'projects');
  const projSnap = await getDocs(projCollectionRef);
  resume.projects = projSnap.docs.map(doc => {
    const data = doc.data();
    const evidence = [];
    if (data.projectUrl) {
        evidence.push({ type: 'url' as 'url' | 'file', value: data.projectUrl });
    }
    return {
      id: doc.id,
      title: data.title,
      description: data.description,
      coverImage: data.thumbnailUrl,
      evidence: evidence,
    };
  });

  return hasData ? resume : null;
}
