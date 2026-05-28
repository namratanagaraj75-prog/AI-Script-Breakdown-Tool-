// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAuSNypISvk10bmaeMeu9w8x7IkSREsjgM",
  authDomain: "ai-script-breakdown.firebaseapp.com",
  projectId: "ai-script-breakdown",
  storageBucket: "ai-script-breakdown.firebasestorage.app",
  messagingSenderId: "671299268327",
  appId: "1:671299268327:web:2d27fddf35be9e87f83c42",
  measurementId: "G-6DF51RMP3L",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

isSupported().then((supported) => {
  if (supported) {
    getAnalytics(app);
  }
});

export { auth, provider };
