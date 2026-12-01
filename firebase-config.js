// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDc3EoEvFV0pXYfgcf4Z89yksisk7wXe6U",
  authDomain: "aquawise-miniproject.firebaseapp.com",
  projectId: "aquawise-miniproject",
  storageBucket: "aquawise-miniproject.firebasestorage.app",
  messagingSenderId: "1015704218629",
  appId: "1:1015704218629:web:d6e1d39de4f7fa2d02006c",
  measurementId: "G-Q10DEJ1NH1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
// Paste YOUR Firebase web-app config here (Firebase console > Project settings > Your apps).
// This config is safe to publish on GitHub; your data is protected by Firestore rules (see README).
const firebaseConfig = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  storageBucket: "PASTE_PROJECT_ID.appspot.com",
  messagingSenderId: "PASTE_SENDER_ID",
  appId: "PASTE_APP_ID"
};
