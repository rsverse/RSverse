import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useStudentInternship } from "@/hooks/useStudentInternship";
import { CertificateReadinessCard } from "@/components/CertificateReadinessCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Briefcase, CheckCircle2, Clock, Trophy, ArrowRight } from "lucide-react";

const DashboardOverview = () => {
  const { user } = useAuth();
  const {
    loading,
    currentApp,
    pendingApp,
    tasks,
    submissions,
    currentCertificate,
    completion,
  } = useStudentInternship();

  const displayName = user?.user_metadata?.full_name || user?.email?.split("@")[0] || "Student";

  const totalTasks = completion?.totalTasks ?? 0;
  const completedTasks = completion?.approvedTasksCount ?? 0;
  const pendingTasks = Math.max(0, totalTasks - completedTasks);
  const workPct = completion?.overallWorkPct ?? 0;
  const timeline = completion?.timeline;

  const stats = [
    {
      title: "Internship Status",
      value: currentApp
        ? currentApp.status === "completed"
          ? "Completed"
          : "Active"
        : pendingApp
          ? "Pending Approval"
          : "None",
      icon: Briefcase,
      color: "text-primary-foreground",
      bg: "bg-primary",
      trend: currentApp?.domain?.title || pendingApp?.domain?.title || "Apply now",
    },
    {
      title: "Tasks Completed",
      value: totalTasks > 0 ? `${completedTasks}/${totalTasks}` : "—",
      icon: CheckCircle2,
      color: "text-emerald-600",
      bg: "bg-emerald-500/10",
      trend: totalTasks > 0 ? `${pendingTasks} remaining` : "No tasks yet",
    },
    {
      title: "Assessments Passed",
      value:
        completion && completion.totalAssessments > 0
          ? `${completion.passedAssessmentsCount}/${completion.totalAssessments}`
          : "—",
      icon: Clock,
      color: "text-orange-600",
      bg: "bg-orange-500/10",
      trend:
        timeline?.endDate
          ? timeline.isTimelineCompleted
            ? "Timeline completed"
            : `${timeline.daysRemaining ?? 0}d left in timeline`
          : "Starts on approval",
    },
    {
      title: "Overall Progress",
      value: `${workPct}%`,
      icon: Trophy,
      color: "text-accent-foreground",
      bg: "bg-accent",
      trend: completion?.isEligibleForCertificate
        ? currentCertificate
          ? "Certificate issued"
          : "Ready for approval"
        : workPct > 0
          ? "Keep going!"
          : "Get started",
    },
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-64 bg-muted rounded-lg animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 bg-card rounded-xl animate-pulse border border-border/50" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground font-display">Dashboard</h1>
          <p className="text-muted-foreground text-sm">Welcome back, {displayName}! Here's your internship progress.</p>
        </div>
        <Button className="rounded-xl shadow-sm" asChild>
          <Link to={currentApp ? "/dashboard/tasks" : "/internships"}>
            {currentApp ? "Open Tasks & Projects" : "Browse Internships"}{" "}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="rounded-xl bg-card border border-border/50 p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between pb-3">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{stat.title}</p>
                <div className={`h-9 w-9 rounded-lg flex items-center justify-center ${stat.bg}`}>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </div>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1 font-medium">{stat.trend}</p>
            </div>
          );
        })}
      </div>

      {/* Pending Admin Approval Notice (for first or next internship application) */}
      {pendingApp && (!currentApp || currentApp.status === "completed") && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-amber-600" />
              <h2 className="text-sm font-bold text-foreground">
                Application Pending Admin Approval: {pendingApp.domain?.title || "Internship"}
              </h2>
            </div>
            <p className="text-xs text-muted-foreground">
              Your application has been received. Once an Admin approves it, your internship timeline, domain tasks, assessments, and project submissions will become available.
            </p>
          </div>
          <Badge className="bg-amber-500/15 text-amber-700 border border-amber-500/30 shrink-0 self-start sm:self-center">
            Pending Review
          </Badge>
        </div>
      )}

      {/* Active Tasks + Current Internship */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-xl bg-card border border-border/50 shadow-sm">
          <div className="flex items-center justify-between p-5 pb-3 border-b border-border/40">
            <div>
              <h2 className="text-base font-bold text-foreground">Domain Tasks & Projects</h2>
              <p className="text-xs text-muted-foreground">
                {currentApp ? `Active tasks for ${currentApp.domain?.title}` : "Tasks appear once Admin approves your internship"}
              </p>
            </div>
            {currentApp && (
              <Link to="/dashboard/tasks" className="text-xs text-primary font-semibold hover:underline">
                View All
              </Link>
            )}
          </div>
          <div className="p-5 space-y-3">
            {!currentApp ? (
              <div className="relative">
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-background/80 backdrop-blur-[1px] rounded-lg p-4">
                  <p className="text-sm font-semibold text-foreground mb-3 text-center">
                    {pendingApp
                      ? "Waiting for Admin approval before your domain tasks open"
                      : "Apply for an internship domain to start your timeline"}
                  </p>
                  {!pendingApp && (
                    <Button size="sm" className="rounded-lg shadow-sm" asChild>
                      <Link to="/internships">Apply for Internship</Link>
                    </Button>
                  )}
                </div>
                <div className="opacity-40 pointer-events-none space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-border/40 bg-muted/20">
                      <div className="flex items-center gap-3">
                        <div className="h-2.5 w-2.5 rounded-full bg-orange-400" />
                        <span className="text-sm font-medium text-foreground">Week {i} Milestone</span>
                      </div>
                      <Badge variant="secondary" className="text-[11px]">Locked</Badge>
                    </div>
                  ))}
                </div>
              </div>
            ) : tasks.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4 text-center">
                No tasks have been added to {currentApp.domain?.title} yet.
              </p>
            ) : (
              tasks.slice(0, 4).map((task) => {
                const sub = submissions.find((s) => s.task_id === task.id && s.application_id === currentApp.id);
                const statusLabel =
                  sub?.status === "approved"
                    ? "Approved"
                    : sub?.status === "rejected"
                      ? "Rejected"
                      : sub
                        ? "Pending"
                        : "To Do";
                return (
                  <div
                    key={task.id}
                    className="flex items-center justify-between p-3 rounded-lg border border-border/40 bg-muted/20 hover:bg-muted/50 transition-colors gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`h-2.5 w-2.5 rounded-full shrink-0 ${
                          sub?.status === "approved"
                            ? "bg-emerald-500"
                            : sub?.status === "rejected"
                              ? "bg-destructive"
                              : sub
                                ? "bg-primary animate-pulse"
                                : "bg-orange-400"
                        }`}
                      />
                      <div className="min-w-0">
                        <span className="text-sm font-medium text-foreground block truncate">{task.title}</span>
                        <span className="text-[11px] text-muted-foreground">Week {task.week_number}</span>
                      </div>
                    </div>
                    <Badge variant="secondary" className="text-[11px] shrink-0">{statusLabel}</Badge>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Current Internship Card */}
        <div className="rounded-xl bg-gradient-to-br from-primary/5 to-accent/10 border border-primary/15 shadow-sm">
          <div className="p-5 pb-3 border-b border-primary/10">
            <h2 className="text-base font-bold text-foreground">Current Internship</h2>
            <p className="text-xs text-muted-foreground">
              {currentApp?.domain?.title || pendingApp?.domain?.title || "No active internship"}
            </p>
          </div>
          <div className="p-5 space-y-5">
            {currentApp && timeline ? (
              <>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-xs font-medium text-muted-foreground">Work Completion</span>
                      <span className="text-xs font-bold text-primary">{workPct}%</span>
                    </div>
                    <Progress value={workPct} className="h-1.5" />
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-xs font-medium text-muted-foreground">Timeline Progress</span>
                      <span className="text-xs font-bold text-foreground">{timeline.timelineProgressPct}%</span>
                    </div>
                    <Progress value={timeline.timelineProgressPct} className="h-1.5" />
                  </div>
                </div>
                <div className="space-y-2.5 pt-3 border-t border-primary/10">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Duration</span>
                    <span className="font-medium text-foreground">{currentApp.domain?.duration_months || "?"} month(s)</span>
                  </div>
                  {timeline.startDate && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Start Date</span>
                      <span className="font-medium text-foreground">{timeline.startDate}</span>
                    </div>
                  )}
                  {timeline.endDate && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">End Date</span>
                      <span className="font-medium text-foreground">{timeline.endDate}</span>
                    </div>
                  )}
                </div>
                <Button className="w-full rounded-lg" asChild>
                  <Link to="/dashboard/internship">Open Domain Workspace</Link>
                </Button>
              </>
            ) : pendingApp ? (
              <div className="text-center py-6 space-y-3">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/10 text-amber-600">
                  <Clock className="h-6 w-6" />
                </div>
                <p className="text-sm font-medium text-foreground">Awaiting Admin Approval</p>
                <p className="text-xs text-muted-foreground">
                  Applied for <strong>{pendingApp.domain?.title}</strong>. Your timeline starts once approved.
                </p>
              </div>
            ) : (
              <div className="text-center py-6">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Briefcase className="h-6 w-6" />
                </div>
                <p className="text-sm text-muted-foreground mb-4">No active internship yet</p>
                <Button variant="outline" className="rounded-lg" asChild>
                  <Link to="/internships">Browse Internships</Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {currentApp && completion && (
        <CertificateReadinessCard
          completion={completion}
          hasCertificate={Boolean(currentCertificate)}
          certificateId={currentCertificate?.id}
        />
      )}
    </div>
  );
};

export default DashboardOverview;
