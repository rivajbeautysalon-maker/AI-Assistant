import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ServicesContent } from "@/components/services/ServicesContent";
import { db } from "@workspace/db";
import { servicesTable } from "@workspace/db";

export const metadata: Metadata = {
  title: "Services",
  description: "Professional web development, design, and 3D animation services."
};

async function getServices() {
  try {
    return await db.select().from(servicesTable).orderBy(servicesTable.order);
  } catch {
    return [];
  }
}

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <>
      <Header />
      <main className="pt-24">
        <ServicesContent services={services} />
      </main>
      <Footer />
    </>
  );
}
