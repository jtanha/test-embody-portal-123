import { auth, signIn } from "@/auth";
import { NextRequest, NextResponse } from "next/server";

interface SignInBodyModel {
    email: string;
    password: string;
}

// The response should be like this
export interface SignInResponseModel {
    message: string
    status: number
}

export async function POST(req: NextRequest) {
    const body = (await req.json()).body as SignInBodyModel;

    try {
        const result = await signIn("credentials", {
            redirect: false,
            email: body.email,
            password: body.password,
        });

        // Successfully logged
        return NextResponse.json({ message: "success", status: 0 });

    } catch (err) {
        // Get Error
        const errorText = err.cause?.err?.toString().split(":")[2].trim();
        if (errorText != undefined) {
            let errorMessage = errorText.slice(7, -2);
            // Check Error Type
            switch (errorMessage) {
                case "auth/invalid-credential":
                    return NextResponse.json({ message: "invalid-credential", status: 1 });
                case "auth/email-already-exists":
                    return NextResponse.json({ message: "email-already-exists", status: 2 });
                case "Inputs not in check with rules.":
                    return NextResponse.json({ message: "Inputs-not-in-check-with-rules.", status: 3 });
                case "auth/network-request-failed":
                    return NextResponse.json({ message: "Network Error.", status: 4 });
                default:
                    console.log(errorMessage);
                    return NextResponse.json({ message: "Unknown Error", status: 10 });
            }
        }
    }
}