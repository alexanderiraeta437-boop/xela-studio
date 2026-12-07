"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  User,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  sendPasswordResetEmail,
  signInWithPopup,
  signOut as firebaseSignOut,
} from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp, onSnapshot } from "firebase/firestore";
import { auth, db, googleProvider } from "@/lib/firebase";

export interface XelaUserDoc {
  uid?: string;
  displayName?: string | null;
  email?: string | null;
  photoURL?: string | null;
  role?: string;
  notifyXelarm?: boolean;
  arcoDeletionRequested?: boolean;
  arcoDeletionRequestedAt?: unknown;
  // Optional Duelo Extremo game fields that must NEVER be overwritten on login
  wins?: number;
  losses?: number;
  coins?: number;
  rating?: number;
  streak?: number;
  createdAt?: unknown;
  lastLogin?: unknown;
}

export type AuthModalTab = "login" | "register" | "reset";

interface XelaAuthContextValue {
  user: User | null;
  userDoc: XelaUserDoc | null;
  loading: boolean;
  modalOpen: boolean;
  modalTab: AuthModalTab;
  pendingXelarmNotify: boolean;
  openAuthModal: (tab?: AuthModalTab, options?: { notifyXelarmAfterAuth?: boolean }) => void;
  closeAuthModal: () => void;
  setModalTab: (tab: AuthModalTab) => void;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  registerWithEmail: (fullName: string, email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  logout: () => Promise<void>;
  enableXelarmNotification: () => Promise<boolean>;
  requestArcoDeletion: () => Promise<void>;
  mapFirebaseError: (err: unknown) => string;
}

const XelaAuthContext = createContext<XelaAuthContextValue | null>(null);

export function mapFirebaseAuthError(err: unknown): string {
  const code = typeof err === "object" && err !== null && "code" in err
    ? String((err as { code: unknown }).code)
    : "";

  switch (code) {
    case "auth/email-already-in-use":
      return "Este correo electrónico ya está registrado en Xela ID. Intenta iniciar sesión.";
    case "auth/invalid-email":
      return "El formato del correo electrónico no es válido.";
    case "auth/weak-password":
      return "La contraseña es muy débil. Usa al menos 6 caracteres.";
    case "auth/user-not-found":
    case "auth/wrong-password":
    case "auth/invalid-credential":
      return "Correo electrónico o contraseña incorrectos.";
    case "auth/too-many-requests":
      return "Demasiados intentos fallidos. Espera unos minutos antes de volver a intentarlo.";
    case "auth/popup-closed-by-user":
      return "Cerraste la ventana de Google antes de completar el inicio de sesión.";
    case "auth/popup-blocked":
      return "El navegador bloqueó la ventana emergente de Google. Permite las ventanas emergentes e inténtalo de nuevo.";
    case "auth/unauthorized-domain":
      return "Este dominio aún no está autorizado en Firebase Console (Authentication > Settings > Authorized domains).";
    case "auth/network-request-failed":
      return "Error de red al conectar con Xela ID. Verifica tu conexión a internet.";
    default:
      if (err instanceof Error && err.message) {
        return err.message;
      }
      return "Ocurrió un error inesperado al autenticar. Intenta nuevamente.";
  }
}

async function syncUserDocument(firebaseUser: User, extraFields?: Partial<XelaUserDoc>) {
  const userRef = doc(db, "users", firebaseUser.uid);
  const snap = await getDoc(userRef);

  if (!snap.exists()) {
    await setDoc(userRef, {
      uid: firebaseUser.uid,
      displayName: firebaseUser.displayName || "Usuario Xela",
      email: firebaseUser.email || "",
      photoURL: firebaseUser.photoURL || null,
      createdAt: serverTimestamp(),
      lastLogin: serverTimestamp(),
      role: "user",
      ...extraFields,
    });
  } else {
    // Preserve existing game stats, coins, and progress (e.g. Duelo Extremo)
    await setDoc(
      userRef,
      {
        lastLogin: serverTimestamp(),
        ...extraFields,
      },
      { merge: true }
    );
  }
}

export function XelaAuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [userDoc, setUserDoc] = useState<XelaUserDoc | null>(null);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<AuthModalTab>("login");
  const [pendingXelarmNotify, setPendingXelarmNotify] = useState(false);

  useEffect(() => {
    let unsubDoc: (() => void) | null = null;

    const unsubAuth = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);

      if (unsubDoc) {
        unsubDoc();
        unsubDoc = null;
      }

      if (firebaseUser) {
        const userRef = doc(db, "users", firebaseUser.uid);
        unsubDoc = onSnapshot(
          userRef,
          (snap) => {
            setUserDoc(snap.exists() ? (snap.data() as XelaUserDoc) : null);
          },
          () => {
            // Silently handle snapshot read error if offline
          }
        );
      } else {
        setUserDoc(null);
      }
    });

    return () => {
      unsubAuth();
      if (unsubDoc) unsubDoc();
    };
  }, []);

  const openAuthModal = useCallback(
    (tab: AuthModalTab = "login", options?: { notifyXelarmAfterAuth?: boolean }) => {
      setModalTab(tab);
      if (options?.notifyXelarmAfterAuth) {
        setPendingXelarmNotify(true);
      }
      setModalOpen(true);
    },
    []
  );

  const closeAuthModal = useCallback(() => {
    setModalOpen(false);
    setPendingXelarmNotify(false);
  }, []);

  const loginWithEmail = useCallback(
    async (email: string, password: string) => {
      const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
      await syncUserDocument(
        cred.user,
        pendingXelarmNotify ? { notifyXelarm: true } : undefined
      );
      setPendingXelarmNotify(false);
    },
    [pendingXelarmNotify]
  );

  const registerWithEmail = useCallback(
    async (fullName: string, email: string, password: string) => {
      const trimmedName = fullName.trim();
      const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
      if (trimmedName) {
        await updateProfile(cred.user, { displayName: trimmedName });
      }
      await syncUserDocument(cred.user, {
        displayName: trimmedName || cred.user.email || "Usuario Xela",
        ...(pendingXelarmNotify ? { notifyXelarm: true } : {}),
      });
      setUser({ ...cred.user, displayName: trimmedName } as User);
      setPendingXelarmNotify(false);
    },
    [pendingXelarmNotify]
  );

  const loginWithGoogle = useCallback(async () => {
    const cred = await signInWithPopup(auth, googleProvider);
    await syncUserDocument(
      cred.user,
      pendingXelarmNotify ? { notifyXelarm: true } : undefined
    );
    setPendingXelarmNotify(false);
  }, [pendingXelarmNotify]);

  const resetPassword = useCallback(async (email: string) => {
    await sendPasswordResetEmail(auth, email.trim());
  }, []);

  const logout = useCallback(async () => {
    await firebaseSignOut(auth);
    setUserDoc(null);
  }, []);

  const enableXelarmNotification = useCallback(async () => {
    const current = auth.currentUser;
    if (!current) {
      openAuthModal("login", { notifyXelarmAfterAuth: true });
      return false;
    }

    const userRef = doc(db, "users", current.uid);
    await setDoc(userRef, { notifyXelarm: true, lastLogin: serverTimestamp() }, { merge: true });
    return true;
  }, [openAuthModal]);

  const requestArcoDeletion = useCallback(async () => {
    const current = auth.currentUser;
    if (!current) return;
    const userRef = doc(db, "users", current.uid);
    await setDoc(
      userRef,
      {
        arcoDeletionRequested: true,
        arcoDeletionRequestedAt: serverTimestamp(),
      },
      { merge: true }
    );
  }, []);

  return (
    <XelaAuthContext.Provider
      value={{
        user,
        userDoc,
        loading,
        modalOpen,
        modalTab,
        pendingXelarmNotify,
        openAuthModal,
        closeAuthModal,
        setModalTab,
        loginWithEmail,
        registerWithEmail,
        loginWithGoogle,
        resetPassword,
        logout,
        enableXelarmNotification,
        requestArcoDeletion,
        mapFirebaseError: mapFirebaseAuthError,
      }}
    >
      {children}
    </XelaAuthContext.Provider>
  );
}

export function useXelaAuth() {
  const ctx = useContext(XelaAuthContext);
  if (!ctx) {
    throw new Error("useXelaAuth debe usarse dentro de XelaAuthProvider");
  }
  return ctx;
}
