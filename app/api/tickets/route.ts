// app/api/tickets/route.ts
import { NextResponse } from "next/server";
import { getTickets } from "@/components/providers/getTickets";

export async function GET() {
  try {
    const tickets = await getTickets();
    console.log("--------------------------------------------------->>>>>");
    
    return NextResponse.json(tickets);
  } catch (error) {
    console.error("Error fetching tickets:", error);
    return NextResponse.json({ error: "Failed to fetch tickets" }, { status: 500 });
  }
}
