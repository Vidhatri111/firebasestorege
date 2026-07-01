
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAKpfktIQRxgnWiGS0PHk71E4DA5KnMSgg",
  authDomain: "clgstudent-c5b8b.firebaseapp.com",
  projectId: "clgstudent-c5b8b",
  storageBucket: "clgstudent-c5b8b.firebasestorage.app",
  messagingSenderId: "810833088767",
  appId: "1:810833088767:web:e94afa0b76802829a87cca"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);