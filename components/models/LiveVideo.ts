import { db } from "@/firebase";
import {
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
} from "firebase/firestore";
import { getStorage, ref, StorageReference } from "firebase/storage";

export interface LiveVideoData {
  title: string;
  description: string;
  hostId: string;
  startTime: Timestamp;
  endTime: Timestamp;
  thumbnailUrl: StorageReference;
  status: "active" | "idle" | "deleted";
  recordedVideoUrl: string;
  assetId: string;
  streamId: string;
}

export class LiveVideo {
  static collectionName = "liveVideos";
  static queryLimit = 10000;

  // Properties
  streamId = "";
  title = "";
  description = "";
  hostId = "";
  startTime: Timestamp | null = null;
  endTime: Timestamp | null = null;
  thumbnailUrl: StorageReference | null = null;
  status: "active" | "idle" | "deleted";
  recordedVideoUrl: string | null = null;
  assetId: string;

  private docRef: DocumentReference;
  private static Ref: any = collection(db, LiveVideo.collectionName);

  constructor(streamId: string) {
    this.streamId = streamId;
    this.docRef = doc(db, LiveVideo.collectionName, this.streamId);
  }

  static setQueryLimit(limit: number) {
    LiveVideo.queryLimit = limit;
  }

  async setLiveVideoData() {
    const docSnap = await getDoc(this.docRef);
    if (docSnap.exists()) {
      const data = docSnap.data() as LiveVideoData;

      this.title = data.title;
      this.description = data.description;
      this.hostId = data.hostId;
      this.startTime = data.startTime;
      this.endTime = data.endTime;
      // Convert thumbnail URL string to StorageReference
      const storage = getStorage();
      this.thumbnailUrl = data.thumbnailUrl
        ? ref(storage, data.thumbnailUrl as unknown as string)
        : null;
      this.status = data.status;
      this.recordedVideoUrl = data.recordedVideoUrl;
      this.assetId = data.assetId;
    }
  }

  async mergeWithDB(
    newData: Partial<LiveVideo> | {} | null = null
  ): Promise<void> {
    const data = newData || {
      title: this.title,
      description: this.description,
      hostId: this.hostId,
      startTime: this.startTime,
      endTime: this.endTime,
      thumbnailUrl: this.thumbnailUrl,
      status: this.status,
      recordedVideoUrl: this.recordedVideoUrl,
      assetId: this.assetId
    };

    setDoc(this.docRef, data, { merge: true })
      .then(() => console.log("Document successfully updated!"))
      .catch((error) => console.error("Error updating document: ", error));
  }

  async create() {
    const data = {
      title: this.title,
      description: this.description,
      hostId: this.hostId,
      startTime: this.startTime
        ? this.startTime
        : Timestamp.fromDate(new Date()),
      endTime: this.endTime ? this.endTime : Timestamp.fromDate(new Date()),
      thumbnailUrl: this.thumbnailUrl ? this.thumbnailUrl.fullPath : null,
      status: this.status,
      recordedVideoUrl: this.recordedVideoUrl,
      assetId: this.assetId
    };
    return await setDoc(this.docRef, data);
  }

  static async query(...args: QueryFieldFilterConstraint[]) {
    const q = query(LiveVideo.Ref, ...args, orderBy("startTime", "desc") );
    const querySnapShots = await getDocs(q);
    const streams = new Map<string, LiveVideo>();

    querySnapShots.forEach((doc) => {
      // Type assertion here
      const data = doc.data() as LiveVideoData;

      const stream = new LiveVideo(doc.id);
      stream.title = data.title;
      stream.description = data.description;
      stream.hostId = data.hostId;
      stream.startTime = data.startTime;
      stream.endTime = data.endTime;
      stream.thumbnailUrl = data.thumbnailUrl;
      stream.status = data.status;
      stream.recordedVideoUrl = data.recordedVideoUrl;

      streams.set(stream.streamId, stream);
    });

    return streams;
  }
}

export default LiveVideo;
