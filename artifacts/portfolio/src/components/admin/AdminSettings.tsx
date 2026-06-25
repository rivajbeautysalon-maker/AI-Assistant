"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Save } from "lucide-react";

const fields = [
  { key: "site_name", label: "Site Name" },
  { key: "tagline", label: "Tagline" },
  { key: "email", label: "Contact Email" },
  { key: "location", label: "Location" },
  { key: "github", label: "GitHub URL" },
  { key: "twitter", label: "Twitter URL" },
  { key: "linkedin", label: "LinkedIn URL" }
];

export function AdminSettings({ settings }: { settings: Record<string, string> }) {
  const [form, setForm] = useState(settings);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/settings", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      if (res.ok) toast.success("Settings saved!");
      else toast.error("Failed to save settings");
    } catch { toast.error("Error saving settings"); }
    finally { setSaving(false); }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Settings</h1>
          <p className="text-muted-foreground mt-1">Manage your site configuration</p>
        </div>
        <button onClick={handleSave} disabled={saving} className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 disabled:opacity-50 transition-colors">
          <Save size={16} /> {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      <div className="max-w-2xl space-y-6">
        <div className="p-6 rounded-2xl bg-card border border-border/50">
          <h2 className="text-lg font-semibold mb-6">Site Information</h2>
          <div className="space-y-4">
            {fields.map(({ key, label }) => (
              <div key={key}>
                <label className="block text-sm font-medium mb-2">{label}</label>
                <input
                  value={form[key] || ""}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground focus:outline-none focus:border-primary/50 transition-colors text-sm"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-card border border-border/50">
          <h2 className="text-lg font-semibold mb-4">Admin Account</h2>
          <p className="text-sm text-muted-foreground mb-4">To change your password, use the database seed endpoint or contact support.</p>
          <div className="p-4 rounded-xl bg-accent text-sm text-muted-foreground font-mono">
            POST /api/seed — Seed/reset database with demo data
          </div>
        </div>
      </div>
    </div>
  );
}
