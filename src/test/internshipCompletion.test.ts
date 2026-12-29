import { describe, it, expect } from "vitest";
import {
  buildApplicantFormDefaults,
  computeEndDateYmd,
  evaluateInternshipCompletion,
  getTimelineInfo,
  isValidProjectUrl,
  summarizeUserApplications,
} from "@/lib/internshipCompletion";

describe("isValidProjectUrl", () => {
  it("accepts valid https and domain-only URLs and normalizes them", () => {
    expect(isValidProjectUrl("https://github.com/rsverse/project")).toEqual({
      valid: true,
      normalizedUrl: "https://github.com/rsverse/project",
    });
    expect(isValidProjectUrl("github.com/rsverse/project")).toEqual({
      valid: true,
      normalizedUrl: "https://github.com/rsverse/project",
    });
  });

  it("rejects empty text, spaces, invalid hosts, and unsafe protocols", () => {
    expect(isValidProjectUrl("").valid).toBe(false);
    expect(isValidProjectUrl("not a url").valid).toBe(false);
    expect(isValidProjectUrl("hello").valid).toBe(false);
    expect(isValidProjectUrl("javascript:alert(1)").valid).toBe(false);
  });
});

describe("timeline and completion eligibility", () => {
  const baseApp = {
    id: "app-1",
    user_id: "user-1",
    domain_id: "dom-1",
    status: "approved",
    start_date: "2026-01-01",
    end_date: "2026-02-01",
  };

  const tasks = [
    { id: "t-1", domain_id: "dom-1" },
    { id: "t-2", domain_id: "dom-1" },
  ];

  const assessments = [{ id: "a-1", domain_id: "dom-1", is_active: true }];

  it("computes end date from duration months accurately", () => {
    expect(computeEndDateYmd("2026-01-15", 2)).toBe("2026-03-15");
  });

  it("blocks certificate eligibility when timeline end date has not passed yet", () => {
    const summary = evaluateInternshipCompletion({
      application: baseApp,
      durationMonths: 1,
      tasks,
      submissions: [
        { id: "s-1", task_id: "t-1", application_id: "app-1", status: "approved" },
        { id: "s-2", task_id: "t-2", application_id: "app-1", status: "approved" },
      ],
      assessments,
      assessmentResults: [
        { id: "r-1", assessment_id: "a-1", user_id: "user-1", status: "completed", score: "8/10" },
      ],
      now: new Date(2026, 0, 20), // Jan 20, 2026
    });

    expect(summary.allTasksCompleted).toBe(true);
    expect(summary.allAssessmentsPassed).toBe(true);
    expect(summary.timeline.isTimelineCompleted).toBe(false);
    expect(summary.isEligibleForCertificate).toBe(false);
    expect(summary.missingRequirements[0]).toContain("2026-02-01");
  });

  it("blocks certificate eligibility if an assessment is failed or tasks are incomplete", () => {
    const summary = evaluateInternshipCompletion({
      application: baseApp,
      durationMonths: 1,
      tasks,
      submissions: [{ id: "s-1", task_id: "t-1", application_id: "app-1", status: "approved" }],
      assessments,
      assessmentResults: [
        { id: "r-1", assessment_id: "a-1", user_id: "user-1", status: "failed", score: "2/10" },
      ],
      now: new Date(2026, 1, 5), // Feb 5, 2026
    });

    expect(summary.allTasksCompleted).toBe(false);
    expect(summary.allAssessmentsPassed).toBe(false);
    expect(summary.timeline.isTimelineCompleted).toBe(true);
    expect(summary.isEligibleForCertificate).toBe(false);
    expect(summary.missingRequirements).toHaveLength(2);
  });

  it("unlocks certificate eligibility once tasks, assessments, and timeline are all completed", () => {
    const summary = evaluateInternshipCompletion({
      application: baseApp,
      durationMonths: 1,
      tasks,
      submissions: [
        { id: "s-1", task_id: "t-1", application_id: "app-1", status: "approved" },
        { id: "s-2", task_id: "t-2", application_id: "app-1", status: "approved" },
      ],
      assessments,
      assessmentResults: [
        { id: "r-1", assessment_id: "a-1", user_id: "user-1", status: "completed", score: "9/10" },
      ],
      now: new Date(2026, 1, 1), // Feb 1, 2026 (exact end date)
    });

    expect(summary.isEligibleForCertificate).toBe(true);
    expect(summary.missingRequirements).toHaveLength(0);
    expect(summary.overallWorkPct).toBe(100);
  });

  it("blocks empty domains without tasks or assessments from premature certification", () => {
    const summary = evaluateInternshipCompletion({
      application: baseApp,
      durationMonths: 1,
      tasks: [],
      submissions: [],
      assessments: [],
      assessmentResults: [],
      now: new Date(2026, 1, 10),
    });

    expect(summary.hasCurriculum).toBe(false);
    expect(summary.isEligibleForCertificate).toBe(false);
  });

  it("computes weekly target deadlines clamped to end date", () => {
    const info = getTimelineInfo(baseApp, 1, new Date(2026, 0, 15));
    expect(info.getWeekDeadlineYmd(1)).toBe("2026-01-08");
    expect(info.getWeekDeadlineYmd(10)).toBe("2026-02-01");
  });

  it("auto-fills applicant defaults from profile and auth metadata while preserving fallback priority", () => {
    const fromProfile = buildApplicantFormDefaults(
      { full_name: "Priya Verma", email: "priya@example.com", phone: "9876543210", company: "NIT Bhopal" },
      { email: "auth@example.com", user_metadata: { full_name: "Meta Name", phone: "1111111111" } },
    );
    expect(fromProfile).toEqual({
      full_name: "Priya Verma",
      email: "priya@example.com",
      phone: "9876543210",
      college: "NIT Bhopal",
    });

    const fromMeta = buildApplicantFormDefaults(null, {
      email: "student@example.com",
      user_metadata: { full_name: "Aarav Rao", phone: "9988776655", company: "RGPV" },
    });
    expect(fromMeta).toEqual({
      full_name: "Aarav Rao",
      email: "student@example.com",
      phone: "9988776655",
      college: "RGPV",
    });
  });

  it("allows only 1 pending or approved internship at a time and unlocks next applications after completion", () => {
    expect(summarizeUserApplications([]).hasActiveInternship).toBe(false);

    const withPending = summarizeUserApplications([{ domain_id: "d1", status: "pending" }]);
    expect(withPending.hasActiveInternship).toBe(true);
    expect(withPending.activeOrPendingApp?.domain_id).toBe("d1");

    const withApproved = summarizeUserApplications([{ domain_id: "d1", status: "approved" }]);
    expect(withApproved.hasActiveInternship).toBe(true);

    const afterCompletion = summarizeUserApplications([
      { domain_id: "d1", status: "completed" },
      { domain_id: "d2", status: "rejected" },
    ]);
    expect(afterCompletion.hasActiveInternship).toBe(false);
    expect(afterCompletion.completedCount).toBe(1);

    const secondStarted = summarizeUserApplications([
      { domain_id: "d1", status: "completed" },
      { domain_id: "d3", status: "pending" },
    ]);
    expect(secondStarted.hasActiveInternship).toBe(true);
    expect(secondStarted.activeOrPendingApp?.domain_id).toBe("d3");
  });
});
