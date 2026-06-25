"use client";

import { useState } from "react";
import { Mail, CheckCircle } from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { ContactMessage } from "@workspace/db";
import { cn } from "@/lib/utils";

export function AdminMessages({ messages }: { messages: ContactMessage[] }) {
  const [selected, setSelected] = useState<ContactMessage | null>(null);
  const unread = messages.filter((m) => m.status === "unread").length;

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Messages</h1>
        <p className="text-muted-foreground mt-1">{messages.length} total · {unread} unread</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-2">
          {messages.length === 0 ? <div className="text-center py-12 text-muted-foreground">No messages yet.</div>
            : messages.map((msg) => (
            <button
              key={msg.id}
              onClick={() => setSelected(msg)}
              className={cn(
                "w-full text-left p-4 rounded-xl border transition-all",
                selected?.id === msg.id ? "bg-primary/5 border-primary/30" : "bg-card border-border/50 hover:border-primary/20",
              )}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="font-medium text-sm">{msg.name}</span>
                {msg.status === "unread" && <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />}
              </div>
              <p className="text-xs text-muted-foreground truncate">{msg.subject}</p>
              <p className="text-xs text-muted-foreground/70 mt-1">{formatDate(msg.createdAt)}</p>
            </button>
          ))}
        </div>

        <div className="lg:col-span-2">
          {selected ? (
            <div className="p-6 rounded-2xl bg-card border border-border/50 h-full">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold">{selected.subject}</h2>
                  <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                    <Mail size={14} />
                    <span>{selected.name}</span>
                    <span>·</span>
                    <a href={`mailto:${selected.email}`} className="text-primary hover:underline">{selected.email}</a>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{formatDate(selected.createdAt)}</p>
                </div>
              </div>
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">{selected.message}</p>
              </div>
              <div className="mt-6">
                <a href={`mailto:${selected.email}?subject=Re: ${selected.subject}`} className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                  <Mail size={14} /> Reply via Email
                </a>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-64 rounded-2xl bg-card border border-border/50 border-dashed text-muted-foreground">
              <div className="text-center">
                <Mail size={32} className="mx-auto mb-3 opacity-40" />
                <p className="text-sm">Select a message to read</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
