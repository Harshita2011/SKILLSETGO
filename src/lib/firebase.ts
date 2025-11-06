// This file is intended to be used on the client side.
import { initializeApp, getApps, getApp, type FirebaseOptions, type FirebaseApp } from "firebase/app";
import { getAuth, signInWithCustomToken, onAuthStateChanged, type User } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";

// These are expected to be injected into the window object by an external script
declare global {
  interface Window {
    __firebase_config?: FirebaseOptions;
    __initial_auth_token?: string;
    __app_id?: string;
  }
}

function getFirebase() {
  let firebaseApp: FirebaseApp | undefined;
  let auth: any;
  let db: Firestore | undefined;

  if (typeof window !== "undefined") {
    if (getApps().length === 0 && window.__firebase_config) {
      firebaseApp = initializeApp(window.__firebase_config);
    } else if (getApps().length > 0) {
      firebaseApp = getApp();
    }
  }

  if (firebaseApp) {
    auth = getAuth(firebaseApp);
    db = getFirestore(firebaseApp);
  }
  
  return { firebaseApp, auth, db };
}

const appId = typeof window !== 'undefined' ? window.__app_id : undefined;
const { auth, db } = getFirebase();

export { auth, db, appId, signInWithCustomToken, onAuthStateChanged, getFirebase };
export type { User };
