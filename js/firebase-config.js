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
const analytics = getAnalytics(app);
const db = getFirestore(app);

console.log("Firebase initialized successfully");

export { app, analytics, db };
