import { db } from "@workspace/db";
import { contactMessagesTable } from "@workspace/db";
import { desc } from "drizzle-orm";
import { AdminMessages } from "@/components/admin/AdminMessages";

async function getMessages() {
  try { return await db.select().from(contactMessagesTable).orderBy(desc(contactMessagesTable.createdAt)); }
  catch { return []; }
}

export default async function AdminMessagesPage() {
  const messages = await getMessages();
  return <AdminMessages messages={messages} />;
}
