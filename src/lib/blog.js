


















// "use server";

// export async function getAllBlogPosts() {
//     const res = await fetch("http://localhost:4000/posts");
//     if (!res.ok) {
//         throw new Error("Failed to fetch blog post");
//     }


//     return await res.json();
// }

// export async function getBlogPostById(id) {
//     if (isNaN(id)) return { data: null };

//     const res = await fetch(`http://localhost:4000/posts/${id}`)
//     if (!res.ok) {
//         /*    if (res.status === 404) {
//                return { data: null };
//            } */
//         throw new Error("Failed to fetch blog post by id");
//     }


//     const result = await res.json();

//     console.log(result);

//     return result;
// }