import { useStudentInternship } from "@/hooks/useStudentInternship";
import { CertificateReadinessCard } from "@/components/CertificateReadinessCard";
import { Progress } from "@/components/ui/progress";
import { Trophy, Target, Clock, Award, BarChart } from "lucide-react";

const DashboardProgress = () => {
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
        <div className="h-96 bg-card rounded-xl animate-pulse border border-border/50" />
      </div>
    );
  }

  const timeline = completion?.timeline;
  const milestones = currentApp
    ? [
        ...tasks.map((task) => {
          const sub = submissions.find((s) => s.task_id === task.id && s.application_id === currentApp.id);
          const done = sub?.status === "approved";
          const targetDate = timeline?.getWeekDeadlineYmd(task.week_number);
          return {
            title: task.title,
            desc: sub
              ? done
                ? "Task/project verified and approved."
                : sub.status === "rejected"
                  ? "Rejected. Please submit an updated link."
                  : "Submitted, waiting for review."
              : "Not yet submitted.",
            date: targetDate ? `Week ${task.week_number} (${targetDate})` : `Week ${task.week_number}`,
            done,
          };
        }),
        ...assessments.map((a) => {
          const res = assessmentResults.find((r) => r.assessment_id === a.id);
          const done = res?.status === "completed";
          return {
            title: `Assessment: ${a.title}`,
            desc: done
              ? `Passed (${res?.score || "completed"}).`
              : res?.status === "failed"
                ? `Score ${res.score || ""} is below passing grade. You can retake it.`
                : "Pending completion.",
            date: `${a.duration_minutes} mins`,
            done,
          };
        }),
        ...(timeline?.endDate
          ? [
              {
                title: "Internship Timeline & Final Certificate",
                desc: currentCertificate
                  ? "Certificate approved and issued."
                  : completion?.isEligibleForCertificate
                    ? "All tasks, assessments, and timeline completed. Ready for Admin certificate approval."
                    : `Complete domain work and reach end date (${timeline.endDate}).`,
                date: timeline.endDate,
                done: Boolean(currentCertificate),
              },
            ]
          : []),
      ]
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground font-display">Overall Progress</h1>
        <p className="text-muted-foreground text-sm">Track your domain timeline, milestones, assessments, and certificate status.</p>
      </div>

      {!currentApp ? (
        <div className="rounded-xl bg-card border border-border/50 p-12 text-center shadow-sm space-y-2">
          {pendingApp ? (
            <>
              <Clock className="h-10 w-10 text-amber-500 mx-auto mb-2" />
              <h3 className="text-lg font-bold text-foreground">Application Pending Admin Approval</h3>
              <p className="text-sm text-muted-foreground">
                Once your {pendingApp.domain?.title} application is approved, your progress timeline will start here.
              </p>
            </>
          ) : (
            <>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mx-auto mb-3">
                <BarChart className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-foreground">No Progress to Show</h3>
              <p className="text-sm text-muted-foreground">Apply and start an internship to track your progress here.</p>
            </>
          )}
        </div>
      ) : (
        <>
          {completion && (
            <CertificateReadinessCard
              completion={completion}
              hasCertificate={Boolean(currentCertificate)}
              certificateId={currentCertificate?.id}
            />
          )}

          <div className="rounded-xl bg-card border border-border/50 p-6 shadow-sm">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 text-center md:text-left">
              <div>
                <h2 className="text-lg font-bold text-foreground mb-1">{currentApp.domain?.title}</h2>
                <p className="text-sm text-muted-foreground">
                  {currentCertificate
                    ? "Your certificate has been issued."
                    : completion?.isEligibleForCertificate
                      ? "All requirements complete. Waiting for Admin certificate approval."
                      : completion && completion.overallWorkPct >= 50
                        ? "Over halfway through your domain work."
                        : "Follow your weekly schedule and complete assessments."}
                </p>
              </div>
              <div className="flex flex-col items-center justify-center h-20 w-20 rounded-full border-[3px] border-primary bg-primary/5 text-primary shrink-0">
                <span className="text-xl font-bold">{completion?.overallWorkPct ?? 0}%</span>
              </div>
            </div>

            <div className="mb-8">
              <div className="flex justify-between text-xs text-muted-foreground mb-2">
                <span>
                  {completion?.approvedTasksCount ?? 0} of {completion?.totalTasks ?? 0} tasks •{" "}
                  {completion?.passedAssessmentsCount ?? 0} of {completion?.totalAssessments ?? 0} assessments
                </span>
                <span>{completion?.overallWorkPct ?? 0}%</span>
              </div>
              <Progress value={completion?.overallWorkPct ?? 0} className="h-2" />
            </div>

            {milestones.length > 0 && (
              <div className="relative pt-4 pb-8">
                <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2" />

                {milestones.map((milestone, i) => (
                  <div key={i} className="relative flex items-start gap-4 mt-6 first:mt-0">
                    <div
                      className={`absolute left-5 md:left-1/2 w-7 h-7 rounded-full border-[3px] flex items-center justify-center -translate-x-1/2 bg-card z-10 shrink-0 ${
                        milestone.done
                          ? "border-primary text-primary"
                          : "border-muted-foreground/30 text-muted-foreground/30"
                      }`}
                    >
                      {i === milestones.length - 1 && milestone.title.includes("Certificate") ? (
                        <Award className="h-3 w-3" />
                      ) : milestone.done ? (
                        <Trophy className="h-3 w-3" />
                      ) : (
                        <Target className="h-3 w-3" />
                      )}
                    </div>

                    <div className="w-full pl-14 md:pl-0 md:grid md:grid-cols-2 md:gap-6">
                      <div className={`${i % 2 === 0 ? "md:text-right md:pr-10" : "md:col-start-2 md:pl-10"}`}>
                        <div
                          className={`rounded-lg p-4 ${
                            milestone.done
                              ? "bg-primary/5 border border-primary/10"
                              : "bg-muted/30 border border-border/40"
                          }`}
                        >
                          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block mb-1">
                            {milestone.date}
                          </span>
                          <h4
                            className={`text-sm font-bold mb-0.5 ${
                              milestone.done ? "text-foreground" : "text-muted-foreground"
                            }`}
                          >
                            {milestone.title}
                          </h4>
                          <p className="text-xs text-muted-foreground">{milestone.desc}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default DashboardProgress;
