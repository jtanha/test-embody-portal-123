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
  username: string;
  profile: string | null;
  title: string | null;
  phoneNumber: string | null;
  country: string | null;
  city: string | null;
  state: string | null;
  npi: string | null;
  graduationyear: string | null | undefined;
  credentials: string | null | undefined;
  practicesetting: string | null | undefined;
  medicalspecialties: string | null | undefined;
  career: string | null | undefined;
  experience: string | null | undefined;
  organization: string | null | undefined;
  ypractice: string | null | undefined;
  isDeleted: boolean;
}

export class User {
  // Initializing values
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
  state: string | null = null;
  npi: string | null = null;
  graduationyear: string | null | undefined = null;
  credentials: string | null | undefined = null;
  practicesetting: string | null | undefined = null;
  medicalspecialties: string | null | undefined = null;
  career: string | null | undefined = null;
  experience: string | null | undefined = null;
  organization: string | null | undefined = null;
  ypractice: string | null | undefined = null;
  isDeleted: boolean = false;

  static queryLimit = 10000;

  static setQueryLimit(limit: number) {
    User.queryLimit = limit;
  }

  // Data Needed for the Class to interact with firestore
  private docRef: DocumentReference;
  private static Ref: any = collection(db, User.collectionName);

  // User Model Constructor
  constructor(userCredentials: { uid: string; email: string | null }) {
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
      this.username = user.username;
      this.profile = user.profile;
      this.career = user.career;
      this.country = user.country;
      this.state = user.state;
      this.credentials = user.credentials;
      this.practicesetting = user.practicesetting;
      this.medicalspecialties = user.medicalspecialties;
      this.experience = user.experience;
      this.organization = user.organization;
      this.ypractice = user.ypractice;
      this.isDeleted = user.isDeleted;
      this.graduationyear = user.graduationyear ?? "";
      this.phoneNumber = user.phoneNumber ?? "";
      this.title = user.title ?? "";
      this.city = user.city ?? "";
      this.npi = user.npi ?? "";
    }
  }

  // Merging an existing user's data with new data
  async mergeWithDB(
    newData: Partial<UserData> | {} | null = null
  ): Promise<void> {
    let merge = true;

    if ((newData as Partial<UserData>) == null) {
      newData = {
        name: {
          first: this.name.first,
          last: this.name.last,
        },
        role: this.role,
        email: this.email,
        cmeId: this.cmeId,
        username: this.username,
        profile: this.profile,
        title: this.title  ?? "",
        career: this.career,
        country: this.country,
        city: this.city ?? "",
        state: this.state,
        npi: this.npi ?? "",
        phoneNumber: this.phoneNumber ?? null,
        graduationyear: this.graduationyear ?? null,
        credentials: this.credentials ?? null,
        practicesetting: this.practicesetting ?? null,
        medicalspecialties: this.medicalspecialties ?? null,
        experience: this.experience ?? null,
        organization: this.organization ?? null,
        ypractice: this.ypractice ?? null,
        isDeleted: this.isDeleted ?? false,
      };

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
    const data = {
      name: {
        first: this.name.first,
        last: this.name.last,
      },
      role: this.role,
      email: this.email,
      cmeId: this.cmeId,
      username: this.username,
      profile: this.profile,
      title: this.title ?? "",
      phoneNumber: this.phoneNumber ?? "",
      career: this.career,
      country: this.country,
      city: this.city ?? "",
      state: this.state,
      npi: this.npi ?? "",
      graduationyear: this.graduationyear,
      credentials: this.credentials,
      practicesetting: this.practicesetting,
      medicalspecialties: this.medicalspecialties,
      experience: this.experience,
      organization: this.organization,
      ypractice: this.ypractice,
      isDeleted: this.isDeleted,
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

  static async query(
    ...args: QueryFieldFilterConstraint[]
  ): Promise<Map<string, User>> {
    let q = query(User.Ref, ...args, limit(User.queryLimit));

    const querySnapShots = await getDocs(q);

    const users = new Map<string, User>();

    querySnapShots.forEach((doc) => {
      const data = doc.data() as UserData;
      const user = new User({
        uid: doc.id,
        email: data.email,
      });
      user.name = data.name;
      user.role = data.role;
      user.cmeId = data.cmeId;
      user.username = data.username;
      user.profile = data.profile;
      user.title = data.title;
      user.phoneNumber = data.phoneNumber;
      user.career = data.career;
      user.country = data.country;
      user.city = data.city;
      user.state = data.state;
      user.npi = data.npi;
      user.graduationyear = data.graduationyear;
      user.credentials = data.credentials;
      user.practicesetting = data.practicesetting;
      user.medicalspecialties = data.medicalspecialties;
      user.experience = data.experience;
      user.organization = data.organization;
      user.ypractice = data.ypractice;
      user.isDeleted = data.isDeleted;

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

  async getActivities(): Promise<number> {
    const coursesData = await customFetch("/user/enrollments", { userId: this.cmeId });
    return coursesData.enrollments?.length;
  }

  getDocumentReference(): DocumentReference {
    return this.docRef;
  }
}

export default User;
