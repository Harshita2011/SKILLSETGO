// This file is intended to be used on the client side.
import { initializeApp, getApps, getApp, type FirebaseOptions, type FirebaseApp } from "firebase/app";
// We are not using auth or firestore anymore, so we can remove the imports
// import { getAuth, type Auth } from "firebase/auth";
// import { getFirestore, type Firestore } from "firebase/firestore";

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
  // auth: Auth | null; 
  // db: Firestore | null;
}

let firebaseInstances: FirebaseInstances | null = null;

function initializeFirebase(): FirebaseInstances | null {
  if (typeof window === "undefined") {
    return null;
  }
  
  if (firebaseInstances) {
    return firebaseInstances;
  }

  if (getApps().length === 0) {
    if (window.__firebase_config) {
      const app = initializeApp(window.__firebase_config);
      // const db = getFirestore(app);
      // We are not using auth, so we can set it to null.
      firebaseInstances = { app };
    } else {
     // Do not throw an error, just return null
     return null;
    }
  } else {
    const app = getApp();
    // const db = getFirestore(app);
    firebaseInstances = { app };
  }

  return firebaseInstances;
}

const appId = typeof window !== 'undefined' ? window.__app_id : undefined;

export { initializeFirebase };
// export type { User } from "firebase/auth";
export type { FirebaseApp, FirebaseInstances };
// export type { Auth, Firestore };
