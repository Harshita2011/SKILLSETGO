"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode, useCallback } from "react";
import { onAuthStateChanged, User, getAuth, signInWithCustomToken, Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";
import { getFirebase } from "@/lib/firebase";
import { useToast } from "@/hooks/use-toast";

interface FirebaseAuthContextType {
  user: User | null;
  loading: boolean;
  login: () => Promise<void>;
  logout: () => Promise<void>;
  db: Firestore | null;
}

const FirebaseAuthContext = createContext<FirebaseAuthContextType | undefined>(undefined);

export const FirebaseAuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [auth, setAuth] = useState<Auth | null>(null);
  const [db, setDb] = useState<Firestore | null>(null);
  const { toast } = useToast();
  
  const initFirebase = useCallback(() => {
    const { auth: firebaseAuth, db: firestoreDb } = getFirebase();
    setAuth(firebaseAuth);
    setDb(firestoreDb);
    return firebaseAuth;
  }, []);

  useEffect(() => {
    const firebaseAuth = auth ?? initFirebase();
    if (!firebaseAuth) {
        setLoading(false);
        return;
    }
    const unsubscribe = onAuthStateChanged(firebaseAuth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [auth, initFirebase]);

  const login = useCallback(async () => {
    const firebaseAuth = auth ?? initFirebase();
    if (!firebaseAuth) {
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
      await signInWithCustomToken(firebaseAuth, token);
      // The onAuthStateChanged listener will handle setting the user and loading state
    } catch (error) {
      console.error("Login failed:", error);
      toast({
        title: "Authentication Failed",
        description: "Could not sign you in. Please try again later.",
        variant: "destructive",
      });
      setLoading(false);
    }
  }, [toast, auth, initFirebase]);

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
    <FirebaseAuthContext.Provider value={{ user, loading, login, logout, db }}>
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
