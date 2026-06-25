import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WorkContent } from "@/components/work/WorkContent";
import { db } from "@workspace/db";
import { projectsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

export const metadata: Metadata = {
  title: "Work",
  description: "Explore my portfolio of projects across web development, design, and digital experiences."
};

async function getProjects() {
  try {
    return await db.select().from(projectsTable).where(eq(projectsTable.published, true)).orderBy(projectsTable.order);
  } catch {
    return [];
  }
}

export default async function WorkPage() {
  const projects = await getProjects();
  return (
    <>
      <Header />
      <main className="pt-24">
        <WorkContent projects={projects} />
      </main>
      <Footer />
    </>
  );
}
