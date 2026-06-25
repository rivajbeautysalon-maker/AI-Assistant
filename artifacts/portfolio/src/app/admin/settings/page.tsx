import { db } from "@workspace/db";
import { siteSettingsTable } from "@workspace/db";
import { AdminSettings } from "@/components/admin/AdminSettings";

async function getSettings() {
  try {
    const settings = await db.select().from(siteSettingsTable);
    const obj: Record<string, string> = {};
    settings.forEach((s) => { obj[s.key] = s.value; });
    return obj;
  } catch { return {}; }
}

export default async function AdminSettingsPage() {
  const settings = await getSettings();
  return <AdminSettings settings={settings} />;
}
