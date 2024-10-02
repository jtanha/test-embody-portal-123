import { db } from "@/firebase";
import { collection, doc, DocumentReference, getDoc, QueryFieldFilterConstraint, setDoc, query, where, limit, getDocs, addDoc } from "firebase/firestore";

// Define an interface for the user data structure
export interface NewsData {
    thumbnail: string | null,
    title: string | null,
    post: string | null,
}

export class News {

    // Initializing values
    id = "";
    static collectionName = "news";
    title : null | string = null;
    thumbnail : null | string = null;
    post : null | string = null;

    // Data Needed for the Class to interact with firestore
    private docRef: any | DocumentReference;
    private static Ref: any = collection(db, News.collectionName);

    // User Model Constructor
    constructor(id: string = "") {
        this.id = id;
        if (id != "")
            this.docRef = doc(db, News.collectionName, this.id);
    }


    // Setting an existing user's data from firestore
    async setUserData() {
        const docSnap = await getDoc(this.docRef);

        if (docSnap.exists()) {
            const news = docSnap.data() as NewsData
            this.post = news.post;
            this.thumbnail = news.thumbnail;
            this.title = news.title;
        }
    }

    // Merging an existing user's data with new data
    async mergeWithDB(newData: Partial<NewsData> | {} | null = null): Promise<void> {

        let merge = true;

        if (newData as Partial<NewsData> == null) {

            newData = {

                title: this.title,
                thumbnail: this.thumbnail,
                post: this.post,
            }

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
        const data = {
            title: this.title,
            post: this.post,
            thumbnail: this.thumbnail
        };

        this.docRef = await addDoc(News.Ref, data);
        this.id = this.docRef.id
        return this;
    }

    async getInstance() {
        if (!this.title) {
            await this.setUserData();
        }
        return this;
    }

    static async query(
        ...args: QueryFieldFilterConstraint[]
    ): Promise<Map<string, News>> {

        let q = query(
            News.Ref,
            ...args,
            where("isDeleted", "==", false),
        );

        const querySnapShots = await getDocs(q)

        const newsMap = new Map<string, News>();

        querySnapShots.forEach((doc) => {
            const data = doc.data() as NewsData;
            const news= new News(doc.id)
            news.thumbnail = data.thumbnail;
            news.title = data.thumbnail;
            news.post = data.post;
            newsMap.set(news.id, news);
        });

        return newsMap;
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
