import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { auth } from '../lib/firebase';
import type { Credentials } from '../schemas/auth';

export function signIn({ email, password }: Credentials) {
  return signInWithEmailAndPassword(auth, email, password);
}

export function signUp({ email, password }: Credentials) {
  return createUserWithEmailAndPassword(auth, email, password);
}

export function logOut() {
  return signOut(auth);
}