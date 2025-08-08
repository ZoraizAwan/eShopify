// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCOx0F-8Xt40D5jmQyp9RInEj9lDaErxGg",
  authDomain: "eshopify-36f35.firebaseapp.com",
  projectId: "eshopify-36f35",
  storageBucket: "eshopify-36f35.firebasestorage.app",
  messagingSenderId: "350444493037",
  appId: "1:350444493037:web:afa7ccec0d7abae8cc14e4",
  measurementId: "G-94V7TN1XXS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);