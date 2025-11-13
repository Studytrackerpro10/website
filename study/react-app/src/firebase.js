// Minimal Firebase setup (Firestore + Auth only). No Storage used in this project.
import { initializeApp, getApps } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyCvORV9kx6gvqPqVNSbzEdKfcRbgtEHrC4",
  authDomain: "doubtlink-2fcab.firebaseapp.com",
  projectId: "doubtlink-2fcab",
  storageBucket: "doubtlink-2fcab.firebasestorage.app",
  messagingSenderId: "117590846403",
  appId: "1:117590846403:web:e47c82cc9a11b244f36b76",
  measurementId: "G-THHTTZ8027"
}

let app
if(!getApps().length) app = initializeApp(firebaseConfig)
else app = getApps()[0]

export const auth = getAuth(app)
export const db = getFirestore(app)

// Note: No getStorage() import/usage to ensure Storage is not used
