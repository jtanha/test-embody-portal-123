
import {
    DocumentReference,
    collection,
    doc,
    getDoc,
    setDoc,
} from "firebase/firestore";
import { db } from "@/firebase";


interface APIKeyModelData {
    apikey: string
}


export class APIKeyModel {

    // Initializing values
    static collectionName = "apikeys";
    static docuumentName = "current";
    id = "";
    apikey = "";

    // Data Needed for the Class to interact with firestore
    private docRef: DocumentReference;
    private static Ref: any = collection(db, APIKeyModel.collectionName);

    // User Model Constructor
    constructor() {
        this.docRef = doc(db, APIKeyModel.collectionName, APIKeyModel.docuumentName);
    }


    // Setting an existing user's data from firestore
    async setUserData() {
        try {

            const docSnap = await getDoc(this.docRef);

            if (docSnap.exists()) {
                const model = docSnap.data() as APIKeyModelData;
                this.apikey = model.apikey;
                this.id = docSnap.id;
            }
        } catch (error) {
            console.log(error);
        }

    }

    // Merging an existing user's data with new data
    async mergeWithDB(newData: Partial<APIKeyModelData> | {} | null = null): Promise<void> {

        let merge = true;

        if (newData as Partial<APIKeyModelData> == null) {

            newData = {
                apikey: this.apikey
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
            apikey: this.apikey
        };

        return await setDoc(this.docRef, data);
    }

    async getInstance() {
        await this.setUserData();
        return this;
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

export default APIKeyModel;
