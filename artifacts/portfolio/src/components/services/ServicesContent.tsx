"use client";

import { motion } from "framer-motion";
import { Code, Palette, Globe, Smartphone, Database, Zap, Check } from "lucide-react";
import { ContactCTA } from "@/components/home/ContactCTA";
import type { Service } from "@workspace/db";

const iconMap: Record<string, React.ElementType> = { Code, Palette, Globe, Smartphone, Database, Zap };

const defaultServices = [
  { id: 1, title: "Web Development", description: "Full-stack applications built with Next.js, React, and Node.js. Optimized for performance, SEO, and scalability.", icon: "Code", features: ["Next.js / React", "REST & GraphQL APIs", "Database design", "Performance optimization", "CI/CD pipelines"], price: "From $3,000", popular: false },
  { id: 2, title: "UI/UX Design", description: "Beautiful, user-centered interfaces that convert. From wireframes to polished design systems.", icon: "Palette", features: ["Figma prototypes", "Design systems", "User research", "Responsive design", "Accessibility (WCAG)"], price: "From $2,000", popular: true },
  { id: 3, title: "3D & Animation", description: "Immersive Three.js and Framer Motion experiences that make your product unforgettable.", icon: "Zap", features: ["Three.js / R3F", "Framer Motion", "GSAP animations", "Particle systems", "Interactive 3D scenes"], price: "From $4,000", popular: false }
];

const faq = [
  { q: "How long does a typical project take?", a: "Most projects take 4–12 weeks depending on scope and complexity. I provide detailed timelines after our initial discovery call." },
  { q: "Do you work with startups?", a: "Absolutely. I love working with early-stage startups to build their MVP and scale from there." },
  { q: "What's your process?", a: "Discovery → Design → Development → Testing → Launch → Support. I keep you involved at every stage." },
  { q: "Do you offer ongoing support?", a: "Yes, I offer monthly retainer packages for maintenance, updates, and feature additions." }
];

interface ServicesContentProps {
  services: Service[];
}

export function ServicesContent({ services }: ServicesContentProps) {
  const displayServices = services.length > 0 ? services : defaultServices;

  return (
    <div>
      <section className="section-padding pb-0">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto">
            <p className="text-primary text-sm font-medium mb-3 tracking-wider uppercase">Services</p>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">What I <span className="gradient-text">Offer</span></h1>
            <p className="text-xl text-muted-foreground">End-to-end digital solutions crafted with precision and passion.</p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {displayServices.map((service, i) => {
              const Icon = iconMap[service.icon || "Code"] || Code;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`relative p-8 rounded-2xl border transition-all duration-300 ${service.popular ? "bg-primary/5 border-primary/30 shadow-lg shadow-primary/10" : "bg-card border-border/50 hover:border-primary/20"}`}
                >
                  {service.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="px-4 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">Most Popular</span>
                    </div>
                  )}
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                    <Icon size={24} className="text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground text-sm mb-6 leading-relaxed">{service.description}</p>
                  {service.features && service.features.length > 0 && (
                    <ul className="space-y-2 mb-8">
                      {service.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Check size={14} className="text-primary flex-shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  )}
                  {service.price && <p className="text-lg font-bold text-primary">{service.price}</p>}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-card/30">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl font-bold mb-12 text-center">
            Frequently Asked <span className="gradient-text">Questions</span>
          </motion.h2>
          <div className="space-y-4">
            {faq.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="p-6 rounded-xl bg-card border border-border/50">
                <h3 className="font-semibold mb-2">{item.q}</h3>
                <p className="text-sm text-muted-foreground">{item.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </div>
  );
}
