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

export interface LiveStreamData {
  title: string;
  description: string;
  hostId: string;
  startTime: string; // or Date if you prefer to handle it as a Date object
  endTime: string; // or Date if you prefer to handle it as a Date object
  streamUrl: string;
  thumbnailUrl: string;
  status: "scheduled" | "ongoing" | "completed" | "cancelled"; // or enum if there are limited statuses like "active", "inactive"
  viewers: number;
  tags: string[]; // Assuming tags are an array of strings
  recordedVideoUrl: string;
}

export class LiveStream {
  static collectionName = "liveStreams";
  static queryLimit = 10000;

  // Properties
  streamId = "";
  title = "";
  description = "";
  hostId = "";
  startTime: string | null = null;
  endTime: string | null = null;
  streamUrl: string | null = null;
  thumbnailUrl: string | null = null;
  status: "scheduled" | "ongoing" | "completed" | "cancelled" = "scheduled";
  viewers: number;
  tags: string[] = [];
  recordedVideoUrl: string | null = null;

  private docRef: DocumentReference;
  private static Ref: any = collection(db, LiveStream.collectionName);

  constructor(streamId: string) {
    this.streamId = streamId;
    this.docRef = doc(db, LiveStream.collectionName, this.streamId);
  }

  static setQueryLimit(limit: number) {
    LiveStream.queryLimit = limit;
  }

  async setLiveStreamData() {
    const docSnap = await getDoc(this.docRef);
    if (docSnap.exists()) {
      const data = docSnap.data();
      this.title = data.title;
      this.description = data.description;
      this.hostId = data.hostId;
      this.startTime = data.startTime;
      this.endTime = data.endTime;
      this.streamUrl = data.streamUrl;
      this.thumbnailUrl = data.thumbnailUrl;
      this.status = data.status;
      this.viewers = data.viewers;
      this.tags = data.tags;
      this.recordedVideoUrl = data.recordedVideoUrl;
    }
  }

  async mergeWithDB(
    newData: Partial<LiveStream> | {} | null = null
  ): Promise<void> {
    const data = newData || {
      title: this.title,
      description: this.description,
      hostId: this.hostId,
      startTime: this.startTime,
      endTime: this.endTime,
      streamUrl: this.streamUrl,
      thumbnailUrl: this.thumbnailUrl,
      status: this.status,
      viewers: this.viewers,
      tags: this.tags,
      recordedVideoUrl: this.recordedVideoUrl,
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
      startTime: this.startTime,
      endTime: this.endTime,
      streamUrl: this.streamUrl,
      thumbnailUrl: this.thumbnailUrl,
      status: this.status,
      viewers: this.viewers,
      tags: this.tags,
      recordedVideoUrl: this.recordedVideoUrl,
    };
    return await setDoc(this.docRef, data);
  }

  static async query(...args: QueryFieldFilterConstraint[]) {
    const q = query(LiveStream.Ref, ...args, limit(LiveStream.queryLimit));
    const querySnapShots = await getDocs(q);
    const streams = new Map<string, LiveStream>();

    querySnapShots.forEach((doc) => {
      // Type assertion here
      const data = doc.data() as LiveStreamData; // Assert that data has LiveStreamData type

      const stream = new LiveStream(doc.id);
      stream.title = data.title;
      stream.description = data.description;
      stream.hostId = data.hostId;
      stream.startTime = data.startTime;
      stream.endTime = data.endTime;
      stream.streamUrl = data.streamUrl;
      stream.thumbnailUrl = data.thumbnailUrl;
      stream.status = data.status;
      stream.viewers = data.viewers;
      stream.tags = data.tags;
      stream.recordedVideoUrl = data.recordedVideoUrl;

      streams.set(stream.streamId, stream);
    });

    return streams;
  }
}

export default LiveStream;
