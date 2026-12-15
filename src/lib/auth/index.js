import "server-only";
import { getAccessToken } from "./accessToken";

export default async function auth() {
    const accessToken = await getAccessToken();

    if (!accessToken) return null;

    // console.log("passing 1. check...");


    const response = await fetch("http://localhost:4000/api/v1/users/me", {
        method: "GET",
        headers: {
            authorization: 'Bearer ' + accessToken
        },
        cache: "no-store"
    });

    if (!response.ok) return null;
    // if (!response.ok) {
    //     throw new Error("Unauthorized")
    // }

    let user = await response.json();
    // console.log(user);

    return { user };
}