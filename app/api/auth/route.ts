import { NextRequest, NextResponse } from "next/server";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";

export async function POST(req: NextRequest) {
    try {
        const { email, password } = await req.json();
        if (!email || !password) {
            return NextResponse.json({ error: "Missing credentials" }, { status: 400 });
        }
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        return NextResponse.json({ uid: user.uid, email: user.email });
    } catch (error: unknown) {
        let message = "Unknown error";
        if (typeof error === "object" && error !== null && "message" in error) {
            message = (error as { message: string }).message;
        }
        return NextResponse.json({ error: message }, { status: 401 });
    }
}