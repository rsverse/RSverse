import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, Clock, Award, AlertCircle, ArrowRight } from "lucide-react";
import type { InternshipCompletionSummary } from "@/lib/internshipCompletion";

type Props = {
  completion: InternshipCompletionSummary;
  hasCertificate: boolean;
  certificateId?: string | null;
};

export const CertificateReadinessCard = ({
  completion,
  hasCertificate,
  certificateId,
}: Props) => {
  const {
    totalTasks,
    approvedTasksCount,
    allTasksCompleted,
    totalAssessments,
    passedAssessmentsCount,
    allAssessmentsPassed,
    hasCurriculum,
    timeline,
    isEligibleForCertificate,
    missingRequirements,
  } = completion;

  const checks = [
    {
      label: "Domain Tasks & Projects",
      detail:
        totalTasks > 0
          ? `${approvedTasksCount} of ${totalTasks} approved`
          : "No tasks configured",
      done: hasCurriculum && allTasksCompleted,
      href: "/dashboard/tasks",
      actionLabel: "Open Tasks",
    },
    {
      label: "Skill Assessments",
      detail:
        totalAssessments > 0
          ? `${passedAssessmentsCount} of ${totalAssessments} passed`
          : "No assessments configured",
      done: hasCurriculum && allAssessmentsPassed,
      href: "/dashboard/assessments",
      actionLabel: "Open Assessments",
    },
    {
      label: "Internship Timeline",
      detail: timeline.endDate
        ? timeline.isTimelineCompleted
          ? `Completed (${timeline.endDate})`
          : `${timeline.daysRemaining ?? 0} day(s) remaining • ends ${timeline.endDate}`
        : "Timeline not scheduled yet",
      done: timeline.isTimelineCompleted,
      href: "/dashboard/internship",
      actionLabel: "View Timeline",
    },
  ];

  return (
    <div className="rounded-xl bg-card border border-border/60 shadow-sm overflow-hidden">
      <div className="p-5 border-b border-border/50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-foreground font-display flex items-center gap-2">
            <Award className="h-4 w-4 text-primary" />
            Completion & Certificate Eligibility
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Finish your domain tasks, pass assessments, and complete your timeline before Admin can issue your certificate.
          </p>
        </div>
        {hasCertificate ? (
          <Badge className="bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 self-start sm:self-center">
            Certificate Issued
          </Badge>
        ) : isEligibleForCertificate ? (
          <Badge className="bg-primary/10 text-primary border border-primary/20 self-start sm:self-center">
            Ready for Admin Approval
          </Badge>
        ) : (
          <Badge variant="secondary" className="self-start sm:self-center">
            In Progress ({completion.overallWorkPct}%)
          </Badge>
        )}
      </div>

      <div className="p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {checks.map((item) => (
            <div
              key={item.label}
              className={`rounded-xl border p-3.5 flex flex-col justify-between gap-2 ${
                item.done
                  ? "border-emerald-500/30 bg-emerald-500/5"
                  : "border-border/60 bg-muted/20"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-foreground">{item.label}</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">{item.detail}</p>
                </div>
                {item.done ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <Clock className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                )}
              </div>
              {!item.done && (
                <Link
                  to={item.href}
                  className="text-[11px] font-semibold text-primary hover:underline inline-flex items-center gap-1"
                >
                  {item.actionLabel} <ArrowRight className="h-3 w-3" />
                </Link>
              )}
            </div>
          ))}
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Timeline Progress</span>
            <span>{timeline.timelineProgressPct}%</span>
          </div>
          <Progress value={timeline.timelineProgressPct} className="h-1.5" />
        </div>

        {hasCertificate && certificateId ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-3.5">
            <div className="flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-300 font-medium">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              Your internship certificate has been approved and issued.
            </div>
            <Button size="sm" asChild className="rounded-lg text-xs shrink-0">
              <Link to={`/certificate/${certificateId}`}>View & Download</Link>
            </Button>
          </div>
        ) : isEligibleForCertificate ? (
          <div className="flex items-center gap-2.5 rounded-xl bg-primary/10 border border-primary/20 p-3.5 text-xs text-primary font-medium">
            <Clock className="h-4 w-4 shrink-0" />
            All domain requirements and timeline checks are complete. Your certificate is queued for Admin final approval.
          </div>
        ) : (
          <div className="flex items-start gap-2 rounded-xl bg-muted/40 border border-border/50 p-3 text-xs text-muted-foreground">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-amber-500" />
            <span>
              Still required before certificate approval: {missingRequirements.join(" • ")}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
