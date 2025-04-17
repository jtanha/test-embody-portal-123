import { NextRequest, NextResponse } from "next/server";
import { auth as firebaseAuth } from "../../../firebase"
import { sendEmailVerification, signInWithEmailAndPassword } from "firebase/auth";

interface VerifyEmailBodyModel {
    email: string;
    password: string;
}

export async function POST(req: NextRequest) {
    try {
        // Get the current user
        const body = (await req.json()).body as VerifyEmailBodyModel;
        console.log("-----------------------------------");
        console.log(body);
        console.log("-----------------------------------");
        

        // Sign in the user
        const userCred = await signInWithEmailAndPassword(firebaseAuth, body.email, body.password);

        // Send verification email
        await sendEmailVerification(userCred.user);

        return NextResponse.json({
            message: "Verification email sent successfully",
            status: 0
        });

    } catch (error) {
        console.error("Error sending verification email:", error);
        return NextResponse.json({
            message: "Failed to send verification email",
            status: 2
        });
    }
} 