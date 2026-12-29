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
import { RSVERSE_STARTER_HISTORY, syncStarterHistory } from "@/lib/showcaseContent";

const AdminHistory = () => {
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [seeding, setSeeding] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", event_date: "", icon: "", published: false });

  const { data: events, isLoading } = useQuery({
    queryKey: ["admin-history"],
    queryFn: async () => {
      const { data, error } = await supabase.from("company_history").select("*").order("event_date", { ascending: true });
      if (error) throw error;
      return data;
    },
  });

  const saveMutation = useMutation({
    mutationFn: async () => {
      const payload = { ...form, event_date: form.event_date || null };
      if (editId) {
        const { error } = await supabase.from("company_history").update(payload).eq("id", editId);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("company_history").insert(payload);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-history"] });
      qc.invalidateQueries({ queryKey: ["company-history"] });
      toast.success("Saved");
      resetForm();
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      if (!window.confirm("Delete this timeline milestone? This action cannot be undone.")) return false;
      const { error } = await supabase.from("company_history").delete().eq("id", id);
      if (error) throw error;
      return true;
    },
    onSuccess: (deleted) => {
      if (!deleted) return;
      qc.invalidateQueries({ queryKey: ["admin-history"] });
      qc.invalidateQueries({ queryKey: ["company-history"] });
      toast.success("Deleted");
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const resetForm = () => { setForm({ title: "", description: "", event_date: "", icon: "", published: false }); setEditId(null); setOpen(false); };

  const startEdit = (e: NonNullable<typeof events>[number]) => {
    setForm({ title: e.title, description: e.description || "", event_date: e.event_date || "", icon: e.icon || "", published: e.published });
    setEditId(e.id);
    setOpen(true);
  };

  const update = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSeedHistory = async () => {
    if (seeding) return;
    setSeeding(true);
    const res = await syncStarterHistory(supabase, events || []);
    setSeeding(false);
    if (res.error) {
      toast.error(res.error);
    } else if (res.added === 0) {
      toast.info("All starter milestones are already added.");
    } else {
      qc.invalidateQueries({ queryKey: ["admin-history"] });
      qc.invalidateQueries({ queryKey: ["company-history"] });
      toast.success(`Added ${res.added} milestone(s).`);
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h2 className="font-display text-xl font-semibold text-foreground">Company History</h2>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="outline" onClick={handleSeedHistory} disabled={seeding} className="gap-1.5">
            <RefreshCw size={15} className={seeding ? "animate-spin" : ""} />
            {seeding ? "Seeding..." : `Seed Milestones (${RSVERSE_STARTER_HISTORY.length})`}
          </Button>
          <Dialog open={open} onOpenChange={(v) => { if (!v) resetForm(); setOpen(v); }}>
            <DialogTrigger asChild><Button size="sm"><Plus size={16} /> New Event</Button></DialogTrigger>
          <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader><DialogTitle>{editId ? "Edit Event" : "New Event"}</DialogTitle></DialogHeader>
            <form onSubmit={(e) => { e.preventDefault(); saveMutation.mutate(); }} className="space-y-4">
              <div><Label>Title</Label><Input value={form.title} onChange={update("title")} required /></div>
              <div><Label>Description</Label><Textarea value={form.description} onChange={update("description")} rows={3} /></div>
              <div><Label>Event Date</Label><Input type="date" value={form.event_date} onChange={update("event_date")} /></div>
              <div><Label>Icon (emoji or text)</Label><Input value={form.icon} onChange={update("icon")} /></div>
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
            Loading timeline milestones...
          </div>
        )}
        {!isLoading && (!events || events.length === 0) && (
          <div className="rounded-lg border border-dashed border-border bg-card p-6 text-center text-sm text-muted-foreground">
            No timeline milestones added yet.
          </div>
        )}
        {events?.map((e) => (
          <div key={e.id} className="flex w-full flex-wrap items-center justify-between gap-3 rounded-lg bg-card p-4 shadow-card">
            <div>
              <h3 className="font-medium text-foreground">{e.title}</h3>
              <span className={`text-xs ${e.published ? "text-accent" : "text-muted-foreground"}`}>{e.published ? "Published" : "Draft"}</span>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" onClick={() => startEdit(e)}><Edit size={16} /></Button>
              <Button variant="ghost" size="icon" onClick={() => deleteMutation.mutate(e.id)}><Trash2 size={16} /></Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminHistory;
