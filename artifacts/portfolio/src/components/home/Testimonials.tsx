"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import type { Testimonial } from "@workspace/db";

interface TestimonialsProps {
  testimonials: Testimonial[];
}

const defaultTestimonials = [
  { id: 1, name: "Sarah Chen", role: "CTO", company: "TechVision", content: "Delivered an extraordinary product that exceeded all expectations. The attention to detail and quality of code was remarkable.", avatar: null, rating: 5, published: true, createdAt: new Date() },
  { id: 2, name: "Marcus Johnson", role: "Founder", company: "Startup Studio", content: "Working with this developer transformed our vision into reality. The 3D animations alone made our product stand out in the market.", avatar: null, rating: 5, published: true, createdAt: new Date() },
  { id: 3, name: "Elena Rodriguez", role: "Product Director", company: "Digital Agency", content: "Exceptional work ethic and technical skills. Our platform performance improved by 300% after the redesign.", avatar: null, rating: 5, published: true, createdAt: new Date() }
];

export function Testimonials({ testimonials }: TestimonialsProps) {
  const items = testimonials.length > 0 ? testimonials : defaultTestimonials;

  return (
    <section className="section-padding">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary text-sm font-medium mb-3 tracking-wider uppercase">Kind Words</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Client <span className="gradient-text">Testimonials</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.slice(0, 3).map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="flex mb-4">
                {Array.from({ length: t.rating ?? 5 }).map((_, j) => (
                  <Star key={j} size={14} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 italic">
                &ldquo;{t.content}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold text-sm">
                  {t.name[0]}
                </div>
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role} at {t.company}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
