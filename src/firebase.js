
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyACwOTxonI5Om2DNp7OjYV-pa3tvXo_Qxo",
    authDomain: "fir-b7daf.firebaseapp.com",
    projectId: "fir-b7daf",
    storageBucket: "fir-b7daf.firebasestorage.app",
    messagingSenderId: "668643161712",
    appId: "1:668643161712:web:1216be027e129cf51466b5",
    measurementId: "G-1C6GBEP6Q4"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);
