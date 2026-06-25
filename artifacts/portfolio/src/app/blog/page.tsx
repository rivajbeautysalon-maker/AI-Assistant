import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BlogContent } from "@/components/blog/BlogContent";
import { db } from "@workspace/db";
import { blogPostsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles on web development, design, and the craft of building software."
};

async function getPosts() {
  try {
    return await db.select().from(blogPostsTable).where(eq(blogPostsTable.published, true)).orderBy(desc(blogPostsTable.createdAt));
  } catch {
    return [];
  }
}

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <>
      <Header />
      <main className="pt-24">
        <BlogContent posts={posts} />
      </main>
      <Footer />
    </>
  );
}
