export type CompletionTask = {
  id: string;
  domain_id: string;
};

export type CompletionSubmission = {
  id: string;
  task_id: string;
  application_id: string;
  status: string;
};

export type CompletionAssessment = {
  id: string;
  domain_id: string;
  is_active?: boolean | null;
};

export type CompletionAssessmentResult = {
  id: string;
  assessment_id: string;
  user_id?: string;
  status: string;
  score: string | null;
};

export type CompletionApplication = {
  id: string;
  user_id?: string;
  domain_id: string;
  status: string;
  start_date: string | null;
  end_date: string | null;
};

export const PASSING_ASSESSMENT_PERCENT = 50;

export function formatYmd(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function parseYmd(ymd: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(ymd.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const date = new Date(year, month, day);
  if (date.getFullYear() !== year || date.getMonth() !== month || date.getDate() !== day) {
    return null;
  }
  return date;
}

export function getTodayYmd(now: Date = new Date()): string {
  return formatYmd(now);
}

export function computeEndDateYmd(startDateYmd: string, durationMonths: number): string | null {
  const start = parseYmd(startDateYmd);
  if (!start) return null;
  const months = Math.max(1, Number(durationMonths) || 1);
  const end = new Date(start.getFullYear(), start.getMonth() + months, start.getDate());
  return formatYmd(end);
}

export function isValidProjectUrl(rawUrl: string): {
  valid: boolean;
  normalizedUrl?: string;
  error?: string;
} {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { valid: false, error: "Please enter a project or repository URL." };
  }
  if (/\s/.test(trimmed)) {
    return { valid: false, error: "URL cannot contain spaces." };
  }

  // Reject explicit unsafe or non-web schemes before normalizing.
  const schemeMatch = /^([a-zA-Z][a-zA-Z0-9+.-]*):/.exec(trimmed);
  if (schemeMatch && !/^https?$/i.test(schemeMatch[1])) {
    return { valid: false, error: "Only http:// or https:// links are allowed." };
  }

  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return { valid: false, error: "Only http:// or https:// links are allowed." };
    }

    const host = parsed.hostname;
    const labels = host.split(".");
    const hasValidDomain =
      labels.length >= 2 &&
      labels.every((label) => label.length > 0) &&
      labels[labels.length - 1].length >= 2;

    if (!hasValidDomain) {
      return { valid: false, error: "Enter a valid web URL (e.g. https://github.com/user/repo)." };
    }

    return { valid: true, normalizedUrl: parsed.toString() };
  } catch {
    return { valid: false, error: "Enter a valid web URL (e.g. https://github.com/user/repo)." };
  }
}

export function parseScorePercent(score: string | null): number | null {
  if (!score) return null;
  const match = /^(\d+)\s*\/\s*(\d+)$/.exec(score.trim());
  if (!match) return null;
  const correct = Number(match[1]);
  const total = Number(match[2]);
  if (!total) return 0;
  return Math.round((correct / total) * 100);
}

export function getTimelineInfo(
  app: Pick<CompletionApplication, "start_date" | "end_date">,
  durationMonths: number = 1,
  now: Date = new Date(),
) {
  const todayYmd = getTodayYmd(now);
  const startDate = app.start_date ? app.start_date.slice(0, 10) : null;
  const endDate = app.end_date
    ? app.end_date.slice(0, 10)
    : startDate
      ? computeEndDateYmd(startDate, durationMonths)
      : null;

  const startParsed = startDate ? parseYmd(startDate) : null;
  const endParsed = endDate ? parseYmd(endDate) : null;
  const todayParsed = parseYmd(todayYmd)!;

  let totalDays = 0;
  let elapsedDays = 0;
  let daysRemaining: number | null = null;
  let timelineProgressPct = 0;

  if (startParsed && endParsed) {
    const msPerDay = 1000 * 60 * 60 * 24;
    totalDays = Math.max(1, Math.round((endParsed.getTime() - startParsed.getTime()) / msPerDay));
    elapsedDays = Math.max(0, Math.round((todayParsed.getTime() - startParsed.getTime()) / msPerDay));
    daysRemaining = Math.round((endParsed.getTime() - todayParsed.getTime()) / msPerDay);
    timelineProgressPct = Math.min(100, Math.max(0, Math.round((elapsedDays / totalDays) * 100)));
  } else if (endParsed) {
    const msPerDay = 1000 * 60 * 60 * 24;
    daysRemaining = Math.round((endParsed.getTime() - todayParsed.getTime()) / msPerDay);
    timelineProgressPct = daysRemaining <= 0 ? 100 : 0;
  }

  const isTimelineCompleted = Boolean(endDate && todayYmd >= endDate);

  const getWeekDeadlineYmd = (weekNumber: number): string | null => {
    if (!startParsed) return null;
    const due = new Date(startParsed.getFullYear(), startParsed.getMonth(), startParsed.getDate() + weekNumber * 7);
    const dueYmd = formatYmd(due);
    if (endDate && dueYmd > endDate) return endDate;
    return dueYmd;
  };

  return {
    startDate,
    endDate,
    todayYmd,
    totalDays,
    elapsedDays,
    daysRemaining,
    timelineProgressPct,
    isTimelineCompleted,
    getWeekDeadlineYmd,
  };
}

export type InternshipCompletionSummary = {
  totalTasks: number;
  approvedTasksCount: number;
  pendingTasksCount: number;
  rejectedTasksCount: number;
  allTasksCompleted: boolean;
  totalAssessments: number;
  passedAssessmentsCount: number;
  allAssessmentsPassed: boolean;
  hasCurriculum: boolean;
  overallWorkPct: number;
  timeline: ReturnType<typeof getTimelineInfo>;
  isEligibleForCertificate: boolean;
  hasCertificate: boolean;
  missingRequirements: string[];
};

export function evaluateInternshipCompletion(params: {
  application: CompletionApplication;
  durationMonths?: number;
  tasks: CompletionTask[];
  submissions: CompletionSubmission[];
  assessments: CompletionAssessment[];
  assessmentResults: CompletionAssessmentResult[];
  hasCertificate?: boolean;
  now?: Date;
}): InternshipCompletionSummary {
  const {
    application,
    durationMonths = 1,
    tasks,
    submissions,
    assessments,
    assessmentResults,
    hasCertificate = false,
    now = new Date(),
  } = params;

  const domainTasks = tasks.filter((t) => t.domain_id === application.domain_id);
  const appSubs = submissions.filter((s) => s.application_id === application.id);

  let approvedTasksCount = 0;
  let pendingTasksCount = 0;
  let rejectedTasksCount = 0;

  for (const task of domainTasks) {
    const sub = appSubs.find((s) => s.task_id === task.id);
    if (sub?.status === "approved") approvedTasksCount++;
    else if (sub?.status === "pending") pendingTasksCount++;
    else if (sub?.status === "rejected") rejectedTasksCount++;
  }

  const totalTasks = domainTasks.length;
  const allTasksCompleted = totalTasks === 0 || approvedTasksCount >= totalTasks;

  const activeAssessments = assessments.filter(
    (a) => a.domain_id === application.domain_id && a.is_active !== false,
  );
  const userResults = application.user_id
    ? assessmentResults.filter((r) => !r.user_id || r.user_id === application.user_id)
    : assessmentResults;

  let passedAssessmentsCount = 0;
  for (const assessment of activeAssessments) {
    const res = userResults.find((r) => r.assessment_id === assessment.id);
    if (res?.status === "completed") {
      passedAssessmentsCount++;
    }
  }

  const totalAssessments = activeAssessments.length;
  const allAssessmentsPassed = totalAssessments === 0 || passedAssessmentsCount >= totalAssessments;

  const timeline = getTimelineInfo(application, durationMonths, now);
  const hasCurriculum = totalTasks > 0 || totalAssessments > 0;

  const totalWorkItems = totalTasks + totalAssessments;
  const completedWorkItems = approvedTasksCount + passedAssessmentsCount;
  const overallWorkPct =
    totalWorkItems > 0
      ? Math.round((completedWorkItems / totalWorkItems) * 100)
      : timeline.timelineProgressPct;

  const missingRequirements: string[] = [];
  if (!hasCurriculum) {
    missingRequirements.push("No tasks or assessments configured in this domain yet");
  }
  if (!allTasksCompleted) {
    const remaining = totalTasks - approvedTasksCount;
    missingRequirements.push(`${remaining} task(s) remaining`);
  }
  if (!allAssessmentsPassed) {
    const remaining = totalAssessments - passedAssessmentsCount;
    missingRequirements.push(`${remaining} assessment(s) not passed`);
  }
  if (!timeline.isTimelineCompleted) {
    if (timeline.endDate && timeline.daysRemaining !== null) {
      missingRequirements.push(
        `Timeline ends ${timeline.endDate} (${timeline.daysRemaining} day(s) left)`,
      );
    } else {
      missingRequirements.push("Internship timeline end date not set");
    }
  }

  const isStatusAllowed = application.status === "approved" || application.status === "completed";
  const isEligibleForCertificate =
    isStatusAllowed &&
    hasCurriculum &&
    allTasksCompleted &&
    allAssessmentsPassed &&
    timeline.isTimelineCompleted;

  return {
    totalTasks,
    approvedTasksCount,
    pendingTasksCount,
    rejectedTasksCount,
    allTasksCompleted,
    totalAssessments,
    passedAssessmentsCount,
    allAssessmentsPassed,
    hasCurriculum,
    overallWorkPct,
    timeline,
    isEligibleForCertificate,
    hasCertificate,
    missingRequirements,
  };
}

export type ApplicantFormDefaults = {
  full_name: string;
  email: string;
  phone: string;
  college: string;
};

export function buildApplicantFormDefaults(
  profile?: {
    full_name?: string | null;
    email?: string | null;
    phone?: string | null;
    company?: string | null;
  } | null,
  authUser?: {
    email?: string | null;
    phone?: string | null;
    user_metadata?: Record<string, unknown> | null;
  } | null,
): ApplicantFormDefaults {
  const meta = authUser?.user_metadata || {};
  const metaName = typeof meta.full_name === "string" ? meta.full_name : "";
  const metaPhone = typeof meta.phone === "string" ? meta.phone : "";
  const metaCompany = typeof meta.company === "string" ? meta.company : "";

  return {
    full_name: (profile?.full_name || metaName || "").trim(),
    email: (profile?.email || authUser?.email || "").trim(),
    phone: (profile?.phone || metaPhone || authUser?.phone || "").trim(),
    college: (profile?.company || metaCompany || "").trim(),
  };
}

export function summarizeUserApplications<T extends { status: string; domain_id: string }>(
  apps: T[],
): {
  activeOrPendingApp: T | null;
  hasActiveInternship: boolean;
  completedCount: number;
} {
  const approved = apps.find((a) => a.status === "approved") || null;
  const pending = apps.find((a) => a.status === "pending") || null;
  const activeOrPendingApp = approved || pending || null;
  const completedCount = apps.filter((a) => a.status === "completed").length;

  return {
    activeOrPendingApp,
    hasActiveInternship: Boolean(activeOrPendingApp),
    completedCount,
  };
}
