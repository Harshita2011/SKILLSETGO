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
    try {
      const instances = initializeFirebase();
      setFirebase(instances);
    } catch (e) {
      console.error("Firebase initialization failed:", e);
      setError(e instanceof Error ? e.message : "Failed to initialize Firebase.");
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
