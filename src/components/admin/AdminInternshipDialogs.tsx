import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { computeEndDateYmd, getTodayYmd } from "@/lib/internshipCompletion";

export type AdminDomain = {
  id: string;
  title: string;
  description: string | null;
  duration_months: number;
  is_active: boolean | null;
};

export type AdminTask = {
  id: string;
  title: string;
  description: string | null;
  week_number: number;
  domain_id: string;
};

export type AdminAssessment = {
  id: string;
  domain_id: string;
  title: string;
  type: string;
  duration_minutes: number;
  questions_count: number;
  is_active: boolean | null;
};

export type AdminQuestion = {
  id: string;
  assessment_id: string;
  question_text: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_option: string;
  order_number: number;
};

export type AdminProfileSummary = {
  user_id: string;
  full_name: string | null;
  email: string | null;
};

export type AdminApplication = {
  id: string;
  user_id: string;
  domain_id: string;
  status: string;
  start_date: string | null;
  end_date: string | null;
  created_at: string | null;
  profile?: { full_name: string | null; email: string | null };
  domain?: { title: string; duration_months: number };
};

export type AdminSubmission = {
  id: string;
  task_id: string;
  application_id: string;
  submission_url: string;
  status: string;
  feedback: string | null;
  task?: { title: string; week_number: number };
  appProfile?: { full_name: string | null; email: string | null };
};

export type AdminCertificate = {
  id: string;
  application_id: string;
  user_id: string;
  student_name: string;
  domain_name: string;
  duration_text: string;
  issue_date: string | null;
};

// ── 1. Domain Form Dialog (Create / Edit) ──
export function DomainFormDialog({
  open,
  onOpenChange,
  initial,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initial: AdminDomain | null;
  onSave: (values: { title: string; description: string; duration_months: number; is_active: boolean }) => Promise<void>;
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [durationMonths, setDurationMonths] = useState(1);
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    setTitle(initial?.title || "");
    setDescription(initial?.description || "");
    setDurationMonths(initial?.duration_months || 1);
    setIsActive(initial ? Boolean(initial.is_active ?? true) : true);
  }, [open, initial]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || saving) return;
    setSaving(true);
    await onSave({
      title: title.trim(),
      description: description.trim(),
      duration_months: Math.max(1, durationMonths || 1),
      is_active: isActive,
    });
    setSaving(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{initial ? "Edit Internship Domain" : "Create New Domain"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Title *</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Cloud Computing (AWS & Azure)" required />
          </div>
          <div>
            <Label>Description</Label>
            <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Overview, stack, and deliverables..." rows={3} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div>
              <Label>Duration (months)</Label>
              <Input
                type="number"
                min={1}
                value={durationMonths}
                onChange={(e) => setDurationMonths(Math.max(1, parseInt(e.target.value, 10) || 1))}
              />
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5 sm:mt-5">
              <Label htmlFor="domain-active" className="text-xs cursor-pointer">Active in Catalog</Label>
              <Switch id="domain-active" checked={isActive} onCheckedChange={setIsActive} />
            </div>
          </div>
          <Button type="submit" disabled={saving || !title.trim()} className="w-full">
            {saving ? "Saving..." : initial ? "Save Domain Changes" : "Create Domain"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ── 2. Task Form Dialog (Create / Edit) ──
export function TaskFormDialog({
  open,
  onOpenChange,
  initial,
  domains,
  defaultDomainId,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initial: AdminTask | null;
  domains: AdminDomain[];
  defaultDomainId?: string;
  onSave: (values: { domain_id: string; title: string; description: string; week_number: number }) => Promise<void>;
}) {
  const [domainId, setDomainId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [weekNumber, setWeekNumber] = useState(1);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    setDomainId(initial?.domain_id || defaultDomainId || "");
    setTitle(initial?.title || "");
    setDescription(initial?.description || "");
    setWeekNumber(initial?.week_number || 1);
  }, [open, initial, defaultDomainId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!domainId || !title.trim() || saving) return;
    setSaving(true);
    await onSave({
      domain_id: domainId,
      title: title.trim(),
      description: description.trim(),
      week_number: Math.max(1, weekNumber || 1),
    });
    setSaving(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{initial ? "Edit Weekly Task" : "Create Weekly Task"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Domain *</Label>
            <Select value={domainId} onValueChange={setDomainId}>
              <SelectTrigger><SelectValue placeholder="Select domain" /></SelectTrigger>
              <SelectContent>
                {domains.map((d) => (
                  <SelectItem key={d.id} value={d.id}>{d.title}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Task Title *</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Build REST API endpoints" required />
          </div>
          <div>
            <Label>Instructions / Description</Label>
            <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Detailed task deliverables and criteria..." rows={3} />
          </div>
          <div>
            <Label>Week Number</Label>
            <Input
              type="number"
              min={1}
              value={weekNumber}
              onChange={(e) => setWeekNumber(Math.max(1, parseInt(e.target.value, 10) || 1))}
            />
          </div>
          <Button type="submit" disabled={saving || !domainId || !title.trim()} className="w-full">
            {saving ? "Saving..." : initial ? "Save Task Changes" : "Create Task"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ── 3. Assessment Form Dialog (Create / Edit) ──
export function AssessmentFormDialog({
  open,
  onOpenChange,
  initial,
  domains,
  defaultDomainId,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initial: AdminAssessment | null;
  domains: AdminDomain[];
  defaultDomainId?: string;
  onSave: (values: {
    domain_id: string;
    title: string;
    type: string;
    duration_minutes: number;
    questions_count: number;
    is_active: boolean;
  }) => Promise<void>;
}) {
  const [domainId, setDomainId] = useState("");
  const [title, setTitle] = useState("");
  const [type, setType] = useState("Multiple Choice");
  const [durationMinutes, setDurationMinutes] = useState(30);
  const [questionsCount, setQuestionsCount] = useState(10);
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    setDomainId(initial?.domain_id || defaultDomainId || "");
    setTitle(initial?.title || "");
    setType(initial?.type || "Multiple Choice");
    setDurationMinutes(initial?.duration_minutes || 30);
    setQuestionsCount(initial?.questions_count || 10);
    setIsActive(initial ? Boolean(initial.is_active ?? true) : true);
  }, [open, initial, defaultDomainId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!domainId || !title.trim() || saving) return;
    setSaving(true);
    await onSave({
      domain_id: domainId,
      title: title.trim(),
      type,
      duration_minutes: Math.max(5, durationMinutes || 30),
      questions_count: Math.max(1, questionsCount || 10),
      is_active: isActive,
    });
    setSaving(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{initial ? "Edit Assessment" : "Create Assessment"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Domain *</Label>
            <Select value={domainId} onValueChange={setDomainId}>
              <SelectTrigger><SelectValue placeholder="Select domain" /></SelectTrigger>
              <SelectContent>
                {domains.map((d) => (
                  <SelectItem key={d.id} value={d.id}>{d.title}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Assessment Title *</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Core Fundamentals MCQ" required />
          </div>
          <div>
            <Label>Type *</Label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Multiple Choice">Multiple Choice</SelectItem>
                <SelectItem value="Coding Task">Coding Task</SelectItem>
                <SelectItem value="Project Review">Project Review</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Duration (mins)</Label>
              <Input
                type="number"
                min={5}
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Math.max(5, parseInt(e.target.value, 10) || 30))}
              />
            </div>
            <div>
              <Label>Target Question Count</Label>
              <Input
                type="number"
                min={1}
                value={questionsCount}
                onChange={(e) => setQuestionsCount(Math.max(1, parseInt(e.target.value, 10) || 10))}
              />
            </div>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5">
            <Label htmlFor="assessment-active" className="text-xs cursor-pointer">Active (Required for completion)</Label>
            <Switch id="assessment-active" checked={isActive} onCheckedChange={setIsActive} />
          </div>
          <Button type="submit" disabled={saving || !domainId || !title.trim()} className="w-full">
            {saving ? "Saving..." : initial ? "Save Assessment Changes" : "Create Assessment"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ── 4. Edit MCQ Question Dialog ──
export function QuestionFormDialog({
  open,
  onOpenChange,
  initial,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initial: AdminQuestion | null;
  onSave: (values: {
    question_text: string;
    option_a: string;
    option_b: string;
    option_c: string;
    option_d: string;
    correct_option: string;
    order_number: number;
  }) => Promise<void>;
}) {
  const [questionText, setQuestionText] = useState("");
  const [optionA, setOptionA] = useState("");
  const [optionB, setOptionB] = useState("");
  const [optionC, setOptionC] = useState("");
  const [optionD, setOptionD] = useState("");
  const [correctOption, setCorrectOption] = useState("a");
  const [orderNumber, setOrderNumber] = useState(1);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open || !initial) return;
    setQuestionText(initial.question_text);
    setOptionA(initial.option_a);
    setOptionB(initial.option_b);
    setOptionC(initial.option_c);
    setOptionD(initial.option_d);
    setCorrectOption(initial.correct_option || "a");
    setOrderNumber(initial.order_number || 1);
  }, [open, initial]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionText.trim() || !optionA.trim() || !optionB.trim() || !optionC.trim() || !optionD.trim() || saving) {
      return;
    }
    setSaving(true);
    await onSave({
      question_text: questionText.trim(),
      option_a: optionA.trim(),
      option_b: optionB.trim(),
      option_c: optionC.trim(),
      option_d: optionD.trim(),
      correct_option: correctOption,
      order_number: Math.max(1, orderNumber || 1),
    });
    setSaving(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-full max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Question</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Question Text *</Label>
            <Textarea value={questionText} onChange={(e) => setQuestionText(e.target.value)} rows={3} required />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div><Label>Option A *</Label><Input value={optionA} onChange={(e) => setOptionA(e.target.value)} required /></div>
            <div><Label>Option B *</Label><Input value={optionB} onChange={(e) => setOptionB(e.target.value)} required /></div>
            <div><Label>Option C *</Label><Input value={optionC} onChange={(e) => setOptionC(e.target.value)} required /></div>
            <div><Label>Option D *</Label><Input value={optionD} onChange={(e) => setOptionD(e.target.value)} required /></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Correct Answer *</Label>
              <Select value={correctOption} onValueChange={setCorrectOption}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="a">A</SelectItem>
                  <SelectItem value="b">B</SelectItem>
                  <SelectItem value="c">C</SelectItem>
                  <SelectItem value="d">D</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Order Number</Label>
              <Input
                type="number"
                min={1}
                value={orderNumber}
                onChange={(e) => setOrderNumber(Math.max(1, parseInt(e.target.value, 10) || 1))}
              />
            </div>
          </div>
          <Button type="submit" disabled={saving} className="w-full">
            {saving ? "Saving..." : "Save Question Changes"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ── 5. Application Form Dialog (Create / Edit) ──
export function ApplicationFormDialog({
  open,
  onOpenChange,
  initial,
  profiles,
  domains,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initial: AdminApplication | null;
  profiles: AdminProfileSummary[];
  domains: AdminDomain[];
  onSave: (values: {
    user_id: string;
    domain_id: string;
    status: string;
    start_date: string | null;
    end_date: string | null;
  }) => Promise<void>;
}) {
  const [userId, setUserId] = useState("");
  const [domainId, setDomainId] = useState("");
  const [status, setStatus] = useState("approved");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    if (initial) {
      setUserId(initial.user_id);
      setDomainId(initial.domain_id);
      setStatus(initial.status);
      setStartDate(initial.start_date || "");
      setEndDate(initial.end_date || "");
    } else {
      const today = getTodayYmd();
      const firstDomain = domains[0];
      setUserId(profiles[0]?.user_id || "");
      setDomainId(firstDomain?.id || "");
      setStatus("approved");
      setStartDate(today);
      setEndDate(firstDomain ? computeEndDateYmd(today, firstDomain.duration_months) || "" : "");
    }
  }, [open, initial, profiles, domains]);

  const recalculateEndDate = (nextStart = startDate, nextDomainId = domainId) => {
    const dom = domains.find((d) => d.id === nextDomainId);
    const baseStart = nextStart || getTodayYmd();
    if (!nextStart) setStartDate(baseStart);
    if (dom) {
      const computed = computeEndDateYmd(baseStart, dom.duration_months);
      if (computed) setEndDate(computed);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId || !domainId || saving) return;
    setSaving(true);
    await onSave({
      user_id: userId,
      domain_id: domainId,
      status,
      start_date: startDate || null,
      end_date: endDate || null,
    });
    setSaving(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{initial ? "Edit Student Application" : "Assign / Add Application"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {initial ? (
            <div className="rounded-lg bg-muted/40 border border-border px-3 py-2 text-xs">
              <span className="text-muted-foreground block">Student</span>
              <span className="font-semibold text-foreground">
                {initial.profile?.full_name || "Unknown"} ({initial.profile?.email || initial.user_id})
              </span>
            </div>
          ) : (
            <div>
              <Label>Student *</Label>
              <Select value={userId} onValueChange={setUserId}>
                <SelectTrigger><SelectValue placeholder="Select registered student" /></SelectTrigger>
                <SelectContent>
                  {profiles.map((p) => (
                    <SelectItem key={p.user_id} value={p.user_id}>
                      {p.full_name || "Unnamed"} ({p.email || p.user_id.slice(0, 8)})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <div>
            <Label>Internship Domain *</Label>
            <Select
              value={domainId}
              onValueChange={(val) => {
                setDomainId(val);
                if (!initial) recalculateEndDate(startDate, val);
              }}
            >
              <SelectTrigger><SelectValue placeholder="Select domain" /></SelectTrigger>
              <SelectContent>
                {domains.map((d) => (
                  <SelectItem key={d.id} value={d.id}>
                    {d.title} ({d.duration_months}mo)
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Application Status *</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="pending">pending</SelectItem>
                <SelectItem value="approved">approved</SelectItem>
                <SelectItem value="rejected">rejected</SelectItem>
                <SelectItem value="completed">completed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <Label>Start Date</Label>
              <Input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
            </div>
            <div>
              <Label>End Date</Label>
              <Input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
            </div>
          </div>

          <Button type="button" variant="outline" size="sm" onClick={() => recalculateEndDate()} className="w-full text-xs">
            Auto-Calculate End Date from Domain Duration
          </Button>

          <Button type="submit" disabled={saving || !userId || !domainId} className="w-full">
            {saving ? "Saving..." : initial ? "Save Application Changes" : "Create Application"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ── 6. Submission Form Dialog (Create / Edit) ──
export function SubmissionFormDialog({
  open,
  onOpenChange,
  initial,
  applications,
  tasks,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initial: AdminSubmission | null;
  applications: AdminApplication[];
  tasks: AdminTask[];
  onSave: (values: {
    application_id: string;
    task_id: string;
    submission_url: string;
    status: string;
    feedback: string | null;
  }) => Promise<void>;
}) {
  const [applicationId, setApplicationId] = useState("");
  const [taskId, setTaskId] = useState("");
  const [submissionUrl, setSubmissionUrl] = useState("");
  const [status, setStatus] = useState("approved");
  const [feedback, setFeedback] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    if (initial) {
      setApplicationId(initial.application_id);
      setTaskId(initial.task_id);
      setSubmissionUrl(initial.submission_url);
      setStatus(initial.status);
      setFeedback(initial.feedback || "");
    } else {
      const firstApp = applications[0];
      setApplicationId(firstApp?.id || "");
      const matchingTasks = firstApp ? tasks.filter((t) => t.domain_id === firstApp.domain_id) : [];
      setTaskId(matchingTasks[0]?.id || tasks[0]?.id || "");
      setSubmissionUrl("");
      setStatus("approved");
      setFeedback("");
    }
  }, [open, initial, applications, tasks]);

  const activeApp = applications.find((a) => a.id === applicationId);
  const filteredTasks = activeApp
    ? tasks.filter((t) => t.domain_id === activeApp.domain_id)
    : tasks;
  const selectableTasks = filteredTasks.length > 0 ? filteredTasks : tasks;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicationId || !taskId || !submissionUrl.trim() || saving) return;
    setSaving(true);
    await onSave({
      application_id: applicationId,
      task_id: taskId,
      submission_url: submissionUrl.trim(),
      status,
      feedback: feedback.trim() || null,
    });
    setSaving(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{initial ? "Edit Task Submission" : "Add Task Submission"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {initial ? (
            <div className="rounded-lg bg-muted/40 border border-border px-3 py-2 text-xs">
              <span className="text-muted-foreground block">Student Application</span>
              <span className="font-semibold text-foreground">
                {initial.appProfile?.full_name || "Unknown"} ({initial.appProfile?.email || initial.application_id})
              </span>
            </div>
          ) : (
            <div>
              <Label>Student Application *</Label>
              <Select
                value={applicationId}
                onValueChange={(val) => {
                  setApplicationId(val);
                  const chosen = applications.find((a) => a.id === val);
                  const nextTasks = chosen ? tasks.filter((t) => t.domain_id === chosen.domain_id) : tasks;
                  setTaskId(nextTasks[0]?.id || tasks[0]?.id || "");
                }}
              >
                <SelectTrigger><SelectValue placeholder="Select student application" /></SelectTrigger>
                <SelectContent>
                  {applications.map((a) => (
                    <SelectItem key={a.id} value={a.id}>
                      {a.profile?.full_name || a.profile?.email || "Student"} - {a.domain?.title || "Domain"}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <div>
            <Label>Task *</Label>
            <Select value={taskId} onValueChange={setTaskId}>
              <SelectTrigger><SelectValue placeholder="Select task" /></SelectTrigger>
              <SelectContent>
                {selectableTasks.map((t) => (
                  <SelectItem key={t.id} value={t.id}>
                    W{t.week_number}: {t.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Project / Submission URL *</Label>
            <Input
              value={submissionUrl}
              onChange={(e) => setSubmissionUrl(e.target.value)}
              placeholder="https://github.com/username/project"
              required
            />
          </div>

          <div>
            <Label>Review Status *</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="pending">pending</SelectItem>
                <SelectItem value="approved">approved</SelectItem>
                <SelectItem value="rejected">rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Admin Feedback</Label>
            <Textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Review notes or feedback for the student..."
              rows={3}
            />
          </div>

          <Button type="submit" disabled={saving || !applicationId || !taskId || !submissionUrl.trim()} className="w-full">
            {saving ? "Saving..." : initial ? "Save Submission Changes" : "Create Submission"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ── 7. Certificate Form Dialog (Create / Edit) ──
export function CertificateFormDialog({
  open,
  onOpenChange,
  initial,
  profiles,
  domains,
  eligibleAppsForNewCert,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initial: AdminCertificate | null;
  profiles: AdminProfileSummary[];
  domains: AdminDomain[];
  eligibleAppsForNewCert: AdminApplication[];
  onSave: (values: {
    application_id: string;
    domain_id: string;
    user_id: string;
    student_name: string;
    domain_name: string;
    duration_text: string;
    issue_date: string | null;
  }) => Promise<void>;
}) {
  const [studentSearch, setStudentSearch] = useState("");
  const [applicationId, setApplicationId] = useState("");
  const [domainId, setDomainId] = useState("");
  const [userId, setUserId] = useState("");
  const [studentName, setStudentName] = useState("");
  const [domainName, setDomainName] = useState("");
  const [durationText, setDurationText] = useState("");
  const [issueDate, setIssueDate] = useState("");
  const [saving, setSaving] = useState(false);

  const selectStudent = (nextUserId: string, preferredApp?: AdminApplication) => {
    setUserId(nextUserId);
    const prof = profiles.find((p) => p.user_id === nextUserId);
    const studentApps = eligibleAppsForNewCert.filter((a) => a.user_id === nextUserId);
    const app = preferredApp || studentApps[0];

    setStudentName(prof?.full_name || prof?.email || app?.profile?.full_name || app?.profile?.email || "Student");
    if (app) {
      setApplicationId(app.id);
      setDomainId(app.domain_id);
      setDomainName(app.domain?.title || "");
      const months = app.domain?.duration_months || 1;
      setDurationText(`${months} ${months === 1 ? "month" : "months"}`);
    } else {
      setApplicationId("");
      const fallbackDomain = domains[0];
      setDomainId(fallbackDomain?.id || "");
      setDomainName(fallbackDomain?.title || "");
      const months = fallbackDomain?.duration_months || 1;
      setDurationText(`${months} ${months === 1 ? "month" : "months"}`);
    }
    setIssueDate((prev) => prev || getTodayYmd());
  };

  useEffect(() => {
    if (!open) return;
    setStudentSearch("");
    if (initial) {
      setApplicationId(initial.application_id);
      setDomainId("");
      setUserId(initial.user_id);
      setStudentName(initial.student_name);
      setDomainName(initial.domain_name);
      setDurationText(initial.duration_text);
      setIssueDate(initial.issue_date ? initial.issue_date.slice(0, 10) : getTodayYmd());
    } else if (profiles.length > 0) {
      const firstReadyApp = eligibleAppsForNewCert[0];
      if (firstReadyApp) {
        selectStudent(firstReadyApp.user_id, firstReadyApp);
      } else {
        selectStudent(profiles[0].user_id);
      }
    } else if (eligibleAppsForNewCert.length > 0) {
      selectStudent(eligibleAppsForNewCert[0].user_id, eligibleAppsForNewCert[0]);
    } else {
      setApplicationId("");
      setDomainId(domains[0]?.id || "");
      setUserId("");
      setStudentName("");
      setDomainName(domains[0]?.title || "");
      const months = domains[0]?.duration_months || 1;
      setDurationText(`${months} ${months === 1 ? "month" : "months"}`);
      setIssueDate(getTodayYmd());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initial]);

  const filteredProfiles = profiles.filter((p) => {
    const q = studentSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      (p.full_name || "").toLowerCase().includes(q) ||
      (p.email || "").toLowerCase().includes(q) ||
      p.user_id.toLowerCase().includes(q)
    );
  });

  const selectedStudentUncertifiedApps = eligibleAppsForNewCert.filter((a) => a.user_id === userId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !studentName.trim() ||
      !domainName.trim() ||
      !durationText.trim() ||
      (!initial && !userId) ||
      (!initial && !applicationId && !domainId) ||
      saving
    ) {
      return;
    }
    setSaving(true);
    await onSave({
      application_id: applicationId,
      domain_id: domainId,
      user_id: userId,
      student_name: studentName.trim(),
      domain_name: domainName.trim(),
      duration_text: durationText.trim(),
      issue_date: issueDate || null,
    });
    setSaving(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{initial ? "Edit Certificate Details" : "Issue Certificate"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {!initial && (
            <>
              <div className="space-y-2">
                <Label>Select Student ({profiles.length} total) *</Label>
                <Input
                  value={studentSearch}
                  onChange={(e) => setStudentSearch(e.target.value)}
                  placeholder="Filter students by name or email..."
                  className="text-xs h-9"
                />
                {filteredProfiles.length === 0 ? (
                  <p className="text-xs text-muted-foreground">No matching students found.</p>
                ) : (
                  <Select value={userId} onValueChange={(val) => selectStudent(val)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a student" />
                    </SelectTrigger>
                    <SelectContent>
                      {filteredProfiles.map((p) => {
                        const pendingCertCount = eligibleAppsForNewCert.filter((a) => a.user_id === p.user_id).length;
                        return (
                          <SelectItem key={p.user_id} value={p.user_id}>
                            {p.full_name || "Unnamed"} ({p.email || p.user_id.slice(0, 8)})
                            {pendingCertCount > 0 ? " • Has Application" : ""}
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                )}
              </div>

              {selectedStudentUncertifiedApps.length > 0 && (
                <div>
                  <Label>Application / Internship Record</Label>
                  <Select
                    value={applicationId || "__direct__"}
                    onValueChange={(val) => {
                      if (val === "__direct__") {
                        setApplicationId("");
                        const dom = domains.find((d) => d.id === domainId) || domains[0];
                        if (dom) {
                          setDomainId(dom.id);
                          setDomainName(dom.title);
                          setDurationText(`${dom.duration_months} ${dom.duration_months === 1 ? "month" : "months"}`);
                        }
                      } else {
                        const matched = selectedStudentUncertifiedApps.find((a) => a.id === val);
                        if (matched) selectStudent(userId, matched);
                      }
                    }}
                  >
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {selectedStudentUncertifiedApps.map((a) => (
                        <SelectItem key={a.id} value={a.id}>
                          Existing: {a.domain?.title || "Domain"} ({a.status})
                        </SelectItem>
                      ))}
                      <SelectItem value="__direct__">+ Create New Completed Application</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              {!applicationId && (
                <div>
                  <Label>Internship Domain *</Label>
                  <Select
                    value={domainId}
                    onValueChange={(val) => {
                      setDomainId(val);
                      const dom = domains.find((d) => d.id === val);
                      if (dom) {
                        setDomainName(dom.title);
                        setDurationText(`${dom.duration_months} ${dom.duration_months === 1 ? "month" : "months"}`);
                      }
                    }}
                  >
                    <SelectTrigger><SelectValue placeholder="Select domain" /></SelectTrigger>
                    <SelectContent>
                      {domains.map((d) => (
                        <SelectItem key={d.id} value={d.id}>
                          {d.title} ({d.duration_months}mo)
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
            </>
          )}

          <div>
            <Label>Student Name (Printed on Certificate) *</Label>
            <Input value={studentName} onChange={(e) => setStudentName(e.target.value)} required />
          </div>
          <div>
            <Label>Domain / Program Name (Printed) *</Label>
            <Input value={domainName} onChange={(e) => setDomainName(e.target.value)} required />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <Label>Duration Text *</Label>
              <Input
                value={durationText}
                onChange={(e) => setDurationText(e.target.value)}
                placeholder="e.g. 2 months (8 Weeks)"
                required
              />
            </div>
            <div>
              <Label>Issue Date</Label>
              <Input type="date" value={issueDate} onChange={(e) => setIssueDate(e.target.value)} />
            </div>
          </div>

          <Button
            type="submit"
            disabled={
              saving ||
              !studentName.trim() ||
              !domainName.trim() ||
              !durationText.trim() ||
              (!initial && !userId) ||
              (!initial && !applicationId && !domainId)
            }
            className="w-full"
          >
            {saving ? "Saving..." : initial ? "Save Certificate Changes" : "Issue Certificate"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
