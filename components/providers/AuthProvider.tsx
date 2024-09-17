"use client"

import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  User as AuthUser,
  UserCredential,
} from "firebase/auth";
import { createContext, useEffect, useState, ReactNode } from "react";
import { auth } from "@/firebase";
import React from "react";

export interface AuthSessionType {
  createUser: (email: string, password: string) => Promise<UserCredential>;
  user: AuthUser | null;
  loginUser: (email: string, password: string) => Promise<UserCredential>;
  logOut: () => Promise<void>;
  loading: boolean;
  setLoading: (loading: boolean) => void;
}

export const AuthContext = createContext<AuthSessionType | null>(null);

interface AuthProviderProps {
  children: ReactNode;
}

const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<null | AuthUser>(auth.currentUser);
  const [loading, setLoading] = useState(true);


  const createUser = async (
    email: string,
    password: string,
  ): Promise<UserCredential> => {
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const loginUser = async (
    email: string,
    password: string,
  ): Promise<UserCredential> => {
    setLoading(true);

    // Login the user
    const sinedInUser = await signInWithEmailAndPassword(auth, email, password);

    setLoading(false);
    return sinedInUser;
  };

  const logOut = (): Promise<void> => {
    return signOut(auth);
  };

  // useEffect(() => {
    // const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      // setUser(currentUser);
      // if (currentUser !== null ) {
      //   const user = await (new User({ uid: currentUser.uid, email: currentUser.email })).getInstance();
      //   setUserRole(user.role);
      // }

  //     if (loading == true) setLoading(false);
  //   });

  //   return () => {
  //     unsubscribe();
  //   };
  // }, []);

  const authValue: AuthSessionType = {
    createUser,
    user,
    loginUser,
    logOut,
    loading,
    setLoading,
  };

  return (
    <AuthContext.Provider value={authValue}>{children}</AuthContext.Provider>
  );
};


export default AuthProvider;
