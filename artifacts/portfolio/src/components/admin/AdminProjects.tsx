"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Pencil, Trash2, ExternalLink, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import type { Project } from "@workspace/db";
import { slugify } from "@/lib/utils";

interface AdminProjectsProps { initialProjects: Project[] }

const emptyForm = {
  title: "", slug: "", description: "", longDescription: "", category: "web",
  technologies: "", tags: "", liveUrl: "", githubUrl: "", featured: false, published: true, order: 0
};

export function AdminProjects({ initialProjects }: AdminProjectsProps) {
  const [projects, setProjects] = useState(initialProjects);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  const openNew = () => { setEditing(null); setForm(emptyForm); setShowForm(true); };
  const openEdit = (p: Project) => {
    setEditing(p);
    setForm({ title: p.title, slug: p.slug, description: p.description, longDescription: p.longDescription || "", category: p.category, technologies: (p.technologies || []).join(", "), tags: (p.tags || []).join(", "), liveUrl: p.liveUrl || "", githubUrl: p.githubUrl || "", featured: p.featured || false, published: p.published || true, order: p.order || 0 });
    setShowForm(true);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const payload = { ...form, technologies: form.technologies.split(",").map((t) => t.trim()).filter(Boolean), tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean) };
      const url = editing ? `/api/projects/${editing.id}` : "/api/projects";
      const method = editing ? "PATCH" : "POST";
      const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (res.ok) {
        toast.success(editing ? "Project updated!" : "Project created!");
        setShowForm(false);
        router.refresh();
        const updated = await fetch("/api/projects?published=all").then((r) => r.json());
        setProjects(updated);
      } else toast.error("Failed to save");
    } catch { toast.error("Error saving project"); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this project?")) return;
    const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
    if (res.ok) { setProjects(projects.filter((p) => p.id !== id)); toast.success("Deleted"); }
    else toast.error("Failed to delete");
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Projects</h1>
          <p className="text-muted-foreground mt-1">{projects.length} total projects</p>
        </div>
        <button onClick={openNew} className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-colors">
          <Plus size={16} /> New Project
        </button>
      </div>

      {showForm && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8 p-6 rounded-2xl bg-card border border-border/50">
          <h2 className="text-xl font-semibold mb-6">{editing ? "Edit Project" : "New Project"}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { key: "title", label: "Title", onChange: (v: string) => setForm({ ...form, title: v, slug: editing ? form.slug : slugify(v) }) },
              { key: "slug", label: "Slug" },
              { key: "category", label: "Category" },
              { key: "liveUrl", label: "Live URL" },
              { key: "githubUrl", label: "GitHub URL" }
            ].map(({ key, label, onChange }) => (
              <div key={key}>
                <label className="block text-sm font-medium mb-1">{label}</label>
                <input value={form[key as keyof typeof form] as string} onChange={(e) => onChange ? onChange(e.target.value) : setForm({ ...form, [key]: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-background border border-border text-sm focus:outline-none focus:border-primary/50" />
              </div>
            ))}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} className="w-full px-3 py-2 rounded-lg bg-background border border-border text-sm focus:outline-none focus:border-primary/50 resize-none" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">Long Description</label>
              <textarea value={form.longDescription} onChange={(e) => setForm({ ...form, longDescription: e.target.value })} rows={4} className="w-full px-3 py-2 rounded-lg bg-background border border-border text-sm focus:outline-none focus:border-primary/50 resize-none" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Technologies (comma-separated)</label>
              <input value={form.technologies} onChange={(e) => setForm({ ...form, technologies: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-background border border-border text-sm focus:outline-none focus:border-primary/50" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Tags (comma-separated)</label>
              <input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-background border border-border text-sm focus:outline-none focus:border-primary/50" />
            </div>
            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="rounded" /> Featured
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} className="rounded" /> Published
              </label>
            </div>
          </div>
          <div className="flex gap-3 mt-6">
            <button onClick={handleSave} disabled={saving} className="px-5 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-medium hover:bg-primary/90 disabled:opacity-50 transition-colors">{saving ? "Saving..." : "Save Project"}</button>
            <button onClick={() => setShowForm(false)} className="px-5 py-2.5 bg-accent rounded-xl text-sm font-medium hover:bg-accent/70 transition-colors">Cancel</button>
          </div>
        </motion.div>
      )}

      <div className="space-y-3">
        {projects.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">No projects yet. Create your first one!</div>
        ) : projects.map((project) => (
          <div key={project.id} className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border/50 hover:border-primary/20 transition-colors">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-medium text-sm">{project.title}</h3>
                {project.featured && <span className="text-xs px-2 py-0.5 rounded-full bg-yellow-500/10 text-yellow-500">Featured</span>}
                {!project.published && <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">Draft</span>}
              </div>
              <p className="text-xs text-muted-foreground truncate">{project.description}</p>
              <div className="flex gap-1 mt-1">{(project.technologies || []).slice(0, 3).map((t) => <span key={t} className="text-xs px-1.5 py-0.5 rounded bg-accent text-muted-foreground">{t}</span>)}</div>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground transition-colors"><ExternalLink size={14} /></a>}
              <button onClick={() => openEdit(project)} className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"><Pencil size={14} /></button>
              <button onClick={() => handleDelete(project.id)} className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"><Trash2 size={14} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
