
'use client';
import {
  Auth, // Import Auth type for type hinting
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  UserCredential,
  // Assume getAuth and app are initialized elsewhere
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { getSdks } from '.';

async function setSessionCookie(userCredential: UserCredential) {
  const idToken = await userCredential.user.getIdToken();
  await fetch('/api/auth/sign-in', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({idToken}),
  });
}

/** Initiate anonymous sign-in (non-blocking). */
export function initiateAnonymousSignIn(authInstance: Auth): Promise<void> {
  // CRITICAL: Call signInAnonymously directly. Do NOT use 'await signInAnonymously(...)'.
  return signInAnonymously(authInstance).then(setSessionCookie).then(() => {});
  // Code continues immediately. Auth state change is handled by onAuthStateChanged listener.
}

/** Initiate email/password sign-up (non-blocking). */
export function initiateEmailSignUp(authInstance: Auth, email: string, password: string, name: string, handle: string, role: 'student' | 'parent' | 'admin'): Promise<void> {
  const promise = createUserWithEmailAndPassword(authInstance, email, password);
  
  promise.then(async (userCredential) => {
    // Once user is created in Auth, create their profile doc in Firestore.
    const { firestore } = getSdks(authInstance.app);
    const userDocRef = doc(firestore, 'users', userCredential.user.uid);
    
    await setDoc(userDocRef, {
      id: userCredential.user.uid,
      email,
      name,
      handle,
      bio: "Welcome to EduVerse Architect! This is your bio.",
      role: role,
      willingToTutor: false,
      medium: ['English'],
      avatarUrl: '', // Will use placeholder on profile page
      knowledgePoints: role === 'student' ? 100 : 0,
      wallet: role === 'student' ? 100 : 0, // Start with some welcome coins for students
      subscription: 'free',
      achievements: [],
      subjects: [],
      interests: [],
      isParentalVerified: false,
    });
    
    // After creating the profile, set the session cookie.
    await setSessionCookie(userCredential);
  }).catch((error) => {
    // The error will be caught by the calling function's catch block.
    // We just re-throw it here so it propagates.
    throw error;
  });

  return promise.then(() => {});
}


/** Initiate email/password sign-in (non-blocking). */
export function initiateEmailSignIn(authInstance: Auth, email: string, password: string): Promise<void> {
  // CRITICAL: Call signInWithEmailAndPassword directly. Do NOT use 'await signInWithEmailAndPassword(...)'.
  return signInWithEmailAndPassword(authInstance, email, password).then(setSessionCookie).then(() => {});
  // Code continues immediately. Auth state change is handled by onAuthStateChanged listener.
}
