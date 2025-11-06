"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode, useCallback } from "react";
import { onAuthStateChanged, User, signInWithCustomToken, Auth } from "firebase/auth";
import { type Firestore } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";

interface FirebaseAuthContextType {
  user: User | null;
  loading: boolean;
  authLoading: boolean; // New combined loading state
  login: () => Promise<void>;
  logout: () => Promise<void>;
  auth: Auth | null;
  db: Firestore | null;
}

const FirebaseAuthContext = createContext<FirebaseAuthContextType | undefined>(undefined);

interface FirebaseAuthProviderProps {
  children: ReactNode;
  auth: Auth | null;
  db: Firestore | null;
}

export const FirebaseAuthProvider = ({ children, auth, db }: FirebaseAuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [authStateLoading, setAuthStateLoading] = useState(true);
  const { toast } = useToast();

  const firebaseLoading = auth === null || db === null;
  const authLoading = firebaseLoading || authStateLoading;

  useEffect(() => {
    if (!auth) {
      setAuthStateLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setAuthStateLoading(false);
    });

    return () => unsubscribe();
  }, [auth]);

  const login = useCallback(async () => {
    if (authLoading || !auth) {
       toast({
        title: "Authentication service not ready",
        description: "Please try again in a moment.",
        variant: "destructive",
      });
      return;
    }
    setAuthStateLoading(true);
    try {
      const token = window.__initial_auth_token;
      if (!token) {
        throw new Error("Authentication token not found.");
      }
      await signInWithCustomToken(auth, token);
      // onAuthStateChanged will handle the user state update
    } catch (error) {
      console.error("Login failed:", error);
      toast({
        title: "Authentication Failed",
        description: error instanceof Error ? error.message : "Could not sign you in.",
        variant: "destructive",
      });
      setAuthStateLoading(false);
    }
  }, [auth, authLoading, toast]);

  const logout = async () => {
    if (!auth) return;
    setAuthStateLoading(true);
    try {
      await auth.signOut();
      setUser(null);
    } catch (error) {
      console.error("Logout failed:", error);
      toast({
        title: "Logout Failed",
        description: "An error occurred during sign out.",
        variant: "destructive",
      });
    } finally {
      setAuthStateLoading(false);
    }
  };

  return (
    <FirebaseAuthContext.Provider value={{ user, loading: authStateLoading, authLoading, login, logout, auth, db }}>
      {children}
    </FirebaseAuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(FirebaseAuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within a FirebaseAuthProvider");
  }
  return context;
};