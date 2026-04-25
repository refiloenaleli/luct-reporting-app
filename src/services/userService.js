import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from './firebase';

export const ROLE_OPTIONS = [
  { label: 'Student', value: 'student' },
  { label: 'Lecturer', value: 'lecturer' },
  { label: 'PRL', value: 'prl' },
  { label: 'PL', value: 'pl' },
];

export const ROLE_LABELS = ROLE_OPTIONS.reduce((labels, option) => {
  labels[option.value] = option.label;
  return labels;
}, {});

export async function createUserProfile(user, profileData) {
  const profile = {
    uid: user.uid,
    name: profileData.name.trim(),
    email: profileData.email.trim().toLowerCase(),
    role: profileData.role,
  };

  await setDoc(doc(db, 'users', user.uid), profile);

  return profile;
}

export async function getUserProfile(uid) {
  const snapshot = await getDoc(doc(db, 'users', uid));

  if (!snapshot.exists()) {
    return null;
  }

  return snapshot.data();
}
