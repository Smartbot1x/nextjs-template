import BlogCard from "@/components/blogCard";
import { getAllBlogPosts } from "@/lib/blog";
import { notFound } from "next/navigation";

export default async function BlogPage() {
  const posts = await getAllBlogPosts();
  console.log(posts);
  if (!posts.data) notFound();

  return (
    <section>
      <h1>Blog Posts</h1>
      {posts.data.map((post) => (
        <BlogCard post={post} key={post.id} />
      ))}
    </section>
  );
}
