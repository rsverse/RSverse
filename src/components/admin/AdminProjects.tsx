import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { Trash2, Plus, Edit, RefreshCw } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { INTERNSHIP_SHOWCASE_PROJECTS, syncShowcaseProjects } from "@/lib/domainCatalog";

const AdminProjects = () => {
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [seeding, setSeeding] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", tech_stack: "", image_url: "", live_url: "", published: false });

  const { data: projects, isLoading } = useQuery({
    queryKey: ["admin-projects"],
    queryFn: async () => {
      const { data, error } = await supabase.from("projects").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const saveMutation = useMutation({
    mutationFn: async () => {
      const payload = { ...form, tech_stack: form.tech_stack.split(",").map((s) => s.trim()).filter(Boolean) };
      if (editId) {
        const { error } = await supabase.from("projects").update(payload).eq("id", editId);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("projects").insert(payload);
        if (error) throw error;
      }
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["admin-projects"] }); toast.success("Saved"); resetForm(); },
    onError: (e: Error) => toast.error(e.message),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      if (!window.confirm("Delete this project? This action cannot be undone.")) return false;
      const { error } = await supabase.from("projects").delete().eq("id", id);
      if (error) throw error;
      return true;
    },
    onSuccess: (deleted) => {
      if (!deleted) return;
      qc.invalidateQueries({ queryKey: ["admin-projects"] });
      toast.success("Deleted");
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const resetForm = () => { setForm({ title: "", description: "", tech_stack: "", image_url: "", live_url: "", published: false }); setEditId(null); setOpen(false); };

  const startEdit = (p: NonNullable<typeof projects>[number]) => {
    setForm({ title: p.title, description: p.description || "", tech_stack: (p.tech_stack || []).join(", "), image_url: p.image_url || "", live_url: p.live_url || "", published: p.published });
    setEditId(p.id);
    setOpen(true);
  };

  const update = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSeedProjects = async () => {
    if (seeding) return;
    setSeeding(true);
    const res = await syncShowcaseProjects(supabase, projects || []);
    setSeeding(false);
    if (res.error) {
      toast.error(res.error);
    } else if (res.added === 0) {
      toast.info("All internship showcase projects are already added.");
    } else {
      qc.invalidateQueries({ queryKey: ["admin-projects"] });
      qc.invalidateQueries({ queryKey: ["projects"] });
      toast.success(`Added ${res.added} internship showcase project(s).`);
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h2 className="font-display text-xl font-semibold text-foreground">Projects</h2>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="outline" onClick={handleSeedProjects} disabled={seeding} className="gap-1.5">
            <RefreshCw size={15} className={seeding ? "animate-spin" : ""} />
            {seeding ? "Seeding..." : `Seed Internship Projects (${INTERNSHIP_SHOWCASE_PROJECTS.length})`}
          </Button>
          <Dialog open={open} onOpenChange={(v) => { if (!v) resetForm(); setOpen(v); }}>
            <DialogTrigger asChild><Button size="sm"><Plus size={16} /> New Project</Button></DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader><DialogTitle>{editId ? "Edit Project" : "New Project"}</DialogTitle></DialogHeader>
            <form onSubmit={(e) => { e.preventDefault(); saveMutation.mutate(); }} className="space-y-4">
              <div><Label>Title</Label><Input value={form.title} onChange={update("title")} required /></div>
              <div><Label>Description</Label><Textarea value={form.description} onChange={update("description")} rows={4} /></div>
              <div><Label>Tech Stack (comma-separated)</Label><Input value={form.tech_stack} onChange={update("tech_stack")} placeholder="React, Node.js, Python" /></div>
              <div><Label>Image URL</Label><Input value={form.image_url} onChange={update("image_url")} /></div>
              <div><Label>Live URL</Label><Input value={form.live_url} onChange={update("live_url")} /></div>
              <div className="flex items-center gap-2">
                <Switch checked={form.published} onCheckedChange={(v) => setForm((p) => ({ ...p, published: v }))} />
                <Label>Published</Label>
              </div>
              <Button type="submit" disabled={saveMutation.isPending}>{saveMutation.isPending ? "Saving..." : "Save"}</Button>
            </form>
          </DialogContent>
        </Dialog>
        </div>
      </div>
      <div className="w-full space-y-3">
        {isLoading && (
          <div className="rounded-lg border border-border bg-card p-6 text-center text-sm text-muted-foreground">
            Loading projects...
          </div>
        )}
        {!isLoading && (!projects || projects.length === 0) && (
          <div className="rounded-lg border border-dashed border-border bg-card p-6 text-center text-sm text-muted-foreground">
            No projects added yet.
          </div>
        )}
        {projects?.map((p) => (
          <div key={p.id} className="flex w-full flex-wrap items-center justify-between gap-3 rounded-lg bg-card p-4 shadow-card">
            <div>
              <h3 className="font-medium text-foreground">{p.title}</h3>
              <span className={`text-xs ${p.published ? "text-accent" : "text-muted-foreground"}`}>{p.published ? "Published" : "Draft"}</span>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" onClick={() => startEdit(p)}><Edit size={16} /></Button>
              <Button variant="ghost" size="icon" onClick={() => deleteMutation.mutate(p.id)}><Trash2 size={16} /></Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminProjects;
