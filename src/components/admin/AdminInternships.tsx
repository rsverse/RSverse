import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/hooks/use-toast";
import {
  Plus, Trash2, Check, X, Award, Search, Clock, BookOpen,
  Users, FileText, GraduationCap, ExternalLink,
  ToggleLeft, ToggleRight, Loader2, Pencil, Lock, RefreshCw
} from "lucide-react";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  computeEndDateYmd,
  evaluateInternshipCompletion,
  getTodayYmd,
} from "@/lib/internshipCompletion";
import {
  CS_IT_CATEGORIES,
  CS_IT_DOMAIN_CATALOG,
  getCategoryMeta,
  getDomainCategory,
  getUnseededCatalogEntries,
  syncCsItCatalog,
} from "@/lib/domainCatalog";
import {
  AdminApplication,
  AdminAssessment,
  AdminCertificate,
  AdminDomain,
  AdminProfileSummary,
  AdminQuestion,
  AdminSubmission,
  AdminTask,
  ApplicationFormDialog,
  AssessmentFormDialog,
  CertificateFormDialog,
  DomainFormDialog,
  QuestionFormDialog,
  SubmissionFormDialog,
  TaskFormDialog,
} from "./AdminInternshipDialogs";

type AssessmentResultRow = {
  id: string;
  user_id: string;
  assessment_id: string;
  status: string;
  score: string | null;
};

const statusStyles: Record<string, string> = {
  pending: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  approved: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  rejected: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
  completed: "bg-primary/10 text-primary border-primary/20",
};

const AdminInternships = () => {
  const [domains, setDomains] = useState<AdminDomain[]>([]);
  const [tasks, setTasks] = useState<AdminTask[]>([]);
  const [assessments, setAssessments] = useState<AdminAssessment[]>([]);
  const [questions, setQuestions] = useState<AdminQuestion[]>([]);
  const [profilesList, setProfilesList] = useState<AdminProfileSummary[]>([]);
  const [applications, setApplications] = useState<AdminApplication[]>([]);
  const [submissions, setSubmissions] = useState<AdminSubmission[]>([]);
  const [certificates, setCertificates] = useState<AdminCertificate[]>([]);
  const [assessmentResults, setAssessmentResults] = useState<AssessmentResultRow[]>([]);

  const [newQuestion, setNewQuestion] = useState({
    assessment_id: "",
    question_text: "",
    option_a: "",
    option_b: "",
    option_c: "",
    option_d: "",
    correct_option: "a",
  });
  const [questionsDialogOpen, setQuestionsDialogOpen] = useState<string | null>(null);
  const [addQuestionOpen, setAddQuestionOpen] = useState(false);
  const [feedbackMap, setFeedbackMap] = useState<Record<string, string>>({});
  const [dataLoading, setDataLoading] = useState(true);

  // Unified CRUD dialog state
  const [domainModalOpen, setDomainModalOpen] = useState(false);
  const [editingDomain, setEditingDomain] = useState<AdminDomain | null>(null);

  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<AdminTask | null>(null);
  const [defaultTaskDomainId, setDefaultTaskDomainId] = useState<string>("");

  const [assessmentModalOpen, setAssessmentModalOpen] = useState(false);
  const [editingAssessment, setEditingAssessment] = useState<AdminAssessment | null>(null);

  const [questionModalOpen, setQuestionModalOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<AdminQuestion | null>(null);

  const [appModalOpen, setAppModalOpen] = useState(false);
  const [editingApp, setEditingApp] = useState<AdminApplication | null>(null);

  const [subModalOpen, setSubModalOpen] = useState(false);
  const [editingSub, setEditingSub] = useState<AdminSubmission | null>(null);

  const [certModalOpen, setCertModalOpen] = useState(false);
  const [editingCert, setEditingCert] = useState<AdminCertificate | null>(null);

  // Filters across tabs
  const [domainSearch, setDomainSearch] = useState("");
  const [domainCategoryFilter, setDomainCategoryFilter] = useState("all");
  const [syncingCatalog, setSyncingCatalog] = useState(false);

  const [taskDomainFilter, setTaskDomainFilter] = useState("all");
  const [taskSearch, setTaskSearch] = useState("");

  const [assessDomainFilter, setAssessDomainFilter] = useState("all");
  const [assessSearch, setAssessSearch] = useState("");

  const [appSearch, setAppSearch] = useState("");
  const [appStatusFilter, setAppStatusFilter] = useState("all");
  const [appSort, setAppSort] = useState("date_desc");

  const [subStatusFilter, setSubStatusFilter] = useState("all");
  const [subSearch, setSubSearch] = useState("");

  const [certSearch, setCertSearch] = useState("");
  const [rlsWarning, setRlsWarning] = useState<string | null>(null);

  const reportDbError = (error: { message: string; code?: string }) => {
    const isRls = error.code === "42501" || error.message.toLowerCase().includes("row-level security");
    if (isRls) {
      setRlsWarning(error.message);
      toast({
        title: "Supabase RLS Policy Update Needed",
        description:
          "Run supabase/fix_internship_rls_policies.sql in your Supabase SQL Editor to grant full Admin CRUD permissions.",
        variant: "destructive",
      });
    } else {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    setDataLoading(true);
    const [
      { data: d },
      { data: t },
      { data: a },
      { data: s },
      { data: c },
      { data: ass },
      { data: qs },
      { data: ar },
      { data: profs },
    ] = await Promise.all([
      supabase.from("internship_domains").select("*").order("created_at", { ascending: false }),
      supabase.from("internship_tasks").select("*").order("week_number"),
      supabase.from("internship_applications").select("*").order("created_at", { ascending: false }),
      supabase.from("internship_submissions").select("*"),
      supabase.from("internship_certificates").select("*").order("issue_date", { ascending: false }),
      supabase.from("internship_assessments").select("*").order("created_at", { ascending: false }),
      supabase.from("assessment_questions").select("*").order("order_number"),
      supabase.from("assessment_results").select("id, user_id, assessment_id, status, score"),
      supabase.from("profiles").select("user_id, full_name, email").order("full_name"),
    ]);

    setDomains(d || []);
    setTasks(t || []);
    setCertificates(c || []);
    setAssessments(ass || []);
    setQuestions(qs || []);
    setAssessmentResults(ar || []);
    setProfilesList(profs || []);

    const profileMap: Record<string, { full_name: string | null; email: string | null }> = {};
    (profs || []).forEach((p) => {
      profileMap[p.user_id] = { full_name: p.full_name, email: p.email };
    });

    const domainMap: Record<string, { title: string; duration_months: number }> = {};
    (d || []).forEach((x) => {
      domainMap[x.id] = { title: x.title, duration_months: x.duration_months };
    });

    const enrichedApps = (a || []).map((x) => ({
      ...x,
      profile: profileMap[x.user_id],
      domain: domainMap[x.domain_id],
    }));
    setApplications(enrichedApps);

    const appProfileMap: Record<string, { full_name: string | null; email: string | null }> = {};
    enrichedApps.forEach((ea) => {
      appProfileMap[ea.id] = ea.profile || { full_name: null, email: null };
    });

    const taskMap: Record<string, { title: string; week_number: number }> = {};
    (t || []).forEach((tk) => {
      taskMap[tk.id] = { title: tk.title, week_number: tk.week_number };
    });
    setSubmissions(
      (s || []).map((sub) => ({
        ...sub,
        task: taskMap[sub.task_id],
        appProfile: appProfileMap[sub.application_id],
      }))
    );
    setDataLoading(false);
  };

  // ── Domain CRUD ──
  const saveDomain = async (values: {
    title: string;
    description: string;
    duration_months: number;
    is_active: boolean;
  }) => {
    const payload = {
      title: values.title,
      description: values.description || null,
      duration_months: values.duration_months,
      is_active: values.is_active,
    };
    const { error } = editingDomain
      ? await supabase.from("internship_domains").update(payload).eq("id", editingDomain.id)
      : await supabase.from("internship_domains").insert(payload);

    if (error) {
      reportDbError(error);
    } else {
      toast({ title: editingDomain ? "Domain updated" : "Domain created" });
      setDomainModalOpen(false);
      setEditingDomain(null);
      await fetchAll();
    }
  };

  const deleteDomain = async (id: string) => {
    if (!window.confirm("Delete this domain and its associated tasks and assessments?")) return;
    const { error } = await supabase.from("internship_domains").delete().eq("id", id);
    if (error) reportDbError(error);
    else {
      toast({ title: "Domain deleted" });
      fetchAll();
    }
  };

  const toggleDomainActive = async (id: string, active: boolean) => {
    const { error } = await supabase.from("internship_domains").update({ is_active: active }).eq("id", id);
    if (error) toast({ title: "Error", description: error.message, variant: "destructive" });
    else fetchAll();
  };

  const handleSyncCatalog = async () => {
    if (syncingCatalog) return;
    setSyncingCatalog(true);
    const result = await syncCsItCatalog(supabase, domains, tasks, assessments, questions);
    if (result.error) {
      toast({ title: "Catalog sync failed", description: result.error, variant: "destructive" });
    } else {
      toast({
        title: "CS & IT Catalog Synced",
        description: `Added ${result.addedDomains} domain(s), ${result.addedTasks} task(s), ${result.addedAssessments} quiz(zes), and ${result.addedQuestions} question(s).`,
      });
      await fetchAll();
    }
    setSyncingCatalog(false);
  };

  // ── Task CRUD ──
  const saveTask = async (values: {
    domain_id: string;
    title: string;
    description: string;
    week_number: number;
  }) => {
    const payload = {
      domain_id: values.domain_id,
      title: values.title,
      description: values.description || null,
      week_number: values.week_number,
    };
    const { error } = editingTask
      ? await supabase.from("internship_tasks").update(payload).eq("id", editingTask.id)
      : await supabase.from("internship_tasks").insert(payload);

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: editingTask ? "Task updated" : "Task created" });
      setTaskModalOpen(false);
      setEditingTask(null);
      await fetchAll();
    }
  };

  const deleteTask = async (id: string) => {
    if (!window.confirm("Delete this weekly task?")) return;
    const { error } = await supabase.from("internship_tasks").delete().eq("id", id);
    if (error) toast({ title: "Error", description: error.message, variant: "destructive" });
    else {
      toast({ title: "Task deleted" });
      fetchAll();
    }
  };

  // ── Assessment & Question CRUD ──
  const saveAssessment = async (values: {
    domain_id: string;
    title: string;
    type: string;
    duration_minutes: number;
    questions_count: number;
    is_active: boolean;
  }) => {
    const { error } = editingAssessment
      ? await supabase.from("internship_assessments").update(values).eq("id", editingAssessment.id)
      : await supabase.from("internship_assessments").insert(values);

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: editingAssessment ? "Assessment updated" : "Assessment created" });
      setAssessmentModalOpen(false);
      setEditingAssessment(null);
      await fetchAll();
    }
  };

  const deleteAssessment = async (id: string) => {
    if (!window.confirm("Delete this assessment and all its questions?")) return;
    const { error } = await supabase.from("internship_assessments").delete().eq("id", id);
    if (error) toast({ title: "Error", description: error.message, variant: "destructive" });
    else {
      toast({ title: "Assessment deleted" });
      fetchAll();
    }
  };

  const toggleAssessmentActive = async (id: string, active: boolean) => {
    const { error } = await supabase.from("internship_assessments").update({ is_active: active }).eq("id", id);
    if (error) toast({ title: "Error", description: error.message, variant: "destructive" });
    else fetchAll();
  };

  const createQuestion = async () => {
    if (
      !newQuestion.assessment_id ||
      !newQuestion.question_text ||
      !newQuestion.option_a ||
      !newQuestion.option_b ||
      !newQuestion.option_c ||
      !newQuestion.option_d
    ) {
      return;
    }
    const assessmentQs = questions.filter((q) => q.assessment_id === newQuestion.assessment_id);
    const { error } = await supabase.from("assessment_questions").insert({
      assessment_id: newQuestion.assessment_id,
      question_text: newQuestion.question_text,
      option_a: newQuestion.option_a,
      option_b: newQuestion.option_b,
      option_c: newQuestion.option_c,
      option_d: newQuestion.option_d,
      correct_option: newQuestion.correct_option,
      order_number: assessmentQs.length + 1,
    });
    if (error) toast({ title: "Error", description: error.message, variant: "destructive" });
    else {
      toast({ title: "Question added" });
      setNewQuestion({
        assessment_id: newQuestion.assessment_id,
        question_text: "",
        option_a: "",
        option_b: "",
        option_c: "",
        option_d: "",
        correct_option: "a",
      });
      setAddQuestionOpen(false);
      fetchAll();
    }
  };

  const updateQuestion = async (values: {
    question_text: string;
    option_a: string;
    option_b: string;
    option_c: string;
    option_d: string;
    correct_option: string;
    order_number: number;
  }) => {
    if (!editingQuestion) return;
    const { error } = await supabase
      .from("assessment_questions")
      .update(values)
      .eq("id", editingQuestion.id);

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Question updated" });
      setQuestionModalOpen(false);
      setEditingQuestion(null);
      await fetchAll();
    }
  };

  const deleteQuestion = async (id: string) => {
    if (!window.confirm("Delete this question?")) return;
    const { error } = await supabase.from("assessment_questions").delete().eq("id", id);
    if (error) toast({ title: "Error", description: error.message, variant: "destructive" });
    else {
      toast({ title: "Question deleted" });
      fetchAll();
    }
  };

  // ── Application CRUD ──
  const saveApplication = async (values: {
    user_id: string;
    domain_id: string;
    status: string;
    start_date: string | null;
    end_date: string | null;
  }) => {
    if (values.status === "pending" || values.status === "approved") {
      const targetUserId = editingApp ? editingApp.user_id : values.user_id;
      const conflictingApp = applications.find(
        (a) =>
          a.user_id === targetUserId &&
          a.id !== editingApp?.id &&
          (a.status === "pending" || a.status === "approved"),
      );
      if (conflictingApp) {
        toast({
          title: "One Active Internship Limit",
          description: `This student already has a ${conflictingApp.status} application (${conflictingApp.domain?.title || "another domain"}). Mark it completed or rejected first.`,
          variant: "destructive",
        });
        return;
      }
    }

    const { error } = editingApp
      ? await supabase
          .from("internship_applications")
          .update({
            domain_id: values.domain_id,
            status: values.status,
            start_date: values.start_date,
            end_date: values.end_date,
          })
          .eq("id", editingApp.id)
      : await supabase.from("internship_applications").insert(values);

    if (error) {
      reportDbError(error);
    } else {
      toast({ title: editingApp ? "Application updated" : "Application created" });
      setAppModalOpen(false);
      setEditingApp(null);
      await fetchAll();
    }
  };

  const deleteApplication = async (id: string) => {
    if (!window.confirm("Delete this internship application? Related submissions or certificates may also be removed.")) {
      return;
    }
    const { error } = await supabase.from("internship_applications").delete().eq("id", id);
    if (error) toast({ title: "Error", description: error.message, variant: "destructive" });
    else {
      toast({ title: "Application deleted" });
      fetchAll();
    }
  };

  const getAppCompletion = (app: AdminApplication) => {
    const existingCert = certificates.find((c) => c.application_id === app.id);
    return evaluateInternshipCompletion({
      application: app,
      durationMonths: app.domain?.duration_months || 1,
      tasks,
      submissions,
      assessments,
      assessmentResults,
      hasCertificate: Boolean(existingCert),
    });
  };

  const updateAppStatus = async (id: string, status: string) => {
    const app = applications.find((a) => a.id === id);
    if ((status === "approved" || status === "pending") && app) {
      const conflictingApp = applications.find(
        (a) =>
          a.user_id === app.user_id &&
          a.id !== app.id &&
          (a.status === "pending" || a.status === "approved"),
      );
      if (conflictingApp) {
        toast({
          title: "One Active Internship Limit",
          description: `Student already has a ${conflictingApp.status} internship (${conflictingApp.domain?.title || "another domain"}). Complete it before approving a new one.`,
          variant: "destructive",
        });
        return;
      }
    }
    const updates: Record<string, unknown> = { status };
    if (status === "approved" && app) {
      const startDate = getTodayYmd();
      const endDate = computeEndDateYmd(startDate, app.domain?.duration_months || 1);
      updates.start_date = startDate;
      if (endDate) updates.end_date = endDate;
    }
    const { error } = await supabase.from("internship_applications").update(updates).eq("id", id);
    if (error) toast({ title: "Error", description: error.message, variant: "destructive" });
    else {
      toast({ title: `Application ${status}` });
      fetchAll();
    }
  };

  // ── Submission CRUD ──
  const saveSubmission = async (values: {
    application_id: string;
    task_id: string;
    submission_url: string;
    status: string;
    feedback: string | null;
  }) => {
    const { error } = editingSub
      ? await supabase
          .from("internship_submissions")
          .update({
            task_id: values.task_id,
            submission_url: values.submission_url,
            status: values.status,
            feedback: values.feedback,
          })
          .eq("id", editingSub.id)
      : await supabase.from("internship_submissions").insert({
          ...values,
          submitted_at: new Date().toISOString(),
        });

    if (error) {
      reportDbError(error);
    } else {
      toast({ title: editingSub ? "Submission updated" : "Submission created" });
      setSubModalOpen(false);
      setEditingSub(null);
      await fetchAll();
    }
  };

  const deleteSubmission = async (id: string) => {
    if (!window.confirm("Delete this task submission?")) return;
    const { error } = await supabase.from("internship_submissions").delete().eq("id", id);
    if (error) reportDbError(error);
    else {
      toast({ title: "Submission deleted" });
      fetchAll();
    }
  };

  const updateSubmission = async (id: string, status: string) => {
    const feedback = feedbackMap[id] || null;
    const { error } = await supabase.from("internship_submissions").update({ status, feedback }).eq("id", id);
    if (error) toast({ title: "Error", description: error.message, variant: "destructive" });
    else {
      toast({ title: `Submission ${status}` });
      fetchAll();
    }
  };

  // ── Certificate CRUD ──
  const saveCertificate = async (values: {
    application_id: string;
    domain_id: string;
    user_id: string;
    student_name: string;
    domain_name: string;
    duration_text: string;
    issue_date: string | null;
  }) => {
    if (editingCert) {
      const { error } = await supabase
        .from("internship_certificates")
        .update({
          student_name: values.student_name,
          domain_name: values.domain_name,
          duration_text: values.duration_text,
          issue_date: values.issue_date,
        })
        .eq("id", editingCert.id);

      if (error) {
        reportDbError(error);
      } else {
        toast({ title: "Certificate updated" });
        setCertModalOpen(false);
        setEditingCert(null);
        await fetchAll();
      }
    } else {
      let targetAppId = values.application_id;
      if (!targetAppId) {
        const issueDay = values.issue_date || getTodayYmd();
        const { data: createdApp, error: appErr } = await supabase
          .from("internship_applications")
          .insert({
            user_id: values.user_id,
            domain_id: values.domain_id,
            status: "completed",
            start_date: issueDay,
            end_date: issueDay,
          })
          .select("id")
          .single();

        if (appErr || !createdApp) {
          reportDbError(appErr || { message: "Could not create completed internship application record." });
          return;
        }
        targetAppId = createdApp.id;
      }

      const { error } = await supabase.from("internship_certificates").insert({
        application_id: targetAppId,
        user_id: values.user_id,
        student_name: values.student_name,
        domain_name: values.domain_name,
        duration_text: values.duration_text,
        issue_date: values.issue_date || new Date().toISOString(),
      });
      if (error) {
        reportDbError(error);
      } else {
        await supabase.from("internship_applications").update({ status: "completed" }).eq("id", targetAppId);
        toast({ title: "Certificate issued" });
        setCertModalOpen(false);
        await fetchAll();
      }
    }
  };

  const deleteCertificate = async (cert: AdminCertificate) => {
    if (!window.confirm(`Delete certificate for ${cert.student_name}?`)) return;
    const { error } = await supabase.from("internship_certificates").delete().eq("id", cert.id);
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Certificate deleted" });
      fetchAll();
    }
  };

  const generateCertificate = async (app: AdminApplication) => {
    const profile = app.profile;
    const domain = app.domain;
    if (!profile || !domain) return;

    const existingCert = certificates.find((c) => c.application_id === app.id);
    if (existingCert) {
      await supabase.from("internship_applications").update({ status: "completed" }).eq("id", app.id);
      toast({ title: "Certificate already issued", description: "Marked internship as completed." });
      fetchAll();
      return;
    }

    const completion = getAppCompletion(app);
    if (!completion.isEligibleForCertificate) {
      toast({
        title: "Certificate locked until internship completion",
        description: completion.missingRequirements.join(" • "),
        variant: "destructive",
      });
      return;
    }

    const { error } = await supabase.from("internship_certificates").insert({
      application_id: app.id,
      user_id: app.user_id,
      student_name: profile.full_name || profile.email || "Student",
      domain_name: domain.title,
      duration_text: `${domain.duration_months} month(s)`,
    });
    if (error) toast({ title: "Error", description: error.message, variant: "destructive" });
    else {
      await supabase.from("internship_applications").update({ status: "completed" }).eq("id", app.id);
      toast({ title: "Certificate approved and issued!" });
      fetchAll();
    }
  };

  const filteredApps = applications
    .filter((a) => {
      const q = appSearch.toLowerCase();
      const matchSearch =
        !q ||
        (a.profile?.full_name || "").toLowerCase().includes(q) ||
        (a.profile?.email || "").toLowerCase().includes(q) ||
        (a.domain?.title || "").toLowerCase().includes(q);
      if (!matchSearch) return false;
      if (appStatusFilter === "ready") {
        const comp = getAppCompletion(a);
        return a.status === "approved" && comp.isEligibleForCertificate && !comp.hasCertificate;
      }
      return appStatusFilter === "all" || a.status === appStatusFilter;
    })
    .sort((a, b) => {
      if (appSort === "date_desc") return new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime();
      if (appSort === "date_asc") return new Date(a.created_at || 0).getTime() - new Date(b.created_at || 0).getTime();
      const nameA = a.profile?.full_name || a.profile?.email || "";
      const nameB = b.profile?.full_name || b.profile?.email || "";
      if (appSort === "name_asc") return nameA.localeCompare(nameB);
      if (appSort === "name_desc") return nameB.localeCompare(nameA);
      const roleA = a.domain?.title || "";
      const roleB = b.domain?.title || "";
      if (appSort === "role_asc") return roleA.localeCompare(roleB);
      if (appSort === "role_desc") return roleB.localeCompare(roleA);
      return 0;
    });

  const filteredSubs = submissions.filter((s) => {
    if (subStatusFilter !== "all" && s.status !== subStatusFilter) return false;
    const q = subSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      (s.appProfile?.full_name || "").toLowerCase().includes(q) ||
      (s.appProfile?.email || "").toLowerCase().includes(q) ||
      (s.task?.title || "").toLowerCase().includes(q) ||
      s.submission_url.toLowerCase().includes(q)
    );
  });

  const filteredCerts = certificates.filter((c) => {
    const q = certSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      c.student_name.toLowerCase().includes(q) ||
      c.domain_name.toLowerCase().includes(q) ||
      c.id.toLowerCase().includes(q)
    );
  });

  const appsWithoutCert = applications.filter(
    (app) => !certificates.some((c) => c.application_id === app.id)
  );

  // Stats
  const pendingApps = applications.filter((a) => a.status === "pending").length;
  const approvedApps = applications.filter((a) => a.status === "approved").length;
  const readyCertApps = applications.filter((a) => {
    if (a.status !== "approved") return false;
    const comp = getAppCompletion(a);
    return comp.isEligibleForCertificate && !comp.hasCertificate;
  }).length;
  const pendingSubs = submissions.filter((s) => s.status === "pending").length;

  if (dataLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground">Loading internship data...</p>
      </div>
    );
  }

  const unseededCount = getUnseededCatalogEntries(domains).length;
  const filteredDomains = domains.filter((d) => {
    const catId = getDomainCategory(d.title, d.description);
    if (domainCategoryFilter !== "all" && catId !== domainCategoryFilter) return false;
    const q = domainSearch.trim().toLowerCase();
    if (!q) return true;
    const catLabel = getCategoryMeta(catId).label.toLowerCase();
    return (
      d.title.toLowerCase().includes(q) ||
      (d.description || "").toLowerCase().includes(q) ||
      catLabel.includes(q)
    );
  });

  const filteredTaskDomains = domains.filter(
    (d) => taskDomainFilter === "all" || d.id === taskDomainFilter
  );

  const filteredAssessmentDomains = domains.filter(
    (d) => assessDomainFilter === "all" || d.id === assessDomainFilter
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">Internship Management</h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Create, edit, and manage domains, tasks, assessments, student applications, submissions, and certificates.
        </p>
      </div>

      {rlsWarning && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1 text-xs">
            <p className="font-semibold text-red-600 dark:text-red-400">
              Database Permission Blocked Action: {rlsWarning}
            </p>
            <p className="text-muted-foreground">
              Open Supabase Dashboard &rarr; SQL Editor and run{" "}
              <code className="px-1.5 py-0.5 rounded bg-muted text-foreground font-mono">
                supabase/fix_internship_rls_policies.sql
              </code>{" "}
              to enable full Admin CRUD and student applications.
            </p>
          </div>
          <Button size="sm" variant="outline" onClick={() => setRlsWarning(null)} className="shrink-0">
            Dismiss
          </Button>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: "Domains", value: domains.length, icon: BookOpen, bg: "bg-muted/40 text-foreground" },
          { label: "Pending Apps", value: pendingApps, icon: Clock, bg: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20" },
          { label: "Active Interns", value: approvedApps, icon: Users, bg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20" },
          { label: "Pending Reviews", value: pendingSubs, icon: FileText, bg: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20" },
          { label: "Cert Queue", value: readyCertApps, icon: Award, bg: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20" },
          { label: "Certificates", value: certificates.length, icon: GraduationCap, bg: "bg-primary/10 text-primary border border-primary/20" },
        ].map((c, i) => (
          <div key={i} className={`p-4 rounded-xl shadow-sm ${c.bg}`}>
            <div className="flex items-center gap-2 mb-1">
              <c.icon size={14} className="opacity-70" />
              <p className="text-[10px] font-semibold uppercase tracking-wider opacity-80">{c.label}</p>
            </div>
            <p className="text-2xl font-extrabold font-display">{c.value}</p>
          </div>
        ))}
      </div>

      <Tabs defaultValue="domains">
        <TabsList className="mb-6 flex-wrap bg-muted/40 p-1 rounded-xl">
          <TabsTrigger value="domains" className="gap-1.5 text-xs"><BookOpen size={13} /> Domains</TabsTrigger>
          <TabsTrigger value="tasks" className="gap-1.5 text-xs"><FileText size={13} /> Tasks</TabsTrigger>
          <TabsTrigger value="assessments" className="gap-1.5 text-xs"><FileText size={13} /> Assessments</TabsTrigger>
          <TabsTrigger value="applications" className="gap-1.5 text-xs">
            <Users size={13} /> Applications
            {(pendingApps + readyCertApps) > 0 && (
              <span className="ml-1 bg-amber-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {pendingApps + readyCertApps}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="submissions" className="gap-1.5 text-xs">
            <FileText size={13} /> Submissions
            {pendingSubs > 0 && <span className="ml-1 bg-blue-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{pendingSubs}</span>}
          </TabsTrigger>
          <TabsTrigger value="certificates" className="gap-1.5 text-xs"><GraduationCap size={13} /> Certificates</TabsTrigger>
        </TabsList>

        {/* ─── DOMAINS ─── */}
        <TabsContent value="domains">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3">
            <div>
              <h2 className="text-lg font-semibold text-foreground">Internship Domains</h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                {domains.length} domain(s) configured across {CS_IT_CATEGORIES.length} CS & IT categories
              </p>
            </div>
            <div className="flex flex-wrap gap-2 w-full sm:w-auto">
              <Button
                size="sm"
                variant={unseededCount > 0 ? "default" : "outline"}
                onClick={handleSyncCatalog}
                disabled={syncingCatalog}
                className="gap-1.5 flex-1 sm:flex-none"
              >
                <RefreshCw size={14} className={syncingCatalog ? "animate-spin" : ""} />
                {syncingCatalog
                  ? "Syncing..."
                  : unseededCount > 0
                    ? `Sync CS & IT Catalog (+${unseededCount})`
                    : `Backfill Tasks & Quizzes (${CS_IT_DOMAIN_CATALOG.length})`}
              </Button>
              <Button
                size="sm"
                variant={unseededCount > 0 ? "outline" : "default"}
                className="gap-1.5 flex-1 sm:flex-none"
                onClick={() => {
                  setEditingDomain(null);
                  setDomainModalOpen(true);
                }}
              >
                <Plus size={14} /> Add Domain
              </Button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mb-4">
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
              <Input
                value={domainSearch}
                onChange={(e) => setDomainSearch(e.target.value)}
                placeholder="Filter domains by title, category, or keywords..."
                className="pl-9 w-full"
              />
            </div>
            <Select value={domainCategoryFilter} onValueChange={setDomainCategoryFilter}>
              <SelectTrigger className="w-full sm:w-64">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories ({domains.length})</SelectItem>
                {CS_IT_CATEGORIES.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id}>{cat.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-xl border border-border/60 bg-card overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/20 text-muted-foreground text-xs uppercase tracking-wider font-semibold">
                    <th className="text-left py-3 px-4">Domain</th>
                    <th className="text-left py-3 px-4 hidden lg:table-cell">Category</th>
                    <th className="text-left py-3 px-4 hidden md:table-cell">Description</th>
                    <th className="text-center py-3 px-4">Duration</th>
                    <th className="text-center py-3 px-4">Tasks / Quiz</th>
                    <th className="text-center py-3 px-4">Students</th>
                    <th className="text-center py-3 px-4">Active</th>
                    <th className="text-right py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {filteredDomains.length === 0 ? (
                    <tr><td colSpan={8} className="py-12 text-center text-muted-foreground italic text-sm">No matching domains found. Click "Sync CS & IT Catalog" or "Add Domain" above.</td></tr>
                  ) : filteredDomains.map((d) => {
                    const taskCount = tasks.filter((t) => t.domain_id === d.id).length;
                    const assessCount = assessments.filter((a) => a.domain_id === d.id).length;
                    const studentCount = applications.filter((a) => a.domain_id === d.id).length;
                    const catMeta = getCategoryMeta(getDomainCategory(d.title, d.description));
                    return (
                      <tr key={d.id} className="hover:bg-muted/10 transition-colors">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2.5">
                            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 flex items-center justify-center shrink-0">
                              <BookOpen size={14} className="text-primary" />
                            </div>
                            <div>
                              <span className="font-semibold text-foreground text-xs block">{d.title}</span>
                              <span className="text-[10px] text-muted-foreground lg:hidden">{catMeta.shortLabel}</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 hidden lg:table-cell">
                          <Badge variant="secondary" className="text-[10px] whitespace-nowrap">{catMeta.shortLabel}</Badge>
                        </td>
                        <td className="py-3 px-4 hidden md:table-cell">
                          <p className="text-xs text-muted-foreground line-clamp-2 max-w-[250px]">{d.description || "—"}</p>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <Badge variant="outline" className="text-[10px] gap-1"><Clock size={10} /> {d.duration_months}mo</Badge>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className="text-xs font-bold text-foreground">{taskCount}T / {assessCount}Q</span>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className="text-xs font-bold text-foreground">{studentCount}</span>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <button onClick={() => toggleDomainActive(d.id, !d.is_active)} className="transition-colors" title="Toggle active status">
                            {d.is_active ? (
                              <ToggleRight size={22} className="text-emerald-500" />
                            ) : (
                              <ToggleLeft size={22} className="text-muted-foreground" />
                            )}
                          </button>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => {
                                setEditingDomain(d);
                                setDomainModalOpen(true);
                              }}
                              className="h-7 w-7"
                              title="Edit domain"
                            >
                              <Pencil size={13} className="text-muted-foreground hover:text-foreground" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => deleteDomain(d.id)} className="h-7 w-7" title="Delete domain">
                              <Trash2 size={14} className="text-destructive" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>

        {/* ─── TASKS ─── */}
        <TabsContent value="tasks">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3">
            <div>
              <h2 className="text-lg font-semibold text-foreground">Weekly Tasks</h2>
              <p className="text-xs text-muted-foreground mt-0.5">{tasks.length} task(s) across {domains.length} domain(s)</p>
            </div>
            <Button
              size="sm"
              className="gap-1.5"
              onClick={() => {
                setEditingTask(null);
                setDefaultTaskDomainId(taskDomainFilter !== "all" ? taskDomainFilter : "");
                setTaskModalOpen(true);
              }}
            >
              <Plus size={14} /> Add Task
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mb-5">
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
              <Input
                value={taskSearch}
                onChange={(e) => setTaskSearch(e.target.value)}
                placeholder="Search tasks by title or description..."
                className="pl-9 w-full"
              />
            </div>
            <Select value={taskDomainFilter} onValueChange={setTaskDomainFilter}>
              <SelectTrigger className="w-full sm:w-64">
                <SelectValue placeholder="All Domains" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Domains ({domains.length})</SelectItem>
                {domains.map((d) => (
                  <SelectItem key={d.id} value={d.id}>{d.title}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-5">
            {filteredTaskDomains.map((d) => {
              const q = taskSearch.trim().toLowerCase();
              const domainTasks = tasks.filter((t) => {
                if (t.domain_id !== d.id) return false;
                if (!q) return true;
                return (
                  t.title.toLowerCase().includes(q) ||
                  (t.description || "").toLowerCase().includes(q) ||
                  d.title.toLowerCase().includes(q)
                );
              });
              if (q && domainTasks.length === 0) return null;
              return (
                <div key={d.id} className="rounded-xl border border-border/60 bg-card overflow-hidden shadow-sm">
                  <div className="px-4 py-3 bg-muted/20 border-b border-border/40 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <BookOpen size={14} className="text-primary" />
                      <h3 className="font-semibold text-foreground text-sm">{d.title}</h3>
                      <Badge variant="outline" className="text-[10px]">{domainTasks.length} task(s)</Badge>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-7 text-xs gap-1"
                      onClick={() => {
                        setEditingTask(null);
                        setDefaultTaskDomainId(d.id);
                        setTaskModalOpen(true);
                      }}
                    >
                      <Plus size={12} /> Add Task
                    </Button>
                  </div>
                  {domainTasks.length === 0 ? (
                    <div className="p-6 text-center text-muted-foreground text-sm italic">No tasks assigned yet.</div>
                  ) : (
                    <div className="divide-y divide-border/30">
                      {domainTasks.map((t) => (
                        <div key={t.id} className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-muted/10 transition-colors">
                          <div className="flex items-center gap-3 min-w-0 flex-1">
                            <div className="h-7 w-7 rounded-lg bg-primary/10 border border-primary/15 flex items-center justify-center shrink-0">
                              <span className="text-[10px] font-bold text-primary">W{t.week_number}</span>
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-semibold text-foreground">{t.title}</p>
                              {t.description && <p className="text-[10px] text-muted-foreground mt-0.5 line-clamp-1">{t.description}</p>}
                            </div>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => {
                                setEditingTask(t);
                                setDefaultTaskDomainId(t.domain_id);
                                setTaskModalOpen(true);
                              }}
                              className="h-7 w-7"
                              title="Edit task"
                            >
                              <Pencil size={13} className="text-muted-foreground hover:text-foreground" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => deleteTask(t.id)} className="h-7 w-7" title="Delete task">
                              <Trash2 size={13} className="text-destructive" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </TabsContent>

        {/* ─── ASSESSMENTS ─── */}
        <TabsContent value="assessments">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3">
            <div>
              <h2 className="text-lg font-semibold text-foreground">Assessments</h2>
              <p className="text-xs text-muted-foreground mt-0.5">{assessments.length} assessment(s) configured</p>
            </div>
            <Button
              size="sm"
              className="gap-1.5"
              onClick={() => {
                setEditingAssessment(null);
                setAssessmentModalOpen(true);
              }}
            >
              <Plus size={14} /> Add Assessment
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mb-5">
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
              <Input
                value={assessSearch}
                onChange={(e) => setAssessSearch(e.target.value)}
                placeholder="Search assessments or domains..."
                className="pl-9 w-full"
              />
            </div>
            <Select value={assessDomainFilter} onValueChange={setAssessDomainFilter}>
              <SelectTrigger className="w-full sm:w-64">
                <SelectValue placeholder="All Domains" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Domains</SelectItem>
                {domains.map((d) => (
                  <SelectItem key={d.id} value={d.id}>{d.title}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-6">
            {filteredAssessmentDomains.map((d) => {
              const q = assessSearch.trim().toLowerCase();
              const domainAssessments = assessments.filter((a) => {
                if (a.domain_id !== d.id) return false;
                if (!q) return true;
                return a.title.toLowerCase().includes(q) || d.title.toLowerCase().includes(q);
              });
              if (domainAssessments.length === 0) return null;
              return (
                <div key={d.id} className="rounded-xl border border-border/60 bg-card overflow-hidden shadow-sm">
                  <div className="px-4 py-3 bg-muted/20 border-b border-border/40 flex items-center gap-2">
                    <BookOpen size={14} className="text-primary" />
                    <h3 className="font-semibold text-foreground text-sm">{d.title}</h3>
                    <Badge variant="outline" className="ml-auto text-[10px]">{domainAssessments.length} assessment(s)</Badge>
                  </div>
                  <div className="divide-y divide-border/30">
                    {domainAssessments.map((a) => {
                      const aQuestions = questions.filter((qItem) => qItem.assessment_id === a.id);
                      const isExpanded = questionsDialogOpen === a.id;
                      return (
                        <div key={a.id} className="border-b border-border/20 last:border-b-0">
                          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 hover:bg-muted/10 transition-colors">
                            <div>
                              <p className="text-sm font-semibold text-foreground">{a.title}</p>
                              <div className="flex flex-wrap gap-3 text-[10px] text-muted-foreground mt-1">
                                <span className="flex items-center gap-1"><FileText size={10} /> {a.type}</span>
                                <span className="flex items-center gap-1"><Clock size={10} /> {a.duration_minutes} mins</span>
                                <span>{aQuestions.length} / {a.questions_count} Qs</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Button
                                variant="outline"
                                size="sm"
                                className="text-xs h-7 gap-1"
                                onClick={() => {
                                  setQuestionsDialogOpen(isExpanded ? null : a.id);
                                  setNewQuestion({ ...newQuestion, assessment_id: a.id });
                                  setAddQuestionOpen(false);
                                }}
                              >
                                <FileText size={12} /> {isExpanded ? "Hide" : "Questions"}
                              </Button>
                              <button onClick={() => toggleAssessmentActive(a.id, !a.is_active)} className="transition-colors px-1" title="Toggle active">
                                {a.is_active ? <ToggleRight size={20} className="text-emerald-500" /> : <ToggleLeft size={20} className="text-muted-foreground" />}
                              </button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => {
                                  setEditingAssessment(a);
                                  setAssessmentModalOpen(true);
                                }}
                                className="h-7 w-7"
                                title="Edit assessment"
                              >
                                <Pencil size={13} className="text-muted-foreground hover:text-foreground" />
                              </Button>
                              <Button variant="ghost" size="icon" onClick={() => deleteAssessment(a.id)} className="h-7 w-7" title="Delete assessment">
                                <Trash2 size={13} className="text-destructive" />
                              </Button>
                            </div>
                          </div>

                          {/* Expanded Questions Panel */}
                          {isExpanded && (
                            <div className="px-4 pb-4 bg-muted/5">
                              <div className="flex items-center justify-between mb-3 pt-2">
                                <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">MCQ Questions ({aQuestions.length})</h4>
                                <Button size="sm" variant="outline" className="text-xs h-7 gap-1" onClick={() => setAddQuestionOpen(!addQuestionOpen)}>
                                  <Plus size={12} /> Add Question
                                </Button>
                              </div>

                              {/* Add Question Form */}
                              {addQuestionOpen && (
                                <div className="rounded-lg border border-primary/20 bg-card p-4 mb-4 space-y-3">
                                  <div><Label className="text-xs">Question *</Label><Textarea value={newQuestion.question_text} onChange={(e) => setNewQuestion({ ...newQuestion, question_text: e.target.value })} placeholder="Enter the question..." className="text-sm mt-1" /></div>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <div><Label className="text-xs">Option A *</Label><Input value={newQuestion.option_a} onChange={(e) => setNewQuestion({ ...newQuestion, option_a: e.target.value })} className="text-sm mt-1" /></div>
                                    <div><Label className="text-xs">Option B *</Label><Input value={newQuestion.option_b} onChange={(e) => setNewQuestion({ ...newQuestion, option_b: e.target.value })} className="text-sm mt-1" /></div>
                                    <div><Label className="text-xs">Option C *</Label><Input value={newQuestion.option_c} onChange={(e) => setNewQuestion({ ...newQuestion, option_c: e.target.value })} className="text-sm mt-1" /></div>
                                    <div><Label className="text-xs">Option D *</Label><Input value={newQuestion.option_d} onChange={(e) => setNewQuestion({ ...newQuestion, option_d: e.target.value })} className="text-sm mt-1" /></div>
                                  </div>
                                  <div>
                                    <Label className="text-xs">Correct Answer *</Label>
                                    <Select value={newQuestion.correct_option} onValueChange={(v) => setNewQuestion({ ...newQuestion, correct_option: v })}>
                                      <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="a">A</SelectItem>
                                        <SelectItem value="b">B</SelectItem>
                                        <SelectItem value="c">C</SelectItem>
                                        <SelectItem value="d">D</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>
                                  <div className="flex gap-2">
                                    <Button size="sm" onClick={createQuestion} className="text-xs">Save Question</Button>
                                    <Button size="sm" variant="ghost" onClick={() => setAddQuestionOpen(false)} className="text-xs">Cancel</Button>
                                  </div>
                                </div>
                              )}

                              {aQuestions.length === 0 ? (
                                <p className="text-xs text-muted-foreground italic">No questions added yet.</p>
                              ) : (
                                <div className="space-y-2">
                                  {aQuestions.map((qItem, qi) => (
                                    <div key={qItem.id} className="rounded-lg border border-border/40 bg-card p-3">
                                      <div className="flex justify-between items-start gap-2">
                                        <p className="text-sm font-medium text-foreground">
                                          <span className="text-primary font-bold mr-1.5">Q{qi + 1}.</span>{qItem.question_text}
                                        </p>
                                        <div className="flex items-center gap-1 shrink-0">
                                          <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-6 w-6"
                                            onClick={() => {
                                              setEditingQuestion(qItem);
                                              setQuestionModalOpen(true);
                                            }}
                                            title="Edit question"
                                          >
                                            <Pencil size={12} className="text-muted-foreground hover:text-foreground" />
                                          </Button>
                                          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => deleteQuestion(qItem.id)} title="Delete question">
                                            <Trash2 size={12} className="text-destructive" />
                                          </Button>
                                        </div>
                                      </div>
                                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mt-2">
                                        {(["a", "b", "c", "d"] as const).map((opt) => (
                                          <div
                                            key={opt}
                                            className={`text-xs px-2 py-1.5 rounded-md border ${
                                              qItem.correct_option === opt
                                                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-700 font-semibold"
                                                : "bg-muted/30 border-border/30 text-muted-foreground"
                                            }`}
                                          >
                                            <span className="font-bold mr-1">{opt.toUpperCase()}.</span>
                                            {opt === "a" ? qItem.option_a : opt === "b" ? qItem.option_b : opt === "c" ? qItem.option_c : qItem.option_d}
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
            {assessments.length === 0 && (
              <div className="p-8 text-center border border-dashed border-border rounded-xl">
                <p className="text-muted-foreground text-sm">No assessments created yet. Add your first assessment above.</p>
              </div>
            )}
          </div>
        </TabsContent>

        {/* ─── APPLICATIONS ─── */}
        <TabsContent value="applications">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-5 gap-4">
            <div>
              <h2 className="text-lg font-semibold text-foreground">Student Applications</h2>
              <p className="text-xs text-muted-foreground mt-0.5">{filteredApps.length} of {applications.length} application(s)</p>
            </div>
            <div className="w-full md:w-auto flex flex-wrap items-center gap-2">
              <div className="relative w-full sm:w-auto">
                <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                <Input
                  placeholder="Search student or domain..."
                  value={appSearch}
                  onChange={(e) => setAppSearch(e.target.value)}
                  className="pl-8 w-full sm:w-[190px] h-9 text-xs"
                />
              </div>
              <Select value={appStatusFilter} onValueChange={setAppStatusFilter}>
                <SelectTrigger className="w-full sm:w-[155px] h-9 text-xs"><SelectValue placeholder="Status" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending ({pendingApps})</SelectItem>
                  <SelectItem value="approved">Approved ({approvedApps})</SelectItem>
                  <SelectItem value="ready">Ready for Cert ({readyCertApps})</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
              <Select value={appSort} onValueChange={setAppSort}>
                <SelectTrigger className="w-full sm:w-[140px] h-9 text-xs"><SelectValue placeholder="Sort" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="date_desc">Newest First</SelectItem>
                  <SelectItem value="date_asc">Oldest First</SelectItem>
                  <SelectItem value="name_asc">Name (A-Z)</SelectItem>
                  <SelectItem value="name_desc">Name (Z-A)</SelectItem>
                  <SelectItem value="role_asc">Role (A-Z)</SelectItem>
                  <SelectItem value="role_desc">Role (Z-A)</SelectItem>
                </SelectContent>
              </Select>
              <Button
                size="sm"
                className="h-9 gap-1.5 w-full sm:w-auto"
                onClick={() => {
                  setEditingApp(null);
                  setAppModalOpen(true);
                }}
              >
                <Plus size={14} /> Add Application
              </Button>
            </div>
          </div>

          <div className="rounded-xl border border-border/60 bg-card overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/20 text-muted-foreground text-xs uppercase tracking-wider font-semibold">
                    <th className="text-left py-3 px-4">Student</th>
                    <th className="text-left py-3 px-4">Domain</th>
                    <th className="text-left py-3 px-4 hidden md:table-cell">Timeline</th>
                    <th className="text-left py-3 px-4 hidden lg:table-cell">Completion</th>
                    <th className="text-center py-3 px-4">Status</th>
                    <th className="text-right py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {filteredApps.length === 0 ? (
                    <tr><td colSpan={6} className="py-12 text-center text-muted-foreground italic text-sm">No applications matching your filters.</td></tr>
                  ) : filteredApps.map((app) => {
                    const initials = app.profile?.full_name
                      ? app.profile.full_name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
                      : "ST";
                    const completion = getAppCompletion(app);
                    const cert = certificates.find((c) => c.application_id === app.id);
                    return (
                      <tr key={app.id} className="hover:bg-muted/10 transition-colors">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2.5">
                            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary/10 to-accent border border-primary/20 flex items-center justify-center text-primary text-[10px] font-bold shrink-0">
                              {initials}
                            </div>
                            <div>
                              <p className="font-semibold text-foreground text-xs">{app.profile?.full_name || "Unknown"}</p>
                              <p className="text-[10px] text-muted-foreground">{app.profile?.email || "No email"}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-xs font-medium text-foreground">{app.domain?.title || "—"}</span>
                        </td>
                        <td className="py-3 px-4 hidden md:table-cell">
                          {app.start_date && completion.timeline.endDate ? (
                            <div className="text-[11px]">
                              <span className="text-foreground font-medium block">
                                {app.start_date} → {completion.timeline.endDate}
                              </span>
                              <span className={completion.timeline.isTimelineCompleted ? "text-emerald-600 font-medium" : "text-muted-foreground"}>
                                {completion.timeline.isTimelineCompleted
                                  ? "Timeline complete"
                                  : `${completion.timeline.daysRemaining ?? 0}d remaining`}
                              </span>
                            </div>
                          ) : (
                            <Badge variant="outline" className="text-[10px] gap-1">
                              <Clock size={10} /> {app.domain?.duration_months || "?"}mo
                            </Badge>
                          )}
                        </td>
                        <td className="py-3 px-4 hidden lg:table-cell">
                          {app.status === "approved" || app.status === "completed" ? (
                            <div className="text-[11px] space-y-0.5">
                              <p className="text-foreground font-medium">
                                Tasks: {completion.approvedTasksCount}/{completion.totalTasks} • Tests:{" "}
                                {completion.passedAssessmentsCount}/{completion.totalAssessments}
                              </p>
                              <p className="text-[10px] text-muted-foreground">
                                {completion.isEligibleForCertificate
                                  ? "All requirements complete"
                                  : completion.missingRequirements[0] || "In progress"}
                              </p>
                            </div>
                          ) : (
                            <span className="text-[11px] text-muted-foreground">—</span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-center">
                          <Badge className={`text-[10px] border ${statusStyles[app.status] || ""}`}>{app.status}</Badge>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end gap-1">
                            {app.status === "pending" && (
                              <>
                                <Button size="icon" variant="ghost" onClick={() => updateAppStatus(app.id, "approved")} className="h-7 w-7" title="Approve Internship">
                                  <Check size={14} className="text-emerald-600" />
                                </Button>
                                <Button size="icon" variant="ghost" onClick={() => updateAppStatus(app.id, "rejected")} className="h-7 w-7" title="Reject">
                                  <X size={14} className="text-red-500" />
                                </Button>
                              </>
                            )}
                            {app.status === "approved" && (
                              completion.isEligibleForCertificate ? (
                                <Button
                                  size="sm"
                                  onClick={() => generateCertificate(app)}
                                  className="gap-1 h-7 text-[10px] bg-emerald-600 hover:bg-emerald-700 text-white"
                                >
                                  <Award size={12} /> Approve Certificate
                                </Button>
                              ) : (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  disabled
                                  title={completion.missingRequirements.join(" • ")}
                                  className="gap-1 h-7 text-[10px] opacity-60"
                                >
                                  <Lock size={11} /> Incomplete
                                </Button>
                              )
                            )}
                            {app.status === "completed" && cert && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => window.open(`/certificate/${cert.id}`, "_blank")}
                                className="gap-1 h-7 text-[10px]"
                              >
                                <Award size={12} /> View Cert
                              </Button>
                            )}
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => {
                                setEditingApp(app);
                                setAppModalOpen(true);
                              }}
                              className="h-7 w-7"
                              title="Edit application, dates, or status"
                            >
                              <Pencil size={13} className="text-muted-foreground hover:text-foreground" />
                            </Button>
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => deleteApplication(app.id)}
                              className="h-7 w-7"
                              title="Delete application"
                            >
                              <Trash2 size={13} className="text-destructive" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>

        {/* ─── SUBMISSIONS ─── */}
        <TabsContent value="submissions">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-5 gap-4">
            <div>
              <h2 className="text-lg font-semibold text-foreground">Task Submissions</h2>
              <p className="text-xs text-muted-foreground mt-0.5">{filteredSubs.length} of {submissions.length} submission(s)</p>
            </div>
            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              <div className="relative flex-1 sm:flex-none">
                <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                <Input
                  placeholder="Search student, task, URL..."
                  value={subSearch}
                  onChange={(e) => setSubSearch(e.target.value)}
                  className="pl-8 w-full sm:w-[190px] h-9 text-xs"
                />
              </div>
              <div className="flex flex-wrap gap-1 bg-muted/40 p-1 rounded-xl">
                {["all", "pending", "approved", "rejected"].map((s) => (
                  <button
                    key={s}
                    onClick={() => setSubStatusFilter(s)}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all capitalize ${
                      subStatusFilter === s
                        ? "bg-card text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {s === "all" ? "All" : s}
                  </button>
                ))}
              </div>
              <Button
                size="sm"
                className="h-9 gap-1.5 w-full sm:w-auto"
                onClick={() => {
                  setEditingSub(null);
                  setSubModalOpen(true);
                }}
              >
                <Plus size={14} /> Add Submission
              </Button>
            </div>
          </div>

          <div className="rounded-xl border border-border/60 bg-card overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/20 text-muted-foreground text-xs uppercase tracking-wider font-semibold">
                    <th className="text-left py-3 px-4">Student</th>
                    <th className="text-left py-3 px-4">Task</th>
                    <th className="text-left py-3 px-4 hidden md:table-cell">Link</th>
                    <th className="text-center py-3 px-4">Status</th>
                    <th className="text-right py-3 px-4">Review & CRUD</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {filteredSubs.length === 0 ? (
                    <tr><td colSpan={5} className="py-12 text-center text-muted-foreground italic text-sm">No submissions matching your filter.</td></tr>
                  ) : filteredSubs.map((sub) => (
                    <tr key={sub.id} className="hover:bg-muted/10 transition-colors">
                      <td className="py-3 px-4">
                        <p className="text-xs font-semibold text-foreground">{sub.appProfile?.full_name || "Unknown"}</p>
                        <p className="text-[10px] text-muted-foreground">{sub.appProfile?.email || ""}</p>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-[10px] shrink-0">W{sub.task?.week_number}</Badge>
                          <span className="text-xs font-medium text-foreground">{sub.task?.title || "Unknown"}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 hidden md:table-cell">
                        <a href={sub.submission_url} target="_blank" rel="noreferrer" className="text-xs text-primary hover:underline flex items-center gap-1 max-w-[200px] truncate">
                          <ExternalLink size={11} /> {sub.submission_url}
                        </a>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <Badge className={`text-[10px] border ${statusStyles[sub.status] || ""}`}>{sub.status}</Badge>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center gap-1.5 justify-end">
                          {sub.status === "pending" ? (
                            <>
                              <Input
                                placeholder="Feedback..."
                                value={feedbackMap[sub.id] || ""}
                                onChange={(e) => setFeedbackMap((prev) => ({ ...prev, [sub.id]: e.target.value }))}
                                className="w-[110px] h-7 text-[10px]"
                              />
                              <Button size="icon" variant="ghost" onClick={() => updateSubmission(sub.id, "approved")} className="h-7 w-7" title="Approve">
                                <Check size={13} className="text-emerald-600" />
                              </Button>
                              <Button size="icon" variant="ghost" onClick={() => updateSubmission(sub.id, "rejected")} className="h-7 w-7" title="Reject">
                                <X size={13} className="text-red-500" />
                              </Button>
                            </>
                          ) : (
                            <>
                              {sub.feedback && (
                                <span className="text-[10px] text-muted-foreground italic max-w-[140px] truncate">{sub.feedback}</span>
                              )}
                              {sub.status === "approved" && (
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  onClick={() => updateSubmission(sub.id, "rejected")}
                                  className="h-7 w-7"
                                  title="Revoke & request resubmission"
                                >
                                  <X size={13} className="text-red-500" />
                                </Button>
                              )}
                            </>
                          )}
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => {
                              setEditingSub(sub);
                              setSubModalOpen(true);
                            }}
                            className="h-7 w-7"
                            title="Edit submission URL, status, or feedback"
                          >
                            <Pencil size={13} className="text-muted-foreground hover:text-foreground" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => deleteSubmission(sub.id)}
                            className="h-7 w-7"
                            title="Delete submission"
                          >
                            <Trash2 size={13} className="text-destructive" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>

        {/* ─── CERTIFICATES ─── */}
        <TabsContent value="certificates">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-5 gap-3">
            <div>
              <h2 className="text-lg font-semibold text-foreground">Issued Certificates</h2>
              <p className="text-xs text-muted-foreground mt-0.5">{filteredCerts.length} of {certificates.length} certificate(s)</p>
            </div>
            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:flex-none">
                <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                <Input
                  placeholder="Search name, domain, or ID..."
                  value={certSearch}
                  onChange={(e) => setCertSearch(e.target.value)}
                  className="pl-8 w-full sm:w-[210px] h-9 text-xs"
                />
              </div>
              <Button
                size="sm"
                className="h-9 gap-1.5 w-full sm:w-auto"
                onClick={() => {
                  setEditingCert(null);
                  setCertModalOpen(true);
                }}
              >
                <Plus size={14} /> Issue Certificate
              </Button>
            </div>
          </div>

          <div className="rounded-xl border border-border/60 bg-card overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/20 text-muted-foreground text-xs uppercase tracking-wider font-semibold">
                    <th className="text-left py-3 px-4">Student</th>
                    <th className="text-left py-3 px-4">Domain</th>
                    <th className="text-left py-3 px-4 hidden md:table-cell">Duration</th>
                    <th className="text-left py-3 px-4 hidden md:table-cell">Issued</th>
                    <th className="text-left py-3 px-4 hidden lg:table-cell">Certificate ID</th>
                    <th className="text-right py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {filteredCerts.length === 0 ? (
                    <tr><td colSpan={6} className="py-12 text-center text-muted-foreground italic text-sm">No certificates issued yet.</td></tr>
                  ) : filteredCerts.map((cert) => (
                    <tr key={cert.id} className="hover:bg-muted/10 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2.5">
                          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 flex items-center justify-center shrink-0">
                            <GraduationCap size={14} className="text-primary" />
                          </div>
                          <span className="font-semibold text-foreground text-xs">{cert.student_name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-xs font-medium text-foreground">{cert.domain_name}</span>
                      </td>
                      <td className="py-3 px-4 hidden md:table-cell">
                        <Badge variant="outline" className="text-[10px]">{cert.duration_text}</Badge>
                      </td>
                      <td className="py-3 px-4 hidden md:table-cell">
                        <span className="text-xs text-muted-foreground">{cert.issue_date ? new Date(cert.issue_date).toLocaleDateString() : "N/A"}</span>
                      </td>
                      <td className="py-3 px-4 hidden lg:table-cell">
                        <span className="text-[10px] font-mono text-muted-foreground">{cert.id.slice(0, 8)}...</span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button size="sm" variant="outline" onClick={() => window.open(`/certificate/${cert.id}`, "_blank")} className="gap-1 h-7 text-[10px]">
                            <Award size={12} /> View
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => {
                              setEditingCert(cert);
                              setCertModalOpen(true);
                            }}
                            className="h-7 w-7"
                            title="Edit certificate text or date"
                          >
                            <Pencil size={13} className="text-muted-foreground hover:text-foreground" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => deleteCertificate(cert)}
                            className="h-7 w-7"
                            title="Delete certificate"
                          >
                            <Trash2 size={13} className="text-destructive" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Unified Create & Edit Dialogs */}
      <DomainFormDialog
        open={domainModalOpen}
        onOpenChange={(open) => {
          setDomainModalOpen(open);
          if (!open) setEditingDomain(null);
        }}
        initial={editingDomain}
        onSave={saveDomain}
      />

      <TaskFormDialog
        open={taskModalOpen}
        onOpenChange={(open) => {
          setTaskModalOpen(open);
          if (!open) setEditingTask(null);
        }}
        initial={editingTask}
        domains={domains}
        defaultDomainId={defaultTaskDomainId}
        onSave={saveTask}
      />

      <AssessmentFormDialog
        open={assessmentModalOpen}
        onOpenChange={(open) => {
          setAssessmentModalOpen(open);
          if (!open) setEditingAssessment(null);
        }}
        initial={editingAssessment}
        domains={domains}
        defaultDomainId={assessDomainFilter !== "all" ? assessDomainFilter : undefined}
        onSave={saveAssessment}
      />

      <QuestionFormDialog
        open={questionModalOpen}
        onOpenChange={(open) => {
          setQuestionModalOpen(open);
          if (!open) setEditingQuestion(null);
        }}
        initial={editingQuestion}
        onSave={updateQuestion}
      />

      <ApplicationFormDialog
        open={appModalOpen}
        onOpenChange={(open) => {
          setAppModalOpen(open);
          if (!open) setEditingApp(null);
        }}
        initial={editingApp}
        profiles={profilesList}
        domains={domains}
        onSave={saveApplication}
      />

      <SubmissionFormDialog
        open={subModalOpen}
        onOpenChange={(open) => {
          setSubModalOpen(open);
          if (!open) setEditingSub(null);
        }}
        initial={editingSub}
        applications={applications}
        tasks={tasks}
        onSave={saveSubmission}
      />

      <CertificateFormDialog
        open={certModalOpen}
        onOpenChange={(open) => {
          setCertModalOpen(open);
          if (!open) setEditingCert(null);
        }}
        initial={editingCert}
        profiles={profilesList}
        domains={domains}
        eligibleAppsForNewCert={appsWithoutCert}
        onSave={saveCertificate}
      />
    </div>
  );
};

export default AdminInternships;
