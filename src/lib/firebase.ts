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

let firebaseApp: FirebaseApp | undefined;
let auth: Auth | undefined;
let db: Firestore | undefined;

function getFirebase() {
  if (typeof window === "undefined") {
    // On the server, we return undefined. Firebase should only be used on the client.
    return { firebaseApp: undefined, auth: undefined, db: undefined };
  }

  if (!firebaseApp) {
    if (getApps().length === 0) {
      if (window.__firebase_config) {
        firebaseApp = initializeApp(window.__firebase_config);
      } else {
        // If config is not available, we can't initialize.
        // This might happen during the initial server render before client hydration.
        return { firebaseApp: undefined, auth: undefined, db: undefined };
      }
    } else {
      firebaseApp = getApp();
    }
    auth = getAuth(firebaseApp);
    db = getFirestore(firebaseApp);
  }

  return { firebaseApp, auth, db };
}

const appId = typeof window !== 'undefined' ? window.__app_id : undefined;

export { getFirebase, appId };
export type { User } from "firebase/auth";
