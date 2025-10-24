// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD6gLT13xqjzusvbY9LFnHpalNOFW6xopU",
  authDomain: "greennest-b5e00.firebaseapp.com",
  projectId: "greennest-b5e00",
  storageBucket: "greennest-b5e00.firebasestorage.app",
  messagingSenderId: "888624047015",
  appId: "1:888624047015:web:14ab3cc105de7ad46b4c82",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
