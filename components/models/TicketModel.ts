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
  where,
} from "firebase/firestore";
import User from "./UserModel";

// Ticket States
export enum State {
  sent = "sent",
  response = "response",
}

// Ticket Data Interface
export interface TicketData {
  uid: string;
  title: string | null;
  description: string | null;
  user: string | null;
  state: State;
  adminResponse?: string | null;
}

// Ticket Class
export class Ticket {
  uid = "";
  static collectionName = "tickets";
  title: string | null = null;
  description: string | null = null;
  user: string | null = null;
  state: State = State.sent;
  adminResponse: string | null = null;

  static queryLimit = 10;
  static Ref = collection(db, Ticket.collectionName);

  private docRef: DocumentReference;

  constructor(ticketCredentials: { uid: string; user: string | null }) {
    this.uid = ticketCredentials.uid;
    this.user = ticketCredentials.user;
    this.docRef = doc(db, Ticket.collectionName, this.uid);
  }

  // Setting ticket data from Firestore
  async setTicketData() {
    const docSnap = await getDoc(this.docRef);
    if (docSnap.exists()) {
      const ticket = docSnap.data() as TicketData;
      this.title = ticket.title;
      this.description = ticket.description;
      this.user = ticket.user;
      this.adminResponse = ticket.adminResponse || null;
    }
  }

  // Merging data with Firestore
  async mergeWithDB(
    newData: Partial<TicketData> | {} | null = null
  ): Promise<void> {
    
    console.log("Merge -------------------------");
    
    console.log(newData);

    if (!newData) {
      newData = {
        user: this.user,
        title: this.title,
        description: this.description,
        state: this.state,
        adminResponse: this.adminResponse,
      };
    }

    try {
      await setDoc(this.docRef, newData, { merge: true });
    } catch (error) {
      console.error("Error merging document: ", error);
      return error.message;
    }
  }

  // Creating a new ticket in Firestore
  async create() {
    const data = {
      user: this.user,
      title: this.title,
      description: this.description,
      state: this.state,
      adminResponse: this.adminResponse,
    };

    return await setDoc(this.docRef, data);
  }

  // Admin response to ticket
  async respondToTicket(response: string) {
    this.state = State.response;
    this.adminResponse = response;
    try {
        await this.mergeWithDB({
          state: this.state,
          adminResponse: this.adminResponse,
        });
    } catch (error) {
      console.error("Error responding to ticket:", error);
    }
  }

  // Query for tickets with specific conditions
  static async query(...args: QueryFieldFilterConstraint[]): Promise<Ticket[]> {
    const q = query(Ticket.Ref, ...args, limit(Ticket.queryLimit));
    const querySnapShots = await getDocs(q);

    const tickets: Ticket[] = [];
    querySnapShots.forEach((doc) => {
      const data = doc.data() as TicketData;
      const ticket = new Ticket({
        uid: doc.id,
        user: data.user,
      });
      ticket.user = data.user;
      ticket.title = data.title;
      ticket.description = data.description;
      ticket.adminResponse = data.adminResponse || null;
      ticket.state = data.state
      tickets.push(ticket);
    });

    console.log(tickets);
    

    return tickets;
  }

  getDocumentReference(): DocumentReference {
    return this.docRef;
  }
}

// Functions for user and admin actions

// User creates a ticket
export async function submitTicket(
  userId: string,
  title: string,
  description: string
) {
  // Generate a new unique document reference with a unique ID
  const ticketDocRef = doc(collection(db, Ticket.collectionName));
  const ticket = new Ticket({ uid: ticketDocRef.id, user: userId });

  // Set title and description
  ticket.title = title;
  ticket.description = description;

  // Create the ticket document in Firestore
  await ticket.create();
}

// Admin fetches open tickets
export async function getOpenTickets() {
  return await Ticket.query();
}

// Admin responds to a ticket
export async function respondToTicket(
  email: string,
  response: string,
  ticketId: string
) {
  const userId = (await User.query(where("email", "==", email)))
    .keys()
    .next().value;
  const ticket = new Ticket({ uid: ticketId, user: userId });
  console.log("Before Respond to ticket: -------------------------");
  await ticket.setTicketData();
  console.log("After Setting Data in Respond to ticket: -------------------------");
  await ticket.respondToTicket(response);
  console.log("After Respond to ticket: -------------------------");
  
  console.log(ticket);
  
}

export default Ticket;
