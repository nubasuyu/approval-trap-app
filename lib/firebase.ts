import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCcuf7mkpxO33LekoLHXYNQNiwJcY3TBPQ",
  authDomain: "approval-trap-app.firebaseapp.com",
  projectId: "approval-trap-app",
  storageBucket: "approval-trap-app.firebasestorage.app",
  messagingSenderId: "764411552708",
  appId: "1:764411552708:web:ffd6697bafabb8eed77a91"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const db = getFirestore(app);