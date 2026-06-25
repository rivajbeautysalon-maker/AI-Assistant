import { NextRequest, NextResponse } from "next/server";
import { db } from "@workspace/db";
import { projectsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { getAuthUser } from "@/lib/auth";
import { z } from "zod";

const projectSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().min(1),
  longDescription: z.string().optional(),
  category: z.string().default("web"),
  tags: z.array(z.string()).default([]),
  featuredImage: z.string().optional(),
  images: z.array(z.string()).default([]),
  technologies: z.array(z.string()).default([]),
  liveUrl: z.string().optional(),
  githubUrl: z.string().optional(),
  featured: z.boolean().default(false),
  published: z.boolean().default(true),
  order: z.number().default(0)
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const publishedOnly = searchParams.get("published") !== "all";
    const projects = publishedOnly
      ? await db.select().from(projectsTable).where(eq(projectsTable.published, true)).orderBy(projectsTable.order)
      : await db.select().from(projectsTable).orderBy(projectsTable.order);
    return NextResponse.json(projects);
  } catch {
    return NextResponse.json({ error: "Failed to fetch projects" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const user = await getAuthUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const data = projectSchema.parse(body);
    const [project] = await db.insert(projectsTable).values(data).returning();
    return NextResponse.json(project, { status: 201 });
  } catch (err) {
    if (err instanceof z.ZodError) return NextResponse.json({ error: err.errors }, { status: 400 });
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}
