import { db } from "@/firebase";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  setDoc,
  where,
  DocumentReference,
  QueryFieldFilterConstraint,
  Timestamp,
  orderBy,
} from "firebase/firestore";
import User from "./UserModel";

// Ticket States Enum
export enum State {
  Sent = "sent",
  Response = "response",
}

// Ticket Data Interface
export interface TicketData {
  uid: string;
  title: string | null;
  description: string | null;
  user: string | null;
  state: State;
  adminResponse?: string | null;
  createdAt: Timestamp
}

// Ticket Class
export class Ticket implements TicketData {
  uid: string;
  title: string | null = null;
  description: string | null = null;
  user: string | null = null;
  state: State = State.Sent;
  adminResponse: string | null = null;
  createdAt: Timestamp;

  static collectionName = "tickets";
  static queryLimit = 10000;
  static Ref = collection(db, Ticket.collectionName);

  private docRef: DocumentReference;

  constructor(ticketCredentials: { uid: string; user: string | null }) {
    this.uid = ticketCredentials.uid;
    this.user = ticketCredentials.user;
    this.docRef = doc(db, Ticket.collectionName, this.uid);
  }

  // Set ticket data from Firestore
  async setTicketData(): Promise<void> {
    try {
      const docSnap = await getDoc(this.docRef);
      if (docSnap.exists()) {
        const ticket = docSnap.data() as TicketData;
        this.title = ticket.title;
        this.description = ticket.description;
        this.user = ticket.user;
        this.adminResponse = ticket.adminResponse ?? null;
        this.state = ticket.state;
      }
    } catch (error) {
      console.error("Error fetching ticket data:", error);
      throw new Error("Failed to fetch ticket data.");
    }
  }

  // Merge data with Firestore (update or create)
  async mergeWithDB(newData: Partial<TicketData> = {}): Promise<void> {
    const dataToMerge = {
      user: this.user,
      title: this.title,
      description: this.description,
      state: this.state,
      adminResponse: this.adminResponse,
      ...newData,
    };

    try {
      await setDoc(this.docRef, dataToMerge, { merge: true });
    } catch (error) {
      console.error("Error merging ticket data:", error);
      throw new Error("Failed to update ticket in database.");
    }
  }

  // Create a new ticket in Firestore
  async create(): Promise<void> {
    const data = {
      user: this.user,
      title: this.title,
      description: this.description,
      state: this.state,
      adminResponse: this.adminResponse,
      createdAt: Timestamp.now(),
    };

    try {
      await setDoc(this.docRef, data);
    } catch (error) {
      console.error("Error creating ticket:", error);
      throw new Error("Failed to create ticket.");
    }
  }

  // Admin responds to ticket
  async respondToTicket(response: string): Promise<void> {
    this.state = State.Response;
    this.adminResponse = response;

    try {
      await this.mergeWithDB({
        state: this.state,
        adminResponse: this.adminResponse,
      });
    } catch (error) {
      console.error("Error responding to ticket:", error);
      throw new Error("Failed to respond to ticket.");
    }
  }

  // Query tickets with specific filters
  static async query(...args: QueryFieldFilterConstraint[]): Promise<Ticket[]> {
    const q = query(Ticket.Ref, ...args, limit(Ticket.queryLimit), orderBy("createdAt", "desc"));
    const querySnapShots = await getDocs(q);

    const tickets: Ticket[] = [];
    querySnapShots.forEach((docSnap) => {
      const data = docSnap.data() as TicketData;
      const ticket = new Ticket({ uid: docSnap.id, user: data.user });
      Object.assign(ticket, data); // Merge the data into the ticket object
      tickets.push(ticket);
    });

    return tickets;
  }

  // Get the document reference for the ticket
  getDocumentReference(): DocumentReference {
    return this.docRef;
  }
}

// User and Admin Action Functions

// User submits a new ticket
export async function submitTicket(userId: string, title: string, description: string): Promise<void> {
  const ticketDocRef = doc(collection(db, Ticket.collectionName)); // Generate unique ID
  const ticket = new Ticket({ uid: ticketDocRef.id, user: userId });
  ticket.title = title;
  ticket.description = description;

  await ticket.create(); // Create the ticket in Firestore
}

// Admin fetches all open tickets
export async function getOpenTickets(): Promise<Ticket[]> {
  return await Ticket.query(); // Retrieve tickets with no filters (can be extended)
}

// Admin responds to a ticket by ticket ID and user email
export async function respondToTicket(email: string, response: string, ticketId: string): Promise<void> {
  const user = await User.query(where("email", "==", email));
  const userId = user.keys().next().value;
  
  const ticket = new Ticket({ uid: ticketId, user: userId });
  await ticket.setTicketData(); // Fetch the ticket data from Firestore
  await ticket.respondToTicket(response); // Respond to the ticket
}

export default Ticket;
