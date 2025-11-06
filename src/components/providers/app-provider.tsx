"use client";

import type { ReactNode } from "react";
import { FirebaseAuthProvider } from "@/contexts/firebase-auth-context";
import { Toaster } from "@/components/ui/toaster";
import { FirebaseClientProvider } from "./firebase-client-provider";

export function AppProvider({ children }: { children: ReactNode }) {
  return (
    <FirebaseClientProvider>
      {(firebase) => (
        <FirebaseAuthProvider auth={firebase?.auth ?? null} db={firebase?.db ?? null}>
          {children}
          <Toaster />
        </FirebaseAuthProvider>
      )}
    </FirebaseClientProvider>
  );
}