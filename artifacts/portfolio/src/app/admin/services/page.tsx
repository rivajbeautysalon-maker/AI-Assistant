import { db } from "@workspace/db";
import { servicesTable } from "@workspace/db";
import { AdminServices } from "@/components/admin/AdminServices";

async function getServices() {
  try { return await db.select().from(servicesTable).orderBy(servicesTable.order); }
  catch { return []; }
}

export default async function AdminServicesPage() {
  const services = await getServices();
  return <AdminServices initialServices={services} />;
}
