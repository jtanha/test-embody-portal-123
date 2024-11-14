import { respondToTicket } from "@/components/models/TicketModel";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, adminRes, ticketId } = body;
    
    await respondToTicket(email, adminRes, ticketId);
    return new NextResponse("success!!!", {
      status: 200,
    });
  } catch (err) {
    return new NextResponse(
      JSON.stringify({
        error: err.message,
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }
}
