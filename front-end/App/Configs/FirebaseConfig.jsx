// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyChyuOpBCp8srBW0MtIeLKWIeOf0ekGvkg",
  authDomain: "uzbook.firebaseapp.com",
  projectId: "uzbook",
  storageBucket: "uzbook.appspot.com",
  messagingSenderId: "229285246631",
  appId: "1:229285246631:web:b1b5b321cfe85326e10d82",
  measurementId: "G-F70K0RC7GN"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)
