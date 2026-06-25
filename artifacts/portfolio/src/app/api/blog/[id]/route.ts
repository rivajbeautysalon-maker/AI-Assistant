import { NextRequest, NextResponse } from "next/server";
import { db } from "@workspace/db";
import { blogPostsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { getAuthUser } from "@/lib/auth";

interface Params { params: Promise<{ id: string }> }

export async function PATCH(req: NextRequest, { params }: Params) {
  const user = await getAuthUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  try {
    const body = await req.json();
    const [updated] = await db.update(blogPostsTable).set({ ...body, updatedAt: new Date() }).where(eq(blogPostsTable.id, Number(id))).returning();
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}

export async function DELETE(_: NextRequest, { params }: Params) {
  const user = await getAuthUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  try {
    await db.delete(blogPostsTable).where(eq(blogPostsTable.id, Number(id)));
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
