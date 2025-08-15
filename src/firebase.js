import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import { getMessaging } from "firebase/messaging";


const firebaseConfig = {
  apiKey: "AIzaSyCQhIMz16KKmYrn037WfdJ9Jh-aNeVYnJU",
  authDomain: "djio-b2c6c.firebaseapp.com",
  projectId: "djio-b2c6c",
  appId: "1:247166480789:web:fa74c53220b46d3dd3c69c",
  messagingSenderId: "247166480789"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const database = getFirestore(app); // Create the database instance
let analytics;
let messaging;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
  messaging = getMessaging(app);
}

// Export the necessary modules
export { app, auth, database as db, analytics, messaging };
