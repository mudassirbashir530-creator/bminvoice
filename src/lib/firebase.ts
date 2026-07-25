import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAmLcXya782YrRXs153iCFzNyM-CtFvBc0",
  authDomain: "bminvoice-1515c.firebaseapp.com",
  projectId: "bminvoice-1515c",
  storageBucket: "bminvoice-1515c.firebasestorage.app",
  messagingSenderId: "120098373044",
  appId: "1:120098373044:web:b721183a5b75b8e970c6e1",
  measurementId: "G-KH9291RMMN"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
