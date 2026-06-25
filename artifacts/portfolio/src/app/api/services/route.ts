import { NextRequest, NextResponse } from "next/server";
import { db } from "@workspace/db";
import { servicesTable } from "@workspace/db";
import { getAuthUser } from "@/lib/auth";

export async function GET() {
  try {
    const services = await db.select().from(servicesTable).orderBy(servicesTable.order);
    return NextResponse.json(services);
  } catch {
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const user = await getAuthUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const body = await req.json();
    const [service] = await db.insert(servicesTable).values(body).returning();
    return NextResponse.json(service, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
