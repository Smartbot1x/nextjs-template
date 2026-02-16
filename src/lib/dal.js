"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function getAllEvents() {
    const cookieStore = await cookies();
    // guard clause
    if (!cookieStore.has('accessToken')) return redirect("/no-access");

    const response = await fetch("http://localhost:4000/events");
    const data = await response.json();
    return data;
}