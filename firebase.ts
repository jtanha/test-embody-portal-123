import * as firebase from "firebase/app";
import "firebase/auth";
import { connectAuthEmulator, getAuth } from "firebase/auth";
import { connectFirestoreEmulator, getFirestore } from "firebase/firestore";
import { connectStorageEmulator, getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
};

const app = firebase.initializeApp(firebaseConfig);
let storageLet = getStorage(app, `gs://${firebaseConfig.storageBucket}`);
let authLet = getAuth(app);
let dbLet = getFirestore(app);

// if (true) {
//   console.log("running locally");

//   connectStorageEmulator(storageLet, "127.0.0.1", 9199);
//   connectAuthEmulator(authLet, "http://127.0.0.1:9099");
//   connectFirestoreEmulator(dbLet, "127.0.0.1", 8081);
// }

export const db = dbLet;
export const auth = authLet;
export const storage = storageLet;