"use server"
import { cookies } from "next/headers"
import { redirect } from "next/navigation";

export async function getAllEvents() {
    //Second line of defense (apart from proxy)
    const cookieStore = await cookies();
    //Guard clause
    if (!cookieStore.has("accessToken")) return redirect("/no-access");

    const response = await fetch("http://localhost:4000/events");
    if (!response.ok) {
        throw new Error({ message: "Events could not be fetched" })
    }
    const data = await response.json();

    return data;
}

export async function getAllBlogPosts() {
    try {
        const res = await fetch("http://localhost:4000/posts");
        if (!res.ok) {
            throw new Error("Something went wrong");
        }

        if (res.status !== 200) {
            throw new Error({ message: res.statusText });
        }

        if (res.headers.get("content-type") === "application/json") {
            return await res.json();
        }

        throw new Error({ message: "Not JSON" });
    } catch (error) {
        console.log("getAllBlogPosts error:", error);
        return {
            success: false,
            message: "something went wrong on the server, try again later",
        }
    }
}

export async function getBlogPostById(id) {
    try {
        const res = await fetch(`http://localhost:4000/posts/${id}`);
        if (!res.ok) {
            throw new Error("Something went wrong");
        }

        if (res.status !== 200) {
            throw new Error({ message: res.statusText });
        }

        if (res.headers.get("content-type") === "application/json") {
            const rawData = await res.json();
            console.log("❤️", rawData);
            return rawData;
        }

        throw new Error({ message: "Not JSON" });
    } catch (error) {
        console.log("getBlogPostById error:", error);
        return {
            success: false,
            message: "something went wrong on the server, try again later",
        }
    }
}
