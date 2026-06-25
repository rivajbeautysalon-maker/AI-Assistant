"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FolderOpen, BookOpen, MessageSquare, Layers, ArrowRight } from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { ContactMessage } from "@workspace/db";

interface Stats {
  totalProjects: number;
  publishedProjects: number;
  totalPosts: number;
  publishedPosts: number;
  totalMessages: number;
  unreadMessages: number;
  totalServices: number;
  recentMessages: ContactMessage[];
}

const cards = (stats: Stats) => [
  { icon: FolderOpen, label: "Projects", value: stats.totalProjects, sub: `${stats.publishedProjects} published`, href: "/admin/projects", color: "text-blue-500 bg-blue-500/10" },
  { icon: BookOpen, label: "Blog Posts", value: stats.totalPosts, sub: `${stats.publishedPosts} published`, href: "/admin/blog", color: "text-green-500 bg-green-500/10" },
  { icon: MessageSquare, label: "Messages", value: stats.totalMessages, sub: `${stats.unreadMessages} unread`, href: "/admin/messages", color: "text-purple-500 bg-purple-500/10" },
  { icon: Layers, label: "Services", value: stats.totalServices, sub: "active", href: "/admin/services", color: "text-orange-500 bg-orange-500/10" }
];

export function AdminDashboard({ stats }: { stats: Stats }) {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Welcome back. Here&apos;s what&apos;s happening.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards(stats).map(({ icon: Icon, label, value, sub, href, color }, i) => (
          <motion.div key={label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <Link href={href} className="block p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 group">
              <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center mb-4`}>
                <Icon size={20} />
              </div>
              <div className="text-3xl font-bold mb-1">{value}</div>
              <div className="text-sm font-medium">{label}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{sub}</div>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-card border border-border/50 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">Recent Messages</h2>
            <Link href="/admin/messages" className="text-sm text-primary hover:underline flex items-center gap-1">View all <ArrowRight size={12} /></Link>
          </div>
          {stats.recentMessages.length === 0 ? (
            <p className="text-sm text-muted-foreground">No messages yet.</p>
          ) : (
            <div className="space-y-3">
              {stats.recentMessages.map((msg) => (
                <div key={msg.id} className="flex items-start gap-3 p-3 rounded-xl bg-background">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold text-sm flex-shrink-0">{msg.name[0]}</div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{msg.name}</span>
                      {msg.status === "unread" && <span className="w-2 h-2 rounded-full bg-primary" />}
                    </div>
                    <p className="text-xs text-muted-foreground truncate">{msg.subject}</p>
                    <p className="text-xs text-muted-foreground/70">{formatDate(msg.createdAt)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl bg-card border border-border/50 p-6">
          <h2 className="text-lg font-semibold mb-6">Quick Actions</h2>
          <div className="space-y-3">
            {[
              { label: "Add New Project", href: "/admin/projects", icon: FolderOpen },
              { label: "Write Blog Post", href: "/admin/blog", icon: BookOpen },
              { label: "Update Services", href: "/admin/services", icon: Layers },
              { label: "Site Settings", href: "/admin/settings", icon: Layers }
            ].map(({ label, href, icon: Icon }) => (
              <Link key={label} href={href} className="flex items-center gap-3 p-4 rounded-xl bg-background hover:bg-accent transition-colors group">
                <Icon size={16} className="text-primary" />
                <span className="text-sm font-medium">{label}</span>
                <ArrowRight size={14} className="ml-auto text-muted-foreground group-hover:translate-x-1 transition-transform" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
