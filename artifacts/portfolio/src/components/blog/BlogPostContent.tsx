"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { BlogPost } from "@workspace/db";

export function BlogPostContent({ post }: { post: BlogPost }) {
  return (
    <article>
      <section className="section-padding pb-0">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
              <ArrowLeft size={16} /> All Articles
            </Link>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-primary">{post.category}</span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground"><Clock size={12} /> {post.readingTime} min read</span>
              <span className="text-xs text-muted-foreground">{formatDate(post.createdAt)}</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">{post.title}</h1>
            <p className="text-xl text-muted-foreground mb-12">{post.excerpt}</p>
          </motion.div>
        </div>
      </section>

      {post.featuredImage && (
        <div className="mx-auto max-w-5xl px-6 lg:px-8 py-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="relative aspect-video rounded-2xl overflow-hidden border border-border/50">
            <Image src={post.featuredImage} alt={post.title} fill className="object-cover" />
          </motion.div>
        </div>
      )}

      <section className="py-12">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="prose prose-gray dark:prose-invert max-w-none">
            {post.content.split("\n").map((paragraph, i) => (
              paragraph.trim() ? <p key={i} className="mb-4 text-muted-foreground leading-relaxed">{paragraph}</p> : <br key={i} />
            ))}
          </motion.div>

          {post.tags && post.tags.length > 0 && (
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mt-12 pt-8 border-t border-border/50">
              <h3 className="text-sm font-medium text-muted-foreground mb-3">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="text-sm px-3 py-1 rounded-lg bg-primary/10 text-primary">{tag}</span>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </article>
  );
}
