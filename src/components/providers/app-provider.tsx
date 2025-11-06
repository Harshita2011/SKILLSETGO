"use client";

import type { ReactNode } from "react";
import { Toaster } from "@/components/ui/toaster";
import { FirebaseClientProvider } from "./firebase-client-provider";
import { FirestoreProvider } from "@/contexts/firestore-context";

export function AppProvider({ children }: { children: ReactNode }) {
  return (
    <FirebaseClientProvider>
      {(firebase) => (
        <FirestoreProvider db={firebase?.db ?? null}>
          {children}
          <Toaster />
        </FirestoreProvider>
      )}
    </FirebaseClientProvider>
  );
}
