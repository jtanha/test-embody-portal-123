import { db } from "@/firebase";
import {
  addDoc,
  collection,
  doc,
  DocumentReference,
  getDoc,
  getDocs,
  query,
  QueryFieldFilterConstraint,
  setDoc,
  where,
} from "firebase/firestore";

// Define an interface for the user data structure
export interface NewsData {
  id: string;
  thumbnail: string | null;
  title: string | null;
  post: string | null;
  isDeleted: boolean;
}

export class News implements NewsData {
  // Initializing values
  id = "";
  static collectionName = "news";
  title: null | string = null;
  thumbnail: null | string = null;
  post: null | string = null;
  isDeleted: boolean = false;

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

      merge = false;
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
      if (!this.title ||  !this.post ||  !this.thumbnail) {
        throw new Error("Missing required fields: title, post, or thumbnail");
      }

      const data = {
        title: this.title,
        post: this.post,
        thumbnail: this.thumbnail,
        isDeleted: false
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

  static async query(
    ...args: QueryFieldFilterConstraint[]
  ): Promise<News[]> {
    try {
      // Construct the query with additional constraints
      let q = query(News.Ref, ...args, where("isDeleted", "==", false));
  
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
        newsList.push(news);
      });
  
      return newsList;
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