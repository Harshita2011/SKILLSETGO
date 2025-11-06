"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode, useCallback } from "react";
import { onAuthStateChanged, User, signInWithCustomToken, Auth } from "firebase/auth";
import { type Firestore } from "firebase/firestore";
import { getFirebase } from "@/lib/firebase";
import { useToast } from "@/hooks/use-toast";

interface FirebaseAuthContextType {
  user: User | null;
  loading: boolean;
  login: () => Promise<void>;
  logout: () => Promise<void>;
  auth: Auth | null;
  db: Firestore | null;
}

const FirebaseAuthContext = createContext<FirebaseAuthContextType | undefined>(undefined);

export const FirebaseAuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [auth, setAuth] = useState<Auth | null>(null);
  const [db, setDb] = useState<Firestore | null>(null);
  const { toast } = useToast();
  
  useEffect(() => {
    const { auth: firebaseAuth, db: firestoreDb } = getFirebase();

    if (firebaseAuth && firestoreDb) {
      setAuth(firebaseAuth);
      setDb(firestoreDb);

      const unsubscribe = onAuthStateChanged(firebaseAuth, (user) => {
        setUser(user);
        setLoading(false);
      });

      return () => unsubscribe();
    } else {
        // This can happen on first render if firebase config is not ready.
        // We'll let the loading state be true until firebase is initialized.
        // The effect will re-run when dependencies change, but there are none.
        // So we will try again after a short delay.
        const timer = setTimeout(() => {
          const { auth: firebaseAuth, db: firestoreDb } = getFirebase();
           if (firebaseAuth && firestoreDb) {
              setAuth(firebaseAuth);
              setDb(firestoreDb);
           } else {
              setLoading(false); // Firebase is not available
           }
        }, 100);
        return () => clearTimeout(timer);
    }
  }, []);

  const login = useCallback(async () => {
    if (!auth) {
      toast({
          title: "Authentication service not ready",
          description: "Please try again in a moment.",
          variant: "destructive",
      });
      return;
    }
    setLoading(true);
    try {
      const token = window.__initial_auth_token;
      if (!token) {
        throw new Error("Authentication token not found.");
      }
      await signInWithCustomToken(auth, token);
      // The onAuthStateChanged listener will handle setting the user and updating loading state
    } catch (error) {
      console.error("Login failed:", error);
      toast({
        title: "Authentication Failed",
        description: "Could not sign you in. Please try again later.",
        variant: "destructive",
      });
      setLoading(false);
    }
  }, [auth, toast]);

  const logout = async () => {
    if (!auth) return;
    setLoading(true);
    try {
      await auth.signOut();
      setUser(null); // Explicitly set user to null on logout
    } catch (error) {
      console.error("Logout failed:", error);
      toast({
        title: "Logout Failed",
        description: "An error occurred during sign out.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <FirebaseAuthContext.Provider value={{ user, loading, login, logout, auth, db }}>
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
