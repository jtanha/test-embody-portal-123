import * as firebase from "firebase/app";
import "firebase/auth";
import { connectAuthEmulator, getAuth } from "firebase/auth";
import { connectFirestoreEmulator, getFirestore } from "firebase/firestore";
import { connectStorageEmulator, getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBcMvxPVDypiJicfcrokYuwPsuiZlRkkGo",
  authDomain: "embodyxruniversity.firebaseapp.com",
  projectId: "embodyxruniversity",
  storageBucket: "embodyxruniversity.appspot.com",
  messagingSenderId: "214153620784",
  appId: "1:214153620784:web:6d2c4cc8eb8c0b44faacf5",
  measurementId: "G-LRXF2XYG4P"
};

const app = firebase.initializeApp(firebaseConfig);
let storageLet = getStorage(app, `gs://${firebaseConfig.storageBucket}`);
let authLet = getAuth(app);
let dbLet = getFirestore(app);

console.log(process.env);

if (true) {
  console.log("running locally");

  connectStorageEmulator(storageLet, "127.0.0.1", 9199);
  connectAuthEmulator(authLet, "http://127.0.0.1:9099");
  connectFirestoreEmulator(dbLet, "127.0.0.1", 8081);
}

export const db = dbLet;
export const auth = authLet;
export const storage = storageLet;