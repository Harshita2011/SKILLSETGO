"use client";

import React, { createContext, useContext, ReactNode } from "react";
import { type Firestore } from "firebase/firestore";

interface FirestoreContextType {
  db: Firestore | null;
}

const FirestoreContext = createContext<FirestoreContextType | undefined>(undefined);

interface FirestoreProviderProps {
  children: ReactNode;
  db: Firestore | null;
}

export const FirestoreProvider = ({ children, db }: FirestoreProviderProps) => {
  return (
    <FirestoreContext.Provider value={{ db }}>
      {children}
    </FirestoreContext.Provider>
  );
};

export const useFirestore = () => {
  const context = useContext(FirestoreContext);
  if (context === undefined) {
    throw new Error("useFirestore must be used within a FirestoreProvider");
  }
  return context;
};
