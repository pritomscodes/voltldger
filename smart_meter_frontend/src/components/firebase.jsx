// src/components/firebase.jsx

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// ✅ Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAyPGxUhS5ytSsZwzsh-4ksBMevn3t-R5s",
  authDomain: "chainlog-e1157.firebaseapp.com",
  projectId: "chainlog-e1157",
  storageBucket: "chainlog-e1157.appspot.com",
  messagingSenderId: "39459357167",
  appId: "1:39459357167:web:32fd1e893b9436333c761a"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Initialize Authentication and Firestore
export const auth = getAuth(app); // Pass 'app' explicitly
export const db = getFirestore(app); // Firestore is correctly initialized

// ✅ Log instances for debugging
console.log("Firebase Auth Initialized:", auth);
console.log("Firebase Firestore Initialized:", db);

export default app;
