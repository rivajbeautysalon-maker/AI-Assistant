"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Code, Palette, Globe, Smartphone, Database, Zap } from "lucide-react";
import type { Service } from "@workspace/db";

const iconMap: Record<string, React.ElementType> = {
  Code, Palette, Globe, Smartphone, Database, Zap
};

const defaultServices = [
  { id: 0, title: "Web Development", description: "Full-stack apps built with modern frameworks, optimized for performance.", icon: "Code", features: [], price: null, popular: false, order: 0, createdAt: new Date(), updatedAt: new Date() },
  { id: 1, title: "UI/UX Design", description: "Beautiful interfaces that delight users and drive conversions.", icon: "Palette", features: [], price: null, popular: false, order: 1, createdAt: new Date(), updatedAt: new Date() },
  { id: 2, title: "3D & Animation", description: "Immersive Three.js experiences and cinematic Framer Motion animations.", icon: "Zap", features: [], price: null, popular: false, order: 2, createdAt: new Date(), updatedAt: new Date() }
];

interface ServicesPreviewProps {
  services: Service[];
}

export function ServicesPreview({ services }: ServicesPreviewProps) {
  const displayServices = services.length > 0 ? services.slice(0, 3) : defaultServices;

  return (
    <section className="section-padding bg-card/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary text-sm font-medium mb-3 tracking-wider uppercase">What I Do</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            My <span className="gradient-text">Services</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            End-to-end solutions from concept to deployment, crafted with precision and care.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {displayServices.map((service, i) => {
            const Icon = iconMap[service.icon || "Code"] || Code;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-primary/5"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <Icon size={24} className="text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline group"
          >
            See all services <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
