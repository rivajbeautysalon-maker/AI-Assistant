import { db } from "@workspace/db";
import { projectsTable, blogPostsTable, contactMessagesTable, servicesTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

async function getStats() {
  try {
    const [projects, posts, messages, services] = await Promise.all([
      db.select().from(projectsTable),
      db.select().from(blogPostsTable),
      db.select().from(contactMessagesTable),
      db.select().from(servicesTable)
    ]);
    const unread = messages.filter((m) => m.status === "unread").length;
    return {
      totalProjects: projects.length,
      publishedProjects: projects.filter((p) => p.published).length,
      totalPosts: posts.length,
      publishedPosts: posts.filter((p) => p.published).length,
      totalMessages: messages.length,
      unreadMessages: unread,
      totalServices: services.length,
      recentMessages: messages.slice(-5).reverse()
    };
  } catch {
    return { totalProjects: 0, publishedProjects: 0, totalPosts: 0, publishedPosts: 0, totalMessages: 0, unreadMessages: 0, totalServices: 0, recentMessages: [] };
  }
}

export default async function AdminPage() {
  const stats = await getStats();
  return <AdminDashboard stats={stats} />;
}
