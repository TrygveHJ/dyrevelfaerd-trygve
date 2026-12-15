import auth from ".";
import { redirect } from "next/navigation";

export async function requireUser() {
    const session = await auth();

    if (!session?.user) {
        throw new Error("Unauthorized")


    }
    return session.user;
}

export async function requirePageUser() {
    const session = await auth();

    if (!session?.user) {
        redirect("/login")


    }
    return session.user;
}