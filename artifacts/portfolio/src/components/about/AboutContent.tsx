"use client";

import { motion } from "framer-motion";
import { Download, Award, BookOpen, Briefcase } from "lucide-react";

const timeline = [
  { year: "2024", title: "Senior Full-Stack Developer", company: "Freelance", description: "Building premium digital products for global clients." },
  { year: "2022", title: "Lead Frontend Engineer", company: "Tech Startup", description: "Led a team of 5 engineers, shipped 3 major products." },
  { year: "2020", title: "Frontend Developer", company: "Digital Agency", description: "Crafted award-winning websites for Fortune 500 companies." },
  { year: "2019", title: "Junior Developer", company: "Web Studio", description: "Started the journey building React applications." }
];

const skills = [
  { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"] },
  { category: "3D & Animation", items: ["Three.js", "React Three Fiber", "GSAP", "Lenis", "Spline"] },
  { category: "Backend", items: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Drizzle ORM"] },
  { category: "Tools", items: ["Figma", "Git", "Docker", "Vercel", "AWS"] }
];

const stats = [
  { value: "50+", label: "Projects Completed" },
  { value: "30+", label: "Happy Clients" },
  { value: "5+", label: "Years Experience" },
  { value: "∞", label: "Cups of Coffee" }
];

export function AboutContent() {
  return (
    <div>
      {/* Hero */}
      <section className="section-padding">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-primary text-sm font-medium mb-3 tracking-wider uppercase">About Me</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl md:text-7xl font-bold mb-8">
              Crafting the<br /><span className="gradient-text">Future of Web</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl text-muted-foreground leading-relaxed mb-8">
              I&apos;m a passionate full-stack developer and designer who believes that exceptional software should be both beautiful and functional. Based remotely, working globally.
            </motion.p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
              <a href="#" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-colors">
                <Download size={16} /> Download Resume
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-card/30 border-y border-border/50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="section-padding">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <BookOpen size={20} className="text-primary" />
              <h2 className="text-3xl font-bold">Skills & Expertise</h2>
            </div>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((group, i) => (
              <motion.div key={group.category} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="p-6 rounded-2xl bg-card border border-border/50">
                <h3 className="font-semibold text-primary mb-4">{group.category}</h3>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-card/30">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Briefcase size={20} className="text-primary" />
              <h2 className="text-3xl font-bold">Experience</h2>
            </div>
          </motion.div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-border" />
            <div className="space-y-8">
              {timeline.map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex gap-8 pl-0">
                  <div className="flex-shrink-0 w-16 flex flex-col items-center">
                    <div className="w-4 h-4 rounded-full bg-primary border-2 border-background z-10" />
                    <div className="text-xs text-muted-foreground mt-2">{item.year}</div>
                  </div>
                  <div className="flex-1 pb-8">
                    <div className="p-6 rounded-2xl bg-card border border-border/50">
                      <h3 className="font-semibold text-lg">{item.title}</h3>
                      <p className="text-primary text-sm mb-2">{item.company}</p>
                      <p className="text-muted-foreground text-sm">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="section-padding">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex items-center gap-3 mb-12">
            <Award size={20} className="text-primary" />
            <h2 className="text-3xl font-bold">Achievements</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {["Awwwards Honorable Mention", "CSS Design Awards Winner", "Product Hunt #1 Product of the Day"].map((award, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="p-6 rounded-2xl bg-card border border-border/50 flex items-center gap-4">
                <Award size={24} className="text-primary flex-shrink-0" />
                <span className="font-medium text-sm">{award}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
