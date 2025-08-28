// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBeFzMEZz-wM4b70MHhqAuGF5LD7uHpbvY",
  authDomain: "sigap-mobile32.firebaseapp.com",
  projectId: "sigap-mobile32",
  storageBucket: "sigap-mobile32.firebasestorage.app",
  messagingSenderId: "350693668194",
  appId: "1:350693668194:web:b4f04d2140f1f491e9683b",
  measurementId: "G-ET1Q07VV09"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Inisialisasi database
const db = getFirestore(app);

// Export db supaya bisa diimport di file lain
export { db };