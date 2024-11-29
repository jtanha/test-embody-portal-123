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

// Define an interface for the user data structure
export interface NewsData {
  id: string;
  thumbnail: string | null;
  title: string | null;
  post: string | null;
  isDeleted: boolean;
  dateTime: Date; // Added dateTime field
  author: string | null; // Added author field
}

export class News implements NewsData {
  // Initializing values
  id = "";
  static collectionName = "news";
  title: null | string = null;
  thumbnail: null | string = null;
  post: null | string = null;
  isDeleted: boolean = false;
  dateTime: Date; // Added dateTime field
  author: string | null; // Added author field

  // Data Needed for the Class to interact with firestore
  private docRef: any | DocumentReference;
  private static Ref: any = collection(db, News.collectionName);

  // User Model Constructor
  constructor(id: string = "") {
    this.id = id;
    if (id != "") this.docRef = doc(db, News.collectionName, this.id);
  }

  // Setting an existing user's data from firestore
  async setUserData() {
    const docSnap = await getDoc(this.docRef);

    if (docSnap.exists()) {
      const news = docSnap.data() as NewsData;
      this.post = news.post;
      this.thumbnail = news.thumbnail;
      this.title = news.title;
      this.dateTime = news.dateTime instanceof Timestamp ? news.dateTime.toDate() : null; // Update to set dateTime
      this.author = news.author; // Set author field
    }
  }

  // Merging an existing user's data with new data
  async mergeWithDB(
    newData: Partial<NewsData> | {} | null = null
  ): Promise<void> {
    let merge = true;

    if ((newData as Partial<NewsData>) == null) {
      newData = {
        title: this.title,
        thumbnail: this.thumbnail,
        post: this.post,
      };
    }

    setDoc(this.docRef, newData, { merge: merge })
      .then((news) => {
        return news;
      })
      .catch((error) => {
        console.error("Error merging document: ", error);
      });
    return;
  }

  async create() {
    try {
      if (!this.title || !this.post || !this.thumbnail) {
        throw new Error("Missing required fields: title, post, or thumbnail");
      }

      const data = {
        title: this.title,
        post: this.post,
        thumbnail: this.thumbnail,
        isDeleted: false,
        dateTime: new Date(), // Set the creation time to current date and time
        author: this.author, // Set author field
      };

      this.docRef = await addDoc(News.Ref, data);
      this.id = this.docRef.id;
      return await setDoc(this.docRef, data);
    } catch (error) {
      console.error("Error creating news:", error);
      return error.message;
    }
  }

  async getInstance() {
    if (!this.title) {
      await this.setUserData();
    }
    return this;
  }

  static async query(...args: QueryFieldFilterConstraint[]): Promise<News[]> {
    try {
      // Construct the query with additional constraints
      let q = query(News.Ref, ...args, where("isDeleted", "==", false));
      // q = query(q, orderBy("dateTime", "desc"));

      // Execute the query
      const querySnapShots = await getDocs(q);

      // Create an array to store the news items
      const newsList: News[] = [];

      // Process each document snapshot
      querySnapShots.forEach((doc) => {
        const data = doc.data() as NewsData;
        const news = new News(doc.id); // Set the ID from the document
        news.thumbnail = data.thumbnail;
        news.title = data.title;
        news.post = data.post;
        news.isDeleted = data.isDeleted;
        news.dateTime = data.dateTime instanceof Timestamp ? data.dateTime.toDate() : null;
        news.author = data.author, // Set author field
        newsList.push(news);
      });

      return newsList;
    } catch (error) {
      console.error("Error querying news:", error);
      return [];
    }
  }

  static async queryLatest(...args: QueryFieldFilterConstraint[]): Promise<News | any> {
    try {
      
      // Construct the query with additional constraints
      let q = query(News.Ref, orderBy("dateTime", "desc"));
      
      // Execute the query
      let querySnapShots = await getDocs(q);
      
      // Create an array to store the news items
      const newsList: News[] = [];

      // Process each document snapshot
      querySnapShots.forEach((doc) => {
        const data = doc.data() as NewsData;
        const news = new News(doc.id); // Set the ID from the document
        news.thumbnail = data.thumbnail;
        news.title = data.title;
        news.post = data.post;
        news.isDeleted = data.isDeleted;
        news.dateTime = data.dateTime instanceof Timestamp ? data.dateTime.toDate() : null;
        news.author = data.author, // Set author field
        newsList.push(news);
      });

      let finallist = newsList.filter(doc => doc.isDeleted === false);
      console.log(finallist);
      

      return finallist;
    } catch (error) {
      console.error("Error querying news:", error);
      return [];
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

export default News;
