import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { AboutPreview } from "@/components/home/AboutPreview";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { Testimonials } from "@/components/home/Testimonials";
import { BlogPreview } from "@/components/home/BlogPreview";
import { ContactCTA } from "@/components/home/ContactCTA";
import { db } from "@workspace/db";
import { projectsTable, servicesTable, testimonialsTable, blogPostsTable } from "@workspace/db";
import { eq, desc, and } from "drizzle-orm";

async function getData() {
  try {
    const [projects, services, testimonials, posts] = await Promise.all([
      db.select().from(projectsTable).where(and(eq(projectsTable.featured, true), eq(projectsTable.published, true))).orderBy(projectsTable.order).limit(6),
      db.select().from(servicesTable).orderBy(servicesTable.order).limit(3),
      db.select().from(testimonialsTable).where(eq(testimonialsTable.published, true)).limit(3),
      db.select().from(blogPostsTable).where(and(eq(blogPostsTable.published, true))).orderBy(desc(blogPostsTable.createdAt)).limit(3)
    ]);
    return { projects, services, testimonials, posts };
  } catch {
    return { projects: [], services: [], testimonials: [], posts: [] };
  }
}

export default async function HomePage() {
  const { projects, services, testimonials, posts } = await getData();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <AboutPreview />
        <FeaturedWork projects={projects} />
        <ServicesPreview services={services} />
        <Testimonials testimonials={testimonials} />
        <BlogPreview posts={posts} />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
