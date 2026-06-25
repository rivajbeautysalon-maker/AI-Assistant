"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";

export function ContactCTA() {
  return (
    <section className="section-padding">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/20 via-purple-500/10 to-indigo-500/20 border border-primary/20 p-16 text-center"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
          <div className="relative z-10">
            <div className="w-16 h-16 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center mx-auto mb-8">
              <Mail size={32} className="text-primary" />
            </div>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Let&apos;s Build Something
              <br />
              <span className="gradient-text">Amazing Together</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-10">
              Have a project in mind? I&apos;d love to hear about it. Let&apos;s create something extraordinary.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/25"
              >
                Start a Project
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="mailto:hello@portfolio.com"
                className="inline-flex items-center gap-2 px-8 py-4 bg-card/80 text-foreground rounded-xl font-medium border border-border hover:bg-card transition-all backdrop-blur-sm"
              >
                Send an Email
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
