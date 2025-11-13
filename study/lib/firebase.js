// lib/firebase.js
import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Firebase config (from your message)
const firebaseConfig = {
  apiKey: "AIzaSyCvORV9kx6gvqPqVNSbzEdKfcRbgtEHrC4",
  authDomain: "doubtlink-2fcab.firebaseapp.com",
  projectId: "doubtlink-2fcab",
  storageBucket: "doubtlink-2fcab.firebasestorage.app",
  messagingSenderId: "117590846403",
  appId: "1:117590846403:web:e47c82cc9a11b244f36b76",
  measurementId: "G-THHTTZ8027"
};

let app;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Note: Use modular Firestore methods (getDoc, setDoc, collection, addDoc) in pages/components
