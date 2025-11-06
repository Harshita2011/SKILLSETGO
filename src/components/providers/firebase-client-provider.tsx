"use client";

import { useEffect, useState, type ReactNode } from "react";
import { initializeFirebase, type FirebaseInstances } from "@/lib/firebase";

interface FirebaseClientProviderProps {
  children: (firebase: FirebaseInstances | null) => ReactNode;
}

export function FirebaseClientProvider({ children }: FirebaseClientProviderProps) {
  const [firebase, setFirebase] = useState<FirebaseInstances | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Only run this on the client
    if (typeof window !== "undefined") {
      try {
        // Ensure config is available before initializing
        if (window.__firebase_config) {
            const instances = initializeFirebase();
            setFirebase(instances);
        } else {
            // If config is not there, it might be loading. We can either wait or handle it.
            // For now, let's log a warning, as the config should be injected.
            console.warn("Firebase config not found on window, initialization deferred.");
        }
      } catch (e) {
        console.error("Firebase initialization failed:", e);
        setError(e instanceof Error ? e.message : "Failed to initialize Firebase.");
      }
    }
  }, []);

  if (error) {
    // You could render a more user-friendly error message here
    return <div>Error: {error}</div>;
  }

  // Render children, passing the firebase instances.
  // The children function can decide to render a loading state if firebase is null.
  return <>{children(firebase)}</>;
}
