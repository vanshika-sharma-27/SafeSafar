// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDHKgk83Ie8A7Z48Qe5YuUV90QKQ5w94_g",
  authDomain: "way-2d4d8.firebaseapp.com",
  projectId: "way-2d4d8",
  storageBucket: "way-2d4d8.firebasestorage.app",
  messagingSenderId: "796527610029",
  appId: "1:796527610029:web:0dd778648c68a401575e24",
  measurementId: "G-LWYJWBNB22"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();