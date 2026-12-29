import { useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useStudentInternship } from "@/hooks/useStudentInternship";
import { isValidProjectUrl } from "@/lib/internshipCompletion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";
import { CheckSquare, Clock, Send, ExternalLink, RefreshCw, CheckCircle2 } from "lucide-react";

const statusBadge: Record<string, string> = {
  pending: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
  approved: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
  rejected: "bg-red-500/10 text-red-600 border-red-500/20",
};

const DashboardTasks = () => {
  const { loading, currentApp, pendingApp, tasks, submissions, completion, refetch } =
    useStudentInternship();
  const [submissionUrls, setSubmissionUrls] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState<string | null>(null);

  const handleSubmit = async (taskId: string, applicationId: string, existingSubId?: string) => {
    const raw = submissionUrls[taskId] || "";
    const validation = isValidProjectUrl(raw);
    if (!validation.valid || !validation.normalizedUrl) {
      toast({
        title: "Invalid project URL",
        description: validation.error || "Please provide a valid http:// or https:// project link.",
        variant: "destructive",
      });
      return;
    }

    setSubmitting(taskId);
    const normalizedUrl = validation.normalizedUrl;
    const autoFeedback = "Project link verified.";

    let error: { message: string; code?: string } | null = null;
    let finalStatus: "approved" | "pending" = "approved";

    if (existingSubId) {
      const res = await supabase
        .from("internship_submissions")
        .update({
          submission_url: normalizedUrl,
          status: "approved",
          feedback: autoFeedback,
          submitted_at: new Date().toISOString(),
        })
        .eq("id", existingSubId);
      error = res.error;

      if (error) {
        finalStatus = "pending";
        const fallback = await supabase
          .from("internship_submissions")
          .update({
            submission_url: normalizedUrl,
            status: "pending",
            feedback: null,
            submitted_at: new Date().toISOString(),
          })
          .eq("id", existingSubId);
        error = fallback.error;
      }
    } else {
      const res = await supabase.from("internship_submissions").insert({
        task_id: taskId,
        application_id: applicationId,
        submission_url: normalizedUrl,
        status: "approved",
        feedback: autoFeedback,
      });
      error = res.error;

      if (error) {
        finalStatus = "pending";
        const fallback = await supabase.from("internship_submissions").insert({
          task_id: taskId,
          application_id: applicationId,
          submission_url: normalizedUrl,
        });
        error = fallback.error;
      }
    }

    if (error) {
      toast({ title: "Submission failed", description: error.message, variant: "destructive" });
    } else {
      toast({
        title: finalStatus === "approved" ? "Project Auto-Verified!" : "Submitted!",
        description:
          finalStatus === "approved"
            ? "Your project URL passed automated verification and is marked approved."
            : "Your task submission was recorded and sent for review.",
      });
      setSubmissionUrls((prev) => ({ ...prev, [taskId]: "" }));
      await refetch();
    }
    setSubmitting(null);
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 bg-muted rounded-lg animate-pulse" />
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 bg-card rounded-xl animate-pulse border border-border/50" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground font-display">Tasks & Project Submissions</h1>
        <p className="text-muted-foreground text-sm">
          Submit your GitHub repository, live demo, or project link for each task in your approved domain.
        </p>
      </div>

      {!currentApp ? (
        <div className="rounded-xl bg-card border border-border/60 p-10 text-center shadow-sm space-y-4">
          {pendingApp ? (
            <>
              <Clock className="h-10 w-10 text-amber-500 mx-auto" />
              <h2 className="text-lg font-bold text-foreground">Awaiting Admin Approval</h2>
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                Your application for <strong>{pendingApp.domain?.title}</strong> is pending Admin approval. Tasks will open once approved.
              </p>
            </>
          ) : (
            <>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mx-auto">
                <CheckSquare className="h-6 w-6" />
              </div>
              <p className="text-base font-semibold text-foreground">Apply for an internship to view and submit your domain tasks.</p>
              <Button className="rounded-xl shadow-sm px-8" asChild>
                <Link to="/internships">Apply for Internship</Link>
              </Button>
            </>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-foreground">{currentApp.domain?.title}</h2>
            {completion && (
              <Badge
                variant="outline"
                className={
                  completion.allTasksCompleted && completion.totalTasks > 0
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600"
                    : ""
                }
              >
                {completion.approvedTasksCount} / {completion.totalTasks} Tasks Approved
              </Badge>
            )}
          </div>

          {completion?.allTasksCompleted && completion.totalTasks > 0 && (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                All tasks and project submissions for {currentApp.domain?.title} are approved!
              </div>
              <Button size="sm" variant="outline" asChild className="text-xs shrink-0">
                <Link to="/dashboard/progress">Check Certificate Status</Link>
              </Button>
            </div>
          )}

          {tasks.length === 0 ? (
            <p className="text-sm text-muted-foreground">No tasks assigned yet for this domain.</p>
          ) : (
            <div className="rounded-xl bg-card border border-border/50 shadow-sm overflow-hidden divide-y divide-border/40">
              {tasks.map((task) => {
                const sub = submissions.find((s) => s.task_id === task.id && s.application_id === currentApp.id);
                const isDone = sub?.status === "approved";
                const isRejected = sub?.status === "rejected";
                const canSubmit = !sub || isRejected;
                const targetDate = completion?.timeline.getWeekDeadlineYmd(task.week_number);

                return (
                  <div key={task.id} className="p-4 sm:p-5 hover:bg-muted/20 transition-colors">
                    <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
                      <div className="flex gap-3 items-start w-full lg:w-auto">
                        <div
                          className={`mt-1 h-5 w-5 rounded-full flex items-center justify-center border-2 shrink-0 ${
                            isDone
                              ? "bg-emerald-500 border-emerald-500 text-white"
                              : isRejected
                                ? "border-destructive text-destructive"
                                : sub
                                  ? "border-primary text-primary"
                                  : "border-muted-foreground/30"
                          }`}
                        >
                          {isDone && <CheckSquare className="h-2.5 w-2.5" />}
                          {sub && !isDone && !isRejected && (
                            <div className="h-1.5 w-1.5 bg-primary rounded-full animate-pulse" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className={`text-sm font-bold mb-0.5 ${isDone ? "text-muted-foreground line-through" : "text-foreground"}`}>
                            {task.title}
                          </h3>
                          {task.description && (
                            <p className="text-xs text-muted-foreground">{task.description}</p>
                          )}
                          {targetDate && (
                            <p className="text-[11px] text-muted-foreground mt-1">
                              Timeline target: {targetDate}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto pl-8 lg:pl-0">
                        <Badge variant="outline" className="text-[10px]">
                          <Clock className="h-2.5 w-2.5 mr-1" /> Week {task.week_number}
                        </Badge>
                        {sub && (
                          <div className="flex items-center gap-2">
                            <Badge className={statusBadge[sub.status] || ""}>{sub.status}</Badge>
                            <a
                              href={sub.submission_url}
                              target="_blank"
                              rel="noreferrer"
                              className="text-xs text-primary flex items-center gap-1 hover:underline"
                            >
                              <ExternalLink className="h-3 w-3" /> View
                            </a>
                          </div>
                        )}
                        {canSubmit && (
                          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                            <Input
                              placeholder="https://github.com/..."
                              value={submissionUrls[task.id] ?? (isRejected ? sub?.submission_url || "" : "")}
                              onChange={(e) =>
                                setSubmissionUrls((prev) => ({ ...prev, [task.id]: e.target.value }))
                              }
                              className="h-8 text-xs w-full sm:w-56 md:w-64"
                            />
                            <Button
                              size="sm"
                              className="h-8 text-xs rounded-lg gap-1 w-full sm:w-auto"
                              onClick={() => handleSubmit(task.id, currentApp.id, isRejected ? sub?.id : undefined)}
                              disabled={submitting === task.id}
                            >
                              {isRejected ? <RefreshCw className="h-3 w-3" /> : <Send className="h-3 w-3" />}
                              {submitting === task.id ? "..." : isRejected ? "Resubmit" : "Submit"}
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                    {sub?.feedback && (
                      <p className="text-xs text-muted-foreground bg-muted/50 p-2 rounded-lg mt-3 ml-8">
                        {sub.feedback}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default DashboardTasks;
