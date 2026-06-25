"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Github, ArrowLeft } from "lucide-react";
import type { Project } from "@workspace/db";
import { formatDate } from "@/lib/utils";

export function ProjectDetail({ project }: { project: Project }) {
  return (
    <div>
      <section className="section-padding pb-0">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Link href="/work" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
              <ArrowLeft size={16} /> Back to Work
            </Link>
            <span className="text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-primary">{project.category}</span>
            <h1 className="text-4xl md:text-6xl font-bold mt-4 mb-6">{project.title}</h1>
            <p className="text-xl text-muted-foreground mb-8">{project.description}</p>
            <div className="flex flex-wrap gap-4 mb-12">
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-colors">
                  <ExternalLink size={16} /> Live Demo
                </a>
              )}
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-card border border-border rounded-xl font-medium hover:border-primary/30 transition-colors">
                  <Github size={16} /> Source Code
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {project.featuredImage && (
        <section className="py-8">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="relative aspect-video rounded-2xl overflow-hidden border border-border/50">
              <Image src={project.featuredImage} alt={project.title} fill className="object-cover" />
            </motion.div>
          </div>
        </section>
      )}

      <section className="section-padding">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              {project.longDescription && (
                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                  <h2 className="text-2xl font-bold mb-6">About this Project</h2>
                  <div className="prose prose-gray dark:prose-invert max-w-none text-muted-foreground">
                    <p>{project.longDescription}</p>
                  </div>
                </motion.div>
              )}
            </div>
            <div>
              <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-6">
                {project.technologies && project.technologies.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-3 text-sm uppercase tracking-wider text-muted-foreground">Technologies</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((t) => (
                        <span key={t} className="text-sm px-3 py-1 rounded-lg bg-card border border-border text-muted-foreground">{t}</span>
                      ))}
                    </div>
                  </div>
                )}
                {project.tags && project.tags.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-3 text-sm uppercase tracking-wider text-muted-foreground">Tags</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="text-sm px-3 py-1 rounded-lg bg-primary/10 text-primary">{tag}</span>
                      ))}
                    </div>
                  </div>
                )}
                <div>
                  <h3 className="font-semibold mb-3 text-sm uppercase tracking-wider text-muted-foreground">Year</h3>
                  <p className="text-sm text-muted-foreground">{formatDate(project.createdAt)}</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
