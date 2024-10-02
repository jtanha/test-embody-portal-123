import {
  DocumentReference,
  QueryFieldFilterConstraint,
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  setDoc,
  where,
} from "firebase/firestore";
import { db } from "@/firebase";
import { UserCredential } from "firebase/auth";

export enum Roles {
  admin = "admin",
  user = "user",
}

// Define an interface for the user data structure
export interface UserData {
  uid: string;
  email: string;
  role: Roles;
  name: {
    first: string;
    last: string;
  };
  cmeId: string;
}

export class User {

  // Initializing values
  uid = "";
  static collectionName = "users";
  role = Roles.admin;
  name = {
    first: "",
    last: "",
  };
  email: string | null = null;
  cmeId: string | null = null;

  static queryLimit = 10;

  static setQueryLimit(limit: number) {
    User.queryLimit = limit;
  }

  // Data Needed for the Class to interact with firestore
  private docRef: DocumentReference;
  private static Ref: any = collection(db, User.collectionName);

  // User Model Constructor
  constructor(userCredentials: {uid: string, email: string | null}) {
    this.uid = userCredentials.uid;
    if (userCredentials.email != undefined) {
      this.email = userCredentials.email;
    }
    this.docRef = doc(db, User.collectionName, this.uid);
  }


  // Setting an existing user's data from firestore
  async setUserData() {
    const docSnap = await getDoc(this.docRef);

    if (docSnap.exists()) {
      const user = docSnap.data() as UserData;
      this.name.first = user.name.first;
      this.name.last = user.name.last;
      this.role = user.role;
      this.email = user.email;
      this.cmeId = user.cmeId;
    }
  }

  // Merging an existing user's data with new data
  async mergeWithDB(newData: Partial<UserData> | {} | null = null): Promise<void> {

    let merge = true;

    if (newData as Partial<UserData> == null) {

      newData = {

        name: {
          first: this.name.first,
          last: this.name.last
        },
        role: this.role,
        email: this.email,
        cmeId: this.cmeId
      }

      merge = false;
    }

    setDoc(this.docRef, newData, { merge: merge })
      .then((user) => {
        return user;
      })
      .catch((error) => {
        console.error("Error merging document: ", error);
      });
    return;
  }

  async create() {
    console.log("creating user");

    const data = {
      name: {
        first: this.name.first,
        last: this.name.last
      },
      role: this.role,
      email: this.email,
      cmeId: this.cmeId
    };

    return await setDoc(this.docRef, data);
  }

  toString() {
    return `${this.name.first} ${this.name.last}, ${this.role}`;
  }

  async getInstance() {
    if (!this.name.first) {
      await this.setUserData();
    }
    return this;
  }

  static async query(
    ...args: QueryFieldFilterConstraint[]
  ): Promise<Map<string, User>> {

    let q = query(
      User.Ref,
      ...args,
      where("isDeleted", "==", false),
      limit(User.queryLimit),
    );

    const querySnapShots = await getDocs(q)

    const users = new Map<string, User>();

    querySnapShots.forEach((doc) => {
      const data = doc.data() as UserData;
      const user = new User({
        uid: doc.id,
        email: data.email,
      });
      user.name = data.name;
      user.role = data.role;
      user.cmeId = data.cmeId
      users.set(user.uid, user);
    });

    return users;
  }

  async delete(): Promise<boolean> {
    try {
      await this.mergeWithDB({
        isDeleted: true,
      });
      return true;
    } catch (error) {
      console.log(error);
      return false;
    }
  }

  getDocumentReference(): DocumentReference {
    return this.docRef;
  }
}

export default User;
