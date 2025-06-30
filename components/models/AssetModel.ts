import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  DocumentReference,
  getDoc,
  getDocs,
  limit,
  query,
  QueryFieldFilterConstraint,
  setDoc,
  Timestamp,
} from "firebase/firestore";
import { deleteObject, ref } from "firebase/storage";
import { db, storage } from "@/firebase";

export enum AssetTypes {
  Photo = "photo",
  Video = "video",
  ThreeDimentionalModel = "3dmodel",
  GIF = "gif",
  Audio = "audio",
  PDF = "pdf",
}

export interface AssetData {
  aid: string;
  type: AssetTypes;
  title: string;
  description: string;
  owner: DocumentReference;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  path: string;
  fileFormat: string;
  cmeAssetId: string;
  thumbnail: string;
}

export class Asset implements AssetData {
  static collectionName = "assets";

  aid: string;
  type: AssetTypes;
  title: string;
  description: string;
  owner: DocumentReference;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  path: string;
  fileFormat: string;
  cmeAssetId: string;
  thumbnail: string;

  // Data Needed for the Class to interact with firestore
  private docRef: any;
  private static Ref: any = collection(db, Asset.collectionName);

  constructor(aid: string = "") {
    this.aid = aid;

    if (this.aid != "") {
      this.docRef = doc(db, Asset.collectionName, this.aid);
    }
    return this;
  }

  async setData() {
    const docSnap = await getDoc(this.docRef);

    if (docSnap.exists()) {
      const data = docSnap.data() as AssetData;

      this.aid = docSnap.id;
      this.type = data.type;
      this.title = data.title;
      this.description = data.description;
      this.owner = data.owner;
      this.createdAt = data.createdAt;
      this.updatedAt = data.updatedAt;
      this.path = data.path;
      this.fileFormat = data.fileFormat;
      this.cmeAssetId = data.cmeAssetId;
      this.thumbnail = data.thumbnail;
    }
  }

  async mergeWithDB(
    newData: Partial<AssetData> | {} | null = null
  ): Promise<void> {
    let merge = true;

    if (newData == null) {
      newData = {
        aid: this.aid,
        type: this.type,
        title: this.title,
        description: this.description,
        owner: this.owner,
        createdAt: this.createdAt,
        updatedAt: Timestamp.now(),
        path: this.path,
        fileFormat: this.fileFormat,
        cmeAssetId: this.cmeAssetId,
        thumbnail: this.thumbnail,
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
      type: this.type,
      title: this.title,
      description: this.description,
      owner: this.owner,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
      path: this.path,
      fileFormat: this.fileFormat,
      cmeAssetId: this.cmeAssetId,
      thumbnail: this.thumbnail,
    };

    this.docRef = await addDoc(Asset.Ref, data);
    this.aid = this.docRef.id;

    return this;
  }

  async getInstance() {
    await this.setData();
    return this;
  }

  static async query(
    ...args: QueryFieldFilterConstraint[]
  ): Promise<Map<string, Asset>> {
    let q;
    q = query(Asset.Ref, ...args, limit(10000));

    const querySnapShots = await getDocs(q);

    const assets = new Map<string, Asset>();

    querySnapShots.forEach((doc) => {
      // Reformat the data as the specific type
      const data = doc.data() as AssetData;

      const asset = new Asset(doc.id);

      // Set the retreved data
      asset.type = data.type;
      asset.title = data.title;
      asset.description = data.description;
      asset.owner = data.owner;
      asset.createdAt = data.createdAt;
      asset.updatedAt = Timestamp.now();
      asset.path = data.path;
      asset.fileFormat = data.fileFormat;
      asset.cmeAssetId = data.cmeAssetId;
      asset.thumbnail = data.thumbnail;

      // Add the event to the map
      assets.set(asset.aid, asset);
    });

    return assets;
  }

  delete = async () => {
    console.log(this.cmeAssetId);

    if (this.path != "") {
      await deleteObject(ref(storage, this.path));
    }

    return await deleteDoc(this.docRef);
  };
}
