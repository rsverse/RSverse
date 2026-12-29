import { useCallback, useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import {
  evaluateInternshipCompletion,
  InternshipCompletionSummary,
} from "@/lib/internshipCompletion";

export type StudentDomain = {
  id: string;
  title: string;
  description: string | null;
  duration_months: number;
};

export type StudentApplication = {
  id: string;
  user_id: string;
  domain_id: string;
  status: string;
  start_date: string | null;
  end_date: string | null;
  created_at: string | null;
  domain?: StudentDomain;
};

export type StudentTask = {
  id: string;
  title: string;
  description: string | null;
  week_number: number;
  domain_id: string;
};

export type StudentSubmission = {
  id: string;
  task_id: string;
  application_id: string;
  submission_url: string;
  status: string;
  feedback: string | null;
  submitted_at: string | null;
};

export type StudentAssessment = {
  id: string;
  domain_id: string;
  title: string;
  type: string;
  duration_minutes: number;
  questions_count: number;
  is_active: boolean | null;
};

export type StudentAssessmentResult = {
  id: string;
  user_id: string;
  assessment_id: string;
  status: string;
  score: string | null;
  completed_at: string | null;
};

export type StudentCertificate = {
  id: string;
  application_id: string;
  domain_name: string;
  student_name: string;
  duration_text: string;
  issue_date: string | null;
};

export function useStudentInternship() {
  const { user } = useAuth();
  const [applications, setApplications] = useState<StudentApplication[]>([]);
  const [tasks, setTasks] = useState<StudentTask[]>([]);
  const [submissions, setSubmissions] = useState<StudentSubmission[]>([]);
  const [assessments, setAssessments] = useState<StudentAssessment[]>([]);
  const [assessmentResults, setAssessmentResults] = useState<StudentAssessmentResult[]>([]);
  const [certificates, setCertificates] = useState<StudentCertificate[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchInternshipData = useCallback(async () => {
    if (!user) {
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const { data: rawApps } = await supabase
        .from("internship_applications")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      const appsList = rawApps || [];
      const domainIds = [...new Set(appsList.map((a) => a.domain_id))];

      const domainMap: Record<string, StudentDomain> = {};
      if (domainIds.length > 0) {
        const { data: domains } = await supabase
          .from("internship_domains")
          .select("id, title, description, duration_months")
          .in("id", domainIds);
        (domains || []).forEach((d) => {
          domainMap[d.id] = d;
        });
      }

      const enrichedApps: StudentApplication[] = appsList.map((a) => ({
        ...a,
        domain: domainMap[a.domain_id],
      }));
      setApplications(enrichedApps);

      const active = enrichedApps.find((a) => a.status === "approved");
      const completed = enrichedApps.find((a) => a.status === "completed");
      const unlocked = active || completed || null;

      if (unlocked) {
        const [{ data: t }, { data: s }, { data: ass }, { data: res }, { data: certs }] =
          await Promise.all([
            supabase
              .from("internship_tasks")
              .select("*")
              .eq("domain_id", unlocked.domain_id)
              .order("week_number"),
            supabase
              .from("internship_submissions")
              .select("*")
              .eq("application_id", unlocked.id),
            supabase
              .from("internship_assessments")
              .select("*")
              .eq("domain_id", unlocked.domain_id)
              .eq("is_active", true),
            supabase
              .from("assessment_results")
              .select("*")
              .eq("user_id", user.id),
            supabase
              .from("internship_certificates")
              .select("*")
              .eq("user_id", user.id)
              .order("issue_date", { ascending: false }),
          ]);

        setTasks(t || []);
        setSubmissions(s || []);
        setAssessments(ass || []);
        setAssessmentResults(res || []);
        setCertificates(certs || []);
      } else {
        const { data: certs } = await supabase
          .from("internship_certificates")
          .select("*")
          .eq("user_id", user.id)
          .order("issue_date", { ascending: false });
        setTasks([]);
        setSubmissions([]);
        setAssessments([]);
        setAssessmentResults([]);
        setCertificates(certs || []);
      }
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchInternshipData();
  }, [fetchInternshipData]);

  const activeApp = useMemo(
    () => applications.find((a) => a.status === "approved") || null,
    [applications],
  );
  const completedApp = useMemo(
    () => (!activeApp ? applications.find((a) => a.status === "completed") || null : null),
    [applications, activeApp],
  );
  const pendingApp = useMemo(
    () => (!activeApp ? applications.find((a) => a.status === "pending") || null : null),
    [applications, activeApp],
  );
  const currentApp = activeApp || completedApp || null;

  const currentCertificate = useMemo(
    () =>
      currentApp
        ? certificates.find((c) => c.application_id === currentApp.id) || null
        : null,
    [certificates, currentApp],
  );

  const completion: InternshipCompletionSummary | null = useMemo(() => {
    if (!currentApp) return null;
    return evaluateInternshipCompletion({
      application: currentApp,
      durationMonths: currentApp.domain?.duration_months || 1,
      tasks,
      submissions,
      assessments,
      assessmentResults,
      hasCertificate: Boolean(currentCertificate),
    });
  }, [currentApp, tasks, submissions, assessments, assessmentResults, currentCertificate]);

  return {
    loading,
    applications,
    activeApp,
    completedApp,
    pendingApp,
    currentApp,
    tasks,
    submissions,
    assessments,
    assessmentResults,
    certificates,
    currentCertificate,
    completion,
    refetch: fetchInternshipData,
  };
}
