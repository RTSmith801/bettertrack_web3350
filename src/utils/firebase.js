// src/utils/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

// Your Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBp_I631YbZkwWn4DbdqXhSgGNXtQFjHUI",
    authDomain: "bettertrack-80749.firebaseapp.com",
    databaseURL: "https://bettertrack-80749-default-rtdb.firebaseio.com",
    projectId: "bettertrack-80749",
    storageBucket: "bettertrack-80749.appspot.com",
    messagingSenderId: "1077060153261",
    appId: "1:1077060153261:web:7d718e280835cd202ebb24"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


export const auth = getAuth(app);
export const database = getDatabase(app);