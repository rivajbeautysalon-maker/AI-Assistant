"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Code2, Layers, Sparkles } from "lucide-react";

const skills = [
  { icon: Code2, title: "Full-Stack Dev", desc: "React, Next.js, Node.js, TypeScript" },
  { icon: Layers, title: "3D & Motion", desc: "Three.js, Framer Motion, GSAP, R3F" },
  { icon: Sparkles, title: "Design Systems", desc: "Figma, Tailwind, Design Tokens" }
];

export function AboutPreview() {
  return (
    <section className="section-padding">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-primary text-sm font-medium mb-3 tracking-wider uppercase">About Me</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Turning <span className="gradient-text">Vision</span> Into
              <br />Digital Reality
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              I&apos;m a creative developer with 5+ years of experience crafting exceptional digital experiences.
              Obsessed with the details that transform good into great — smooth animations, perfect typography, and code that scales.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-10">
              When I&apos;m not building, I&apos;m exploring emerging tech, contributing to open source,
              or writing about the craft of software development.
            </p>
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              More about me <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {skills.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-5 p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Icon size={22} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="text-sm text-muted-foreground">{desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
