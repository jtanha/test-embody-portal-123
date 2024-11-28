import User from "@/components/models/UserModel";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    const usersDb = await User.query();
    const users = Array.from(usersDb.values());
    return NextResponse.json({ users:  users});
}