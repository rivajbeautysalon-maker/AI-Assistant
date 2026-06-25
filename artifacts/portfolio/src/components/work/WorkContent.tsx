"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import type { Project } from "@workspace/db";

interface WorkContentProps {
  projects: Project[];
}

export function WorkContent({ projects }: WorkContentProps) {
  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      <section className="section-padding pb-0">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-primary text-sm font-medium mb-3 tracking-wider uppercase">Portfolio</p>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              My <span className="gradient-text">Work</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mb-12">
              A curated collection of projects spanning web apps, design systems, and 3D experiences.
            </p>
          </motion.div>

          {categories.length > 1 && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex flex-wrap gap-2 mb-12">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    active === cat
                      ? "bg-primary text-primary-foreground"
                      : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="text-center py-24 text-muted-foreground">
              <p className="text-lg">No projects yet. Add some from the admin panel.</p>
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((project, i) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: i * 0.05 }}
                    className="group overflow-hidden rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-primary/5"
                  >
                    <div className="relative aspect-video overflow-hidden">
                      {project.featuredImage ? (
                        <Image src={project.featuredImage} alt={project.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-purple-500/10 to-indigo-500/20" />
                      )}
                    </div>
                    <div className="p-6">
                      <span className="text-xs font-medium px-2 py-1 rounded-full bg-primary/10 text-primary">{project.category}</span>
                      <h3 className="mt-3 text-lg font-semibold group-hover:text-primary transition-colors">{project.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{project.description}</p>
                      {project.technologies && project.technologies.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1">
                          {project.technologies.slice(0, 4).map((t) => (
                            <span key={t} className="text-xs px-2 py-0.5 rounded bg-accent text-muted-foreground">{t}</span>
                          ))}
                        </div>
                      )}
                      <div className="mt-5 flex items-center gap-3">
                        <Link href={`/work/${project.slug}`} className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
                          View Project <ArrowRight size={12} />
                        </Link>
                        {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors"><ExternalLink size={14} /></a>}
                        {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors"><Github size={14} /></a>}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </AnimatePresence>
          )}
        </div>
      </section>
    </div>
  );
}
