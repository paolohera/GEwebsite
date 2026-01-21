// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBPU7HVelcPHlZkfCuckD6PlYcSqKuKUT0",
  authDomain: "grocery-escort.firebaseapp.com",
  projectId: "grocery-escort", 
  storageBucket: "grocery-escort.firebasestorage.app",
  messagingSenderId: "84267615337",
  appId: "1:84267615337:web:3d1c3c4014a404c1038ef8",
  measurementId: "G-M2GQY1LZ57"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
const db = getFirestore(app);

// Initialize Analytics (optional)
const analytics = getAnalytics(app);

// Export db for use in other files
export { db };