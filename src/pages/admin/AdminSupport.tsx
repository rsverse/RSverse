import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { LifeBuoy, Search, Loader2, CheckCircle2, Clock, AlertCircle } from "lucide-react";

type SupportTicketRow = {
  id: string;
  user_id: string | null;
  issue_type: string;
  subject: string;
  message: string;
  status: string | null;
  created_at: string;
  studentName: string;
  studentEmail: string;
};

const statusBadgeStyles: Record<string, string> = {
  open: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  in_progress: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  resolved: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
};

const AdminSupport = () => {
  const qc = useQueryClient();
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");

  const { data: tickets = [], isLoading } = useQuery({
    queryKey: ["admin-support-tickets"],
    queryFn: async () => {
      const { data: rawTickets, error } = await supabase
        .from("support_tickets")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;

      const userIds = [...new Set((rawTickets || []).map((t) => t.user_id).filter(Boolean))] as string[];
      const profileMap: Record<string, { full_name: string | null; email: string | null }> = {};
      if (userIds.length > 0) {
        const { data: profiles } = await supabase
          .from("profiles")
          .select("user_id, full_name, email")
          .in("user_id", userIds);
        (profiles || []).forEach((p) => {
          profileMap[p.user_id] = { full_name: p.full_name, email: p.email };
        });
      }

      return (rawTickets || []).map((t): SupportTicketRow => {
        const prof = t.user_id ? profileMap[t.user_id] : undefined;
        return {
          ...t,
          studentName: prof?.full_name || prof?.email || "Registered User",
          studentEmail: prof?.email || "",
        };
      });
    },
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const { error } = await supabase
        .from("support_tickets")
        .update({ status })
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-support-tickets"] });
      qc.invalidateQueries({ queryKey: ["admin-alerts"] });
      toast.success("Ticket status updated");
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const filtered = tickets.filter((t) => {
    const normalizedStatus = t.status || "open";
    if (statusFilter !== "all" && normalizedStatus !== statusFilter) return false;
    const q = search.toLowerCase().trim();
    if (!q) return true;
    return (
      t.subject.toLowerCase().includes(q) ||
      t.message.toLowerCase().includes(q) ||
      t.issue_type.toLowerCase().includes(q) ||
      t.studentName.toLowerCase().includes(q) ||
      t.studentEmail.toLowerCase().includes(q)
    );
  });

  const openCount = tickets.filter((t) => (t.status || "open") === "open").length;
  const inProgressCount = tickets.filter((t) => t.status === "in_progress").length;
  const resolvedCount = tickets.filter((t) => t.status === "resolved").length;

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground">Loading support tickets...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 w-full">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
          <LifeBuoy className="h-6 w-6 text-primary" /> Support Tickets
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Review student questions, technical reports, and internship support requests.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Tickets", value: tickets.length, icon: LifeBuoy, cls: "bg-muted/40 text-foreground" },
          { label: "Open", value: openCount, icon: AlertCircle, cls: "bg-amber-500/10 text-amber-600 border border-amber-500/20" },
          { label: "In Progress", value: inProgressCount, icon: Clock, cls: "bg-blue-500/10 text-blue-600 border border-blue-500/20" },
          { label: "Resolved", value: resolvedCount, icon: CheckCircle2, cls: "bg-emerald-500/10 text-emerald-600 border border-emerald-500/20" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className={`p-4 rounded-xl shadow-sm ${stat.cls}`}>
              <div className="flex items-center gap-2 mb-1">
                <Icon size={14} className="opacity-80" />
                <p className="text-[10px] font-semibold uppercase tracking-wider opacity-80">{stat.label}</p>
              </div>
              <p className="text-2xl font-extrabold font-display">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5 bg-muted/40 p-1 rounded-xl self-start">
          {[
            { id: "all", label: "All" },
            { id: "open", label: "Open" },
            { id: "in_progress", label: "In Progress" },
            { id: "resolved", label: "Resolved" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${
                statusFilter === tab.id
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search subject, student, issue..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-9 text-xs w-full"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-border/60 bg-card p-12 text-center text-sm text-muted-foreground">
          No support tickets match the current filter.
        </div>
      ) : (
        <div className="space-y-3 w-full">
          {filtered.map((ticket) => {
            const currentStatus = ticket.status || "open";
            return (
              <div
                key={ticket.id}
                className="rounded-xl border border-border/60 bg-card p-4 sm:p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline" className="text-[10px]">
                      {ticket.issue_type}
                    </Badge>
                    <Badge className={`text-[10px] border capitalize ${statusBadgeStyles[currentStatus] || ""}`}>
                      {currentStatus.replace("_", " ")}
                    </Badge>
                    <span className="text-[11px] text-muted-foreground">
                      {new Date(ticket.created_at).toLocaleString()}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-foreground">{ticket.subject}</h3>
                  <p className="text-xs text-muted-foreground whitespace-pre-wrap">{ticket.message}</p>
                  <p className="text-[11px] text-muted-foreground pt-1">
                    Submitted by <strong className="text-foreground">{ticket.studentName}</strong>
                    {ticket.studentEmail ? ` (${ticket.studentEmail})` : ""}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0 w-full lg:w-auto">
                  <Select
                    value={currentStatus}
                    onValueChange={(value) => updateStatusMutation.mutate({ id: ticket.id, status: value })}
                    disabled={updateStatusMutation.isPending}
                  >
                    <SelectTrigger className="w-full sm:w-40 h-9 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="open">Open</SelectItem>
                      <SelectItem value="in_progress">In Progress</SelectItem>
                      <SelectItem value="resolved">Resolved</SelectItem>
                    </SelectContent>
                  </Select>
                  {currentStatus !== "resolved" && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-9 text-xs shrink-0"
                      onClick={() => updateStatusMutation.mutate({ id: ticket.id, status: "resolved" })}
                      disabled={updateStatusMutation.isPending}
                    >
                      Mark Resolved
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AdminSupport;
