// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCkQat0KP6iNaHVNVn5BPIsQFOkIS8m4e0",
  authDomain: "boss-mods-50787.firebaseapp.com",
  databaseURL: "https://boss-mods-50787-default-rtdb.firebaseio.com",
  projectId: "boss-mods-50787",
  storageBucket: "boss-mods-50787.firebasestorage.app",
  messagingSenderId: "459105323032",
  appId: "1:459105323032:web:42c66440ef08d769a79b6d",
  measurementId: "G-EHLMS7YR4X"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };