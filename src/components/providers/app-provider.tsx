"use client";

import type { ReactNode } from "react";
import { FirebaseAuthProvider } from "@/contexts/firebase-auth-context";
import { Toaster } from "@/components/ui/toaster";

export function AppProvider({ children }: { children: ReactNode }) {
  return (
    <FirebaseAuthProvider>
      {children}
      <Toaster />
    </FirebaseAuthProvider>
  );
}
