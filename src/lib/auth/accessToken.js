import "server-only";
import { cookies } from "next/headers";

export async function getAccessToken() {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;
    // {name: "accessToken",
    // value: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJkYXRhIjp7ImlkIjoxLCJ1c2VybmFtZSI6ImFkbWluIiwicGFzc3dvcmQiOiIkMmEkMTUkQy9QMmVlZnpJbFguRTJ2VXFqb0JLZU05dGg2djc5NkpDbzBKQnN5cmtJd090NXJ4WUEuVnEiLCJjcmVhdGVkQXQiOiIyMDIwLTA1LTE3VDE5OjI1OjM0LjQwNFoiLCJ1cGRhdGVkQXQiOiIyMDIwLTA1LTE3VDE5OjI1OjM0LjQwNFoifSwiaWF0IjoxNzk3MjQzOTczLCJleHAiOjE3OTcyNDc1NzN9.LPm4MUu4KsoC9NW1meraBUKI6OprinDLxz0a1RoBn6g"}
    return accessToken;

}
