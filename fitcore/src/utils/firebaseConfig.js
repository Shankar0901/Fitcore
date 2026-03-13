// =============================================
// Firebase Configuration
// =============================================

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Get Firebase credentials from .env
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID,
};

// Validate configuration
console.log("=== FIREBASE CONFIG LOADED ===");
console.log("apiKey:", firebaseConfig.apiKey ? "✅ Set" : "❌ Missing");
console.log("authDomain:", firebaseConfig.authDomain ? "✅ Set" : "❌ Missing");
console.log("projectId:", firebaseConfig.projectId ? "✅ Set" : "❌ Missing");
console.log("storageBucket:", firebaseConfig.storageBucket ? "✅ Set" : "❌ Missing");
console.log("messagingSenderId:", firebaseConfig.messagingSenderId ? "✅ Set" : "❌ Missing");
console.log("appId:", firebaseConfig.appId ? "✅ Set" : "❌ Missing");

if (!firebaseConfig.apiKey || !firebaseConfig.authDomain || !firebaseConfig.projectId) {
  console.error("❌ Firebase configuration is missing. Check your .env file.");
}

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth
export const auth = getAuth(app);

export default app;
