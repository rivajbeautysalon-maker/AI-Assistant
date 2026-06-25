import { db } from "@workspace/db";
import { blogPostsTable } from "@workspace/db";
import { desc } from "drizzle-orm";
import { AdminBlog } from "@/components/admin/AdminBlog";

async function getPosts() {
  try { return await db.select().from(blogPostsTable).orderBy(desc(blogPostsTable.createdAt)); }
  catch { return []; }
}

export default async function AdminBlogPage() {
  const posts = await getPosts();
  return <AdminBlog initialPosts={posts} />;
}
