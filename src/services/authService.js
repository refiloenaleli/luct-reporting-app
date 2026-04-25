import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { auth } from './firebase';
import { createUserProfile } from './userService';

export function observeAuthState(listener) {
  return onAuthStateChanged(auth, listener);
}

export async function loginUser(email, password) {
  const response = await signInWithEmailAndPassword(
    auth,
    email.trim().toLowerCase(),
    password
  );

  return response.user;
}

export async function registerUser(profileData) {
  const response = await createUserWithEmailAndPassword(
    auth,
    profileData.email.trim().toLowerCase(),
    profileData.password
  );

  await createUserProfile(response.user, profileData);

  return response.user;
}

export function logoutUser() {
  return signOut(auth);
}
