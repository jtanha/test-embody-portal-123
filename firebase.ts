import * as firebase from "firebase/app";
import "firebase/auth";
import { connectAuthEmulator, getAuth } from "firebase/auth";
import { connectFirestoreEmulator, getFirestore } from "firebase/firestore";
import { connectStorageEmulator, getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCLf_EJd0U3lu9Lw2Hb_CmWdgOrPrLPJbk",
  authDomain: "embodyxr-7d310.firebaseapp.com",
  databaseURL: "https://embodyxr-7d310-default-rtdb.firebaseio.com",
  projectId: "embodyxr-7d310",
  storageBucket: "embodyxr-7d310.appspot.com",
  messagingSenderId: "249068384926",
  appId: "1:249068384926:web:80f464f61143d28645018f",
  measurementId: "G-9S5CT6J6ZN"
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