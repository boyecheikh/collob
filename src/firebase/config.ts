// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// import { getAuth } from "firebase/auth";
// import { getFirestore } from "firebase/firestore";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyB1iIg_jtCA_ZkRIVsmVcKDmrU5rEE09v8",
//   authDomain: "mon-projet-fdae2.firebaseapp.com",
//   projectId: "mon-projet-fdae2",
//   storageBucket: "mon-projet-fdae2.firebasestorage.app",
//   messagingSenderId: "617042361171",
//   appId: "1:617042361171:web:dfdc58e6cc907a2e9dbfa6",
//   measurementId: "G-66LB10BX9G"
// };

// // Initialize Firebase
// // const app = initializeApp(firebaseConfig);


// const app = initializeApp(firebaseConfig);
// export const auth = getAuth(app);
// export const db = getFirestore(app); 
// export const analytics = getAnalytics(app);


// Configuration Firebase
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Vos informations de configuration de projet Firebase
export const firebaseConfig = {
  apiKey: "AIzaSyB1iIg_jtCA_ZkRIVsmVcKDmrU5rEE09v8",
  authDomain: "mon-projet-fdae2.firebaseapp.com",
  projectId: "mon-projet-fdae2",
  storageBucket: "mon-projet-fdae2.firebasestorage.app",
  messagingSenderId: "617042361171",
  appId: "1:617042361171:web:dfdc58e6cc907a2e9dbfa6",
  measurementId: "G-66LB10BX9G"
};

// Initialisation de Firebase
const app = initializeApp(firebaseConfig);

// Export des services clés
export const auth = getAuth(app);      // Service d'authentification
export const db = getFirestore(app);   // Service de base de données Firestore
export const analytics = getAnalytics(app); // Service Analytics (optionnel pour votre cas)

// Note : C'est le service 'db' (Firestore) que nous utiliserons dans workspaceService.ts