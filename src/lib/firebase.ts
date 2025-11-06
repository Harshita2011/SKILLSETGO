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
  auth: Auth;
  db: Firestore;
}

let firebaseInstances: FirebaseInstances | null = null;

function initializeFirebase(): FirebaseInstances {
  if (typeof window === "undefined") {
    throw new Error("Firebase can only be initialized on the client side.");
  }
  
  if (firebaseInstances) {
    return firebaseInstances;
  }

  if (getApps().length === 0) {
    if (window.__firebase_config) {
      const app = initializeApp(window.__firebase_config);
      const auth = getAuth(app);
      const db = getFirestore(app);
      firebaseInstances = { app, auth, db };
    } else {
      throw new Error("Firebase configuration not found.");
    }
  } else {
    const app = getApp();
    const auth = getAuth(app);
    const db = getFirestore(app);
    firebaseInstances = { app, auth, db };
  }

  return firebaseInstances;
}

const appId = typeof window !== 'undefined' ? window.__app_id : undefined;

export { initializeFirebase };
export type { User } from "firebase/auth";
export type { FirebaseApp, Auth, Firestore, FirebaseInstances };