// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-analytics.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyC9Glz2uW8D-0ziqylE5m7jHA1m_jbM6n4",
    authDomain: "arrow-tech-39b4b.firebaseapp.com",
    projectId: "arrow-tech-39b4b",
    storageBucket: "arrow-tech-39b4b.firebasestorage.app",
    messagingSenderId: "762263697454",
    appId: "1:762263697454:web:59d3a38e5af5bbe86787bf",
    measurementId: "G-5SV6W1DRWN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics & Firestore with safety checks
let analytics = null;
let db = null;

try {
    analytics = getAnalytics(app);
    console.log("Firebase Analytics initialized");
} catch (e) {
    console.warn("Firebase Analytics could not be initialized:", e.message);
}

try {
    db = getFirestore(app);
    console.log("Firestore initialized successfully");
} catch (e) {
    console.error("Firestore initialization failed:", e);
}

console.log("Firebase initialization attempt complete");

export { app, analytics, db };
