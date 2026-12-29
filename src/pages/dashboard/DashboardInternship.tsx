import { Link } from "react-router-dom";
import { useStudentInternship } from "@/hooks/useStudentInternship";
import { CertificateReadinessCard } from "@/components/CertificateReadinessCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Calendar, CheckCircle2, Clock, MessageSquare, FileText, ClipboardList, Briefcase } from "lucide-react";

const DashboardInternship = () => {
  const {
    loading,
    currentApp,
    pendingApp,
    tasks,
    submissions,
    assessments,
    assessmentResults,
    currentCertificate,
    completion,
  } = useStudentInternship();

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 bg-muted rounded-lg animate-pulse" />
        <div className="h-64 bg-card rounded-xl animate-pulse border border-border/50" />
      </div>
    );
  }

  if (!currentApp) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground font-display">My Internship</h1>
          <p className="text-muted-foreground text-sm">Details, schedule, and curriculum for your internship domain.</p>
        </div>

        <div className="rounded-xl bg-card border border-border/60 p-10 text-center shadow-sm space-y-4">
          {pendingApp ? (
            <>
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/10 text-amber-600 mx-auto">
                <Clock className="h-7 w-7" />
              </div>
              <h2 className="text-xl font-bold text-foreground font-display">
                Pending Admin Approval
              </h2>
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                Your application for <strong>{pendingApp.domain?.title || "this internship"}</strong> has been submitted. Once an Admin approves your application, your timeline starts automatically and you can complete tasks, assessments, and project submissions.
              </p>
              <Badge className="bg-amber-500/10 text-amber-700 border border-amber-500/30">
                Status: Pending Approval
              </Badge>
            </>
          ) : (
            <>
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary mx-auto">
                <Briefcase className="h-7 w-7" />
              </div>
              <h2 className="text-lg font-bold text-foreground">No Active Internship</h2>
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                Register and apply for an internship domain to get started. After Admin approval, your domain timeline and tasks will appear here.
              </p>
              <Button className="rounded-xl shadow-sm px-8" asChild>
                <Link to="/internships">Apply for Internship</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    );
  }

  const timeline = completion!.timeline;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground font-display">My Internship</h1>
        <p className="text-muted-foreground text-sm">Domain curriculum, automated timeline, assignments, and project milestones.</p>
      </div>

      {pendingApp && currentApp.status === "completed" && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-foreground flex items-center gap-2">
              <Clock className="h-4 w-4 text-amber-600" />
              Next Application Pending Admin Approval: {pendingApp.domain?.title || "Internship"}
            </p>
            <p className="text-xs text-muted-foreground">
              Once Admin approves your new domain request, your workspace will automatically switch to start your new timeline.
            </p>
          </div>
          <Badge className="bg-amber-500/15 text-amber-700 border border-amber-500/30 shrink-0 self-start sm:self-center">
            Pending Review
          </Badge>
        </div>
      )}

      <div className="rounded-xl bg-card border border-border/50 shadow-sm overflow-hidden">
        <div className="h-28 bg-primary px-6 py-6 flex items-end justify-between gap-3">
          <Badge className="bg-white/20 text-white hover:bg-white/30 border-none backdrop-blur-sm">
            {currentApp.domain?.title || "Internship"}
          </Badge>
          <Badge className="bg-white/20 text-white border-none capitalize">
            {currentApp.status}
          </Badge>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              <div>
                <h2 className="text-xl font-bold text-foreground mb-2">{currentApp.domain?.title}</h2>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {currentApp.domain?.description ||
                    `In this ${currentApp.domain?.duration_months || "?"}-month program, follow your weekly timeline, complete assessments, and submit your domain projects before certification.`}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold text-sm flex items-center gap-2 text-foreground">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Domain Timeline & Roadmap
                </h3>
                {tasks.length === 0 ? (
                  <p className="text-xs text-muted-foreground">No weekly tasks configured for this domain yet.</p>
                ) : (
                  <div className="space-y-2.5">
                    {tasks.map((task) => {
                      const sub = submissions.find((s) => s.task_id === task.id && s.application_id === currentApp.id);
                      const targetDate = timeline.getWeekDeadlineYmd(task.week_number);
                      return (
                        <div
                          key={task.id}
                          className="flex items-center justify-between gap-3 rounded-lg border border-border/50 bg-muted/20 px-4 py-3"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-foreground truncate">
                              Week {task.week_number}: {task.title}
                            </p>
                            {targetDate && (
                              <p className="text-[11px] text-muted-foreground mt-0.5">
                                Target Date: {targetDate}
                              </p>
                            )}
                          </div>
                          <Badge
                            variant="outline"
                            className={`text-[10px] shrink-0 ${
                              sub?.status === "approved"
                                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600"
                                : sub?.status === "rejected"
                                  ? "border-destructive/30 bg-destructive/10 text-destructive"
                                  : sub
                                    ? "border-amber-500/30 bg-amber-500/10 text-amber-600"
                                    : ""
                            }`}
                          >
                            {sub ? sub.status : "Pending"}
                          </Badge>
                        </div>
                      );
                    })}
                  </div>
                )}

                {assessments.length > 0 && (
                  <div className="pt-2 space-y-2">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Domain Assessments
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-2.5">
                      {assessments.map((a) => {
                        const res = assessmentResults.find((r) => r.assessment_id === a.id);
                        return (
                          <div
                            key={a.id}
                            className="flex items-center justify-between gap-2 rounded-lg border border-border/50 bg-muted/15 px-3.5 py-2.5"
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-foreground truncate">{a.title}</p>
                              <p className="text-[10px] text-muted-foreground">{a.duration_minutes} mins</p>
                            </div>
                            <Badge variant="secondary" className="text-[10px] shrink-0">
                              {res?.status === "completed"
                                ? `Passed (${res.score || ""})`
                                : res?.status === "failed"
                                  ? `Retry (${res.score || ""})`
                                  : "Not Taken"}
                            </Badge>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button className="rounded-lg gap-2" asChild>
                  <Link to="/dashboard/tasks">
                    <FileText className="h-4 w-4" /> Submit Projects & Tasks
                  </Link>
                </Button>
                <Button variant="outline" className="rounded-lg gap-2" asChild>
                  <Link to="/dashboard/assessments">
                    <ClipboardList className="h-4 w-4" /> Take Assessments
                  </Link>
                </Button>
              </div>
            </div>

            <div className="space-y-5">
              <div className="bg-muted/50 p-4 rounded-xl border border-border/40 space-y-3">
                <h3 className="font-semibold text-sm text-foreground">Internship Timeline</h3>
                {timeline.startDate && (
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" /> Start
                    </span>
                    <span className="font-medium text-foreground">{timeline.startDate}</span>
                  </div>
                )}
                {timeline.endDate && (
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" /> End
                    </span>
                    <span className="font-medium text-foreground">{timeline.endDate}</span>
                  </div>
                )}
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Status</span>
                  <span className="font-medium text-foreground">
                    {timeline.isTimelineCompleted
                      ? "Completed"
                      : timeline.daysRemaining !== null
                        ? `${timeline.daysRemaining} day(s) left`
                        : "Scheduled"}
                  </span>
                </div>
                <div className="pt-2">
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-xs font-medium text-muted-foreground">
                      Timeline {timeline.timelineProgressPct}% Elapsed
                    </span>
                  </div>
                  <Progress value={timeline.timelineProgressPct} className="h-1.5" />
                </div>
              </div>

              <div className="bg-primary/5 p-4 rounded-xl border border-primary/10 space-y-3">
                <h3 className="font-semibold text-sm text-foreground">Program Support</h3>
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">
                    RS
                  </div>
                  <div>
                    <h4 className="font-medium text-sm text-foreground">RSverse Mentor Team</h4>
                    <p className="text-xs text-muted-foreground">{currentApp.domain?.title}</p>
                  </div>
                </div>
                <Button size="sm" variant="secondary" className="w-full text-xs" asChild>
                  <Link to="/dashboard/support">
                    <MessageSquare className="mr-1.5 h-3.5 w-3.5" /> Contact Support
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {completion && (
        <CertificateReadinessCard
          completion={completion}
          hasCertificate={Boolean(currentCertificate)}
          certificateId={currentCertificate?.id}
        />
      )}
    </div>
  );
};

export default DashboardInternship;
