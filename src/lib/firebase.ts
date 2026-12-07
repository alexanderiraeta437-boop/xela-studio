import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC-NeHPhbDbmcAY0AptKFJFJgYmwILX12k",
  authDomain: "xelaai.firebaseapp.com",
  databaseURL: "https://xelaai-default-rtdb.firebaseio.com",
  projectId: "xelaai",
  storageBucket: "xelaai.firebasestorage.app",
  messagingSenderId: "915956938223",
  appId: "1:915956938223:web:30771d97013d3f5cfc721a",
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
