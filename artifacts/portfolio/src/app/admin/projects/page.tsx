import { db } from "@workspace/db";
import { projectsTable } from "@workspace/db";
import { AdminProjects } from "@/components/admin/AdminProjects";

async function getProjects() {
  try { return await db.select().from(projectsTable).orderBy(projectsTable.order); }
  catch { return []; }
}

export default async function AdminProjectsPage() {
  const projects = await getProjects();
  return <AdminProjects initialProjects={projects} />;
}
