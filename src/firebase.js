// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";


// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCrAdbQJzKMwEmLFYttb2OecWii7TEEgGU",
  authDomain: "buddy-battle-dev.firebaseapp.com",
  databaseURL: "https://buddy-battle-dev-default-rtdb.firebaseio.com",
  projectId: "buddy-battle-dev",
  storageBucket: "buddy-battle-dev.firebasestorage.app",
  messagingSenderId: "236165363790",
  appId: "1:236165363790:web:72531de9c65641af91eb1f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const database = getDatabase(app);

