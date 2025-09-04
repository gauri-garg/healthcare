// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAlZ2L2lAA7qAJPWv6E8fdeKccHZawhfew",
  authDomain: "my-firebase-app-13ad0.firebaseapp.com",
  projectId: "my-firebase-app-13ad0",
  storageBucket: "my-firebase-app-13ad0.firebasestorage.app",
  messagingSenderId: "1081307912263",
  appId: "1:1081307912263:web:21fcb3e56186949d89f962",
  measurementId: "G-JTY9PSDPJZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);