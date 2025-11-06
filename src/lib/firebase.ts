// This file is intended to be used on the client side.
import { initializeApp, getApps, getApp, type FirebaseOptions, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";

// These are expected to be injected into the window object by an external script
declare global {
  interface Window {
    __firebase_config?: FirebaseOptions;
    __initial_auth_token?: string;
    __app_id?: string;
  }
}

type FirebaseInstances = {
  app: FirebaseApp;
  auth: Auth | null; // Auth can be null if not used
  db: Firestore;
}

let firebaseInstances: FirebaseInstances | null = null;

function initializeFirebase(): FirebaseInstances {
  if (typeof window === "undefined") {
    // This should not happen in the intended client-side usage.
    // Return a dummy object or throw an error, depending on desired server-side behavior.
    // For this app, we expect client-side only, but to prevent hard crash on server:
    return { app: null, auth: null, db: null } as any;
  }
  
  if (firebaseInstances) {
    return firebaseInstances;
  }

  if (getApps().length === 0) {
    if (window.__firebase_config) {
      const app = initializeApp(window.__firebase_config);
      const db = getFirestore(app);
      // We are not using auth, so we can set it to null.
      firebaseInstances = { app, auth: null, db };
    } else {
      throw new Error("Firebase configuration not found.");
    }
  } else {
    const app = getApp();
    const db = getFirestore(app);
    firebaseInstances = { app, auth: null, db };
  }

  return firebaseInstances;
}

const appId = typeof window !== 'undefined' ? window.__app_id : undefined;

export { initializeFirebase };
export type { User } from "firebase/auth";
export type { FirebaseApp, Auth, Firestore, FirebaseInstances };
