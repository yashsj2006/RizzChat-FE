// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBawyBMxrahplH6GaL6Anm1e25Ki6my1h0",
  authDomain: "auth-22-3-2006.firebaseapp.com",
  projectId: "auth-22-3-2006",
  storageBucket: "auth-22-3-2006.firebasestorage.app",
  messagingSenderId: "995863702311",
  appId: "1:995863702311:web:4d2a55f093c1f938905702",
  measurementId: "G-P2GJV75MPF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export default app;