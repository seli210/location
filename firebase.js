// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyA2ryOJsQPaDZ_5FFieirZcd1VZiZD6CH8",
    authDomain: "bbbm-9e249.firebaseapp.com",
    projectId: "bbbm-9e249",
    storageBucket: "bbbm-9e249.firebasestorage.app",
    messagingSenderId: "151849200374",
    appId: "1:151849200374:web:c28bcb52a1b4402a989ad7",
    measurementId: "G-9GQEKSFSF1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);