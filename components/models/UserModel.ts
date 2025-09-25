// src/components/models/UserModel.ts
import { db } from "@/firebase";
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
} from "firebase/firestore";
import { customFetch } from "../providers/customFetch";

export enum Roles {
  admin = "admin",
  user = "user",
  faculty = "faculty",
  mlr = "mlr",
  observer = "observer",
}

// اینترفیس جدید: فقط فیلدهای ثابت + orgFields برای داینامیک
export interface UserData {
  uid: string;
  email: string;
  role: Roles;
  name: {
    first: string;
    last: string;
  };
  cmeId: string;
  username: string;
  profile: string | null;
  title: string | null;
  phoneNumber: string | null;
  country: string | null;
  city: string | null;
  isDeleted: boolean;
  orgFields?: Record<string, any>; // فیلدهای داینامیک سازمانی (مثل { npi: "123", credentials: "MD" })
}

export class User {
  // فیلدهای ثابت
  uid = "";
  static collectionName = "users";
  role = Roles.user;
  name = {
    first: "",
    last: "",
  };
  email: string | null = null;
  cmeId: string | null = null;
  username: string | null = null;
  profile: string | null = null;
  title: string | null = null;
  phoneNumber: string | null = null;
  country: string | null = null;
  city: string | null = null;
  isDeleted: boolean = false;
  orgFields?: Record<string, any> = {}; // داینامیک

  static queryLimit = 10000;

  static setQueryLimit(limit: number) {
    User.queryLimit = limit;
  }

  private docRef: DocumentReference;
  private static Ref: any = collection(db, User.collectionName);

  constructor(userCredentials: { uid: string; email: string | null }) {
    this.uid = userCredentials.uid;
    if (userCredentials.email != undefined) {
      this.email = userCredentials.email;
    }
    this.docRef = doc(db, User.collectionName, this.uid);
  }

  async setUserData() {
    const docSnap = await getDoc(this.docRef);
    if (docSnap.exists()) {
      const user = docSnap.data() as UserData;
      this.name.first = user.name.first;
      this.name.last = user.name.last;
      this.role = user.role;
      this.email = user.email;
      this.cmeId = user.cmeId;
      this.username = user.username;
      this.profile = user.profile;
      this.title = user.title ?? "";
      this.phoneNumber = user.phoneNumber ?? "";
      this.country = user.country;
      this.city = user.city ?? "";
      this.isDeleted = user.isDeleted;
      this.orgFields = user.orgFields ?? {}; // هندل داینامیک
    }
  }

  async mergeWithDB(newData: Partial<UserData> | {} | null = null): Promise<void> {
    let merge = true;
    if (newData == null) {
      newData = {
        name: this.name,
        role: this.role,
        email: this.email,
        cmeId: this.cmeId,
        username: this.username,
        profile: this.profile,
        title: this.title ?? "",
        phoneNumber: this.phoneNumber ?? "",
        country: this.country,
        city: this.city ?? "",
        isDeleted: this.isDeleted,
        orgFields: this.orgFields ?? {}, // اضافه کردن داینامیک
      };
      merge = false;
    }
    await setDoc(this.docRef, newData, { merge });
  }

  async create() {
    const data = {
      name: this.name,
      role: this.role,
      email: this.email,
      cmeId: this.cmeId,
      username: this.username,
      profile: this.profile,
      title: this.title ?? "",
      phoneNumber: this.phoneNumber ?? "",
      country: this.country,
      city: this.city ?? "",
      isDeleted: this.isDeleted,
      orgFields: this.orgFields ?? {}, // ذخیره داینامیک
    };
    return await setDoc(this.docRef, data);
  }

  toString() {
    return `${this.name.first} ${this.name.last}, ${this.role}, ${this.email}`;
  }

  async getInstance() {
    if (!this.name.first) {
      await this.setUserData();
    }
    return this;
  }

  static async query(...args: QueryFieldFilterConstraint[]): Promise<Map<string, User>> {
    let q = query(User.Ref, ...args, limit(User.queryLimit));
    const querySnapShots = await getDocs(q);
    const users = new Map<string, User>();
    querySnapShots.forEach((doc) => {
      const data = doc.data() as UserData;
      const user = new User({ uid: doc.id, email: data.email });
      user.name = data.name;
      user.role = data.role;
      user.cmeId = data.cmeId;
      user.username = data.username;
      user.profile = data.profile;
      user.title = data.title;
      user.phoneNumber = data.phoneNumber;
      user.country = data.country;
      user.city = data.city;
      user.isDeleted = data.isDeleted;
      user.orgFields = data.orgFields ?? {}; // هندل داینامیک
      users.set(user.uid, user);
    });
    return users;
  }

  async delete(): Promise<boolean> {
    try {
      await this.mergeWithDB({ isDeleted: true });
      return true;
    } catch (error) {
      console.log(error);
      return false;
    }
  }

  async getActivities(): Promise<number> {
    const coursesData = await customFetch("/user/enrollments", { userId: this.cmeId });
    return coursesData.enrollments?.length;
  }

  getDocumentReference(): DocumentReference {
    return this.docRef;
  }
}

export default User;