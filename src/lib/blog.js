"use server";

export async function getAllBlogPosts() {
    const res = await fetch("http://localhost:4000/posts");
    if (!res.ok) {
        throw new Error({ message: "Failed to fetch blog post" });
    }


    return await res.json();
}

export async function getBlogPostById(id) {

    const res = await fetch(`http://localhost:4000/posts/${id}`)
    if (!res.ok) {
        throw new Error({ message: "Failed to fetch blog post ID" });
    }


    return await res.json();

}