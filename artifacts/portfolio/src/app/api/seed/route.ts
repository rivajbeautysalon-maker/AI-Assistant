import { NextResponse } from "next/server";
import { db } from "@workspace/db";
import { usersTable, projectsTable, servicesTable, testimonialsTable, siteSettingsTable } from "@workspace/db";
import bcrypt from "bcryptjs";

export async function POST() {
  try {
    const passwordHash = await bcrypt.hash("admin123", 12);

    await db.insert(usersTable).values({ email: "admin@portfolio.com", passwordHash, role: "admin" }).onConflictDoNothing();

    await db.insert(projectsTable).values([
      {
        title: "3D Portfolio Experience",
        slug: "3d-portfolio",
        description: "An award-winning portfolio with immersive 3D scenes built with Three.js and React Three Fiber.",
        longDescription: "This project showcases the power of WebGL and React Three Fiber to create breathtaking 3D experiences that run in the browser. The portfolio features interactive particle systems, dynamic lighting, and cinematic camera movements.",
        category: "3D/Web",
        technologies: ["Three.js", "React Three Fiber", "Next.js", "Framer Motion", "GSAP"],
        tags: ["3D", "Animation", "Portfolio"],
        featured: true,
        published: true,
        order: 0
      },
      {
        title: "E-Commerce Platform",
        slug: "ecommerce-platform",
        description: "A high-performance e-commerce platform serving 50k+ daily users with real-time inventory.",
        longDescription: "Built a scalable e-commerce solution with Next.js for SSR, PostgreSQL for data persistence, and Stripe for payments. Achieved 99.9% uptime and sub-200ms response times.",
        category: "Web App",
        technologies: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "Redis"],
        tags: ["E-commerce", "Full-stack", "Performance"],
        featured: true,
        published: true,
        order: 1
      },
      {
        title: "Design System",
        slug: "design-system",
        description: "A comprehensive component library and design system used across 10+ products.",
        longDescription: "Created a unified design system with 80+ components, dark/light themes, full accessibility compliance, and Figma integration. Reduced design-to-code time by 60%.",
        category: "Design",
        technologies: ["React", "TypeScript", "Storybook", "Tailwind CSS", "Figma"],
        tags: ["Design System", "UI/UX", "Components"],
        featured: true,
        published: true,
        order: 2
      }
    ]).onConflictDoNothing();

    await db.insert(servicesTable).values([
      { title: "Web Development", description: "Full-stack applications built with Next.js, React, and modern tools. Optimized for performance and scalability.", icon: "Code", features: ["Next.js / React", "TypeScript", "REST APIs", "Database design", "Performance optimization"], price: "From $3,000", popular: false, order: 0 },
      { title: "UI/UX Design", description: "Beautiful, user-centered interfaces that convert visitors into customers.", icon: "Palette", features: ["Figma prototypes", "Design systems", "User research", "Responsive design", "WCAG accessibility"], price: "From $2,000", popular: true, order: 1 },
      { title: "3D & Animation", description: "Immersive Three.js experiences and cinematic animations that make your product unforgettable.", icon: "Zap", features: ["Three.js / R3F", "Framer Motion", "GSAP", "Particle systems", "Interactive 3D"], price: "From $4,000", popular: false, order: 2 }
    ]).onConflictDoNothing();

    await db.insert(testimonialsTable).values([
      { name: "Sarah Chen", role: "CTO", company: "TechVision Inc", content: "Delivered an extraordinary product that exceeded all our expectations. The attention to detail and code quality was remarkable. Our platform now handles 10x the load.", avatar: null, rating: 5, published: true },
      { name: "Marcus Johnson", role: "Founder", company: "Startup Studio", content: "Working with this developer transformed our vision into reality. The 3D animations made our product stand out in a crowded market.", avatar: null, rating: 5, published: true },
      { name: "Elena Rodriguez", role: "Product Director", company: "Digital Agency", content: "Exceptional work ethic and technical skills. Our platform performance improved by 300% after the redesign. Highly recommend.", avatar: null, rating: 5, published: true }
    ]).onConflictDoNothing();

    await db.insert(siteSettingsTable).values([
      { key: "site_name", value: "Portfolio" },
      { key: "tagline", value: "Creative Developer & Designer" },
      { key: "email", value: "hello@portfolio.com" },
      { key: "location", value: "Remote — Worldwide" },
      { key: "github", value: "https://github.com" },
      { key: "twitter", value: "https://twitter.com" },
      { key: "linkedin", value: "https://linkedin.com" }
    ]).onConflictDoNothing();

    return NextResponse.json({ success: true, message: "Database seeded! Admin: admin@portfolio.com / admin123" });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Seed failed", details: String(err) }, { status: 500 });
  }
}
