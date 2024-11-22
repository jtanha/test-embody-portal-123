import { db } from "@/firebase";
import {
  addDoc,
  collection,
  doc,
  DocumentReference,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  QueryFieldFilterConstraint,
  setDoc,
  Timestamp,
  where,
} from "firebase/firestore";
import User from "./UserModel";

// Define an interface for the answer data structure
export interface AnswerData {
  userId: string;
  dateTime: Date;
  answer: string;
  likeCount: number;
  answers: AnswerData [];
}

// Define an interface for the forum data structure
export interface ForumData {
  id: string;
  title: string;
  userId: string;
  question: string;
  dateTime: Date;
  answers: AnswerData[];
}

export class Forum implements ForumData {
  // Initializing values
  id = "";
  static collectionName = "forums";
  title = "";
  userId = "";
  question = "";
  dateTime: Date;
  answers: AnswerData[] = [];

  // Data Needed for the Class to interact with firestore
  private docRef: any | DocumentReference;
  private static Ref: any = collection(db, Forum.collectionName);

  // Forum Model Constructor
  constructor(id: string = "") {
    this.id = id;
    if (id != "") this.docRef = doc(db, Forum.collectionName, this.id);
  }

  // Setting an existing forum's data from firestore
  async setForumData() {
    const docSnap = await getDoc(this.docRef);

    if (docSnap.exists()) {
      const forum = docSnap.data() as ForumData;
      this.title = forum.title;
      this.userId = forum.userId;
      this.question = forum.question;
      this.dateTime = forum.dateTime instanceof Timestamp ? forum.dateTime.toDate() : null;
      this.answers = forum.answers.map((answer) => ({
        ...answer,
        dateTime: answer.dateTime instanceof Timestamp ? answer.dateTime.toDate() : answer.dateTime,
      }));
    }
  }

  // Merging an existing forum's data with new data
  async mergeWithDB(newData: Partial<ForumData> | {} | null = null): Promise<void> {
    let merge = true;

    if ((newData as Partial<ForumData>) == null) {
      newData = {
        title: this.title,
        userId: this.userId,
        question: this.question,
        dateTime: this.dateTime,
        answers: this.answers,
      };
    }

    setDoc(this.docRef, newData, { merge: merge })
      .then((forum) => {
        return forum;
      })
      .catch((error) => {
        console.error("Error merging document: ", error);
      });
    return;
  }

  async create() {
    try {
      if (!this.title || !this.question || !this.userId) {
        throw new Error("Missing required fields: title, question, or userId");
      }

      const data = {
        title: this.title,
        userId: this.userId,
        question: this.question,
        dateTime: new Date(), // Set the creation time to current date and time
        answers: [], // Initialize with an empty list of answers
      };

      this.docRef = await addDoc(Forum.Ref, data);
      this.id = this.docRef.id;
      return await setDoc(this.docRef, data);
    } catch (error) {
      console.error("Error creating forum:", error);
      return error.message;
    }
  }

  async getInstance() {
    if (!this.title) {
      await this.setForumData();
    }
    return this;
  }

  static async query(...args: QueryFieldFilterConstraint[]): Promise<Forum[]> {
    try {
      // Construct the query with additional constraints
      let q = query(Forum.Ref, ...args, orderBy("dateTime", "desc"));
      // q = query(q, orderBy("dateTime", "desc"));

      // Execute the query
      const querySnapShots = await getDocs(q);

      // Create an array to store the forum items
      const forumList: Forum[] = [];

      // Process each document snapshot
      querySnapShots.forEach((doc) => {
        const data = doc.data() as ForumData;
        const forum = new Forum(doc.id); // Set the ID from the document
        forum.title = data.title;
        forum.userId = data.userId;
        forum.question = data.question;
        forum.dateTime = data.dateTime instanceof Timestamp ? data.dateTime.toDate() : null;
        forum.answers = data.answers.map((answer) => ({
          ...answer,
          dateTime: answer.dateTime instanceof Timestamp ? answer.dateTime.toDate() : answer.dateTime,
        }));
        forumList.push(forum);
      });

      return forumList;
    } catch (error) {
      console.error("Error querying forums:", error);
      return [];
    }
  }

  static async queryWhere(...args: QueryFieldFilterConstraint[]): Promise<Forum[]> {
    try {
      // Construct the query with additional constraints
      let q = query(Forum.Ref, ...args);
      // q = query(q, orderBy("dateTime", "desc"));

      // Execute the query
      const querySnapShots = await getDocs(q);

      // Create an array to store the forum items
      const forumList: Forum[] = [];

      // Process each document snapshot
      querySnapShots.forEach((doc) => {
        const data = doc.data() as ForumData;
        const forum = new Forum(doc.id); // Set the ID from the document
        forum.title = data.title;
        forum.userId = data.userId;
        forum.question = data.question;
        forum.dateTime = data.dateTime instanceof Timestamp ? data.dateTime.toDate() : null;
        forum.answers = data.answers.map((answer) => ({
          ...answer,
          dateTime: answer.dateTime instanceof Timestamp ? answer.dateTime.toDate() : answer.dateTime,
        }));
        forumList.push(forum);
      });

      return forumList;
    } catch (error) {
      console.error("Error querying forums:", error);
      return [];
    }
  }

  async addAnswer(answer: Omit<AnswerData, "dateTime">) {
    try {
      const newAnswer: AnswerData = {
        ...answer,
        dateTime: new Date(),
        likeCount: 0,
      };
      this.answers.push(newAnswer);
      await this.mergeWithDB();
    } catch (error) {
      console.error("Error adding answer:", error);
    }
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

export default Forum;
