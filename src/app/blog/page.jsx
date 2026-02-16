import BlogCard from "@/components/blogCard";
import { getAllBlogPosts } from "@/lib/blog";

export default async function BlogPage() {
  const posts = await getAllBlogPosts();
  return (
    <section>
      <h1>Blog Posts</h1>
      {posts.data.map((post) => (
        <BlogCard post={post} key={post.id} />
      ))}
    </section>
  );
}
