// This file is intended to be used on the client side.
import { initializeApp, getApps, getApp, type FirebaseOptions, type FirebaseApp } from "firebase/app";
import { getAuth, signInWithCustomToken, onAuthStateChanged, type User, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";

// These are expected to be injected into the window object by an external script
declare global {
  interface Window {
    __firebase_config?: FirebaseOptions;
    __initial_auth_token?: string;
    __app_id?: string;
  }
}

let firebaseApp: FirebaseApp | undefined;
let auth: Auth | undefined;
let db: Firestore | undefined;

function getFirebase() {
  if (typeof window === "undefined") {
    return { firebaseApp: undefined, auth: undefined, db: undefined };
  }

  if (!firebaseApp) {
    if (getApps().length === 0 && window.__firebase_config) {
      firebaseApp = initializeApp(window.__firebase_config);
    } else {
      firebaseApp = getApp();
    }
  }

  if (!auth) {
    auth = getAuth(firebaseApp);
  }

  if (!db) {
    db = getFirestore(firebaseApp);
  }

  return { firebaseApp, auth, db };
}

const appId = typeof window !== 'undefined' ? window.__app_id : undefined;

export { getFirebase, appId, signInWithCustomToken, onAuthStateChanged };
export type { User };
