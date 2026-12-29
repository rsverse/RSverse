import { ReactNode, useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import {
  Clock,
  BookOpen,
  CheckCircle,
  ArrowRight,
  Search,
  Layers,
  RefreshCw,
  CheckSquare,
  FileCheck2,
  X,
  Code,
  Smartphone,
  Bot,
  Cloud,
  Shield,
  Database,
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import {
  buildApplicantFormDefaults,
  summarizeUserApplications,
} from "@/lib/internshipCompletion";
import {
  CS_IT_CATEGORIES,
  CS_IT_DOMAIN_CATALOG,
  type CsItCategoryId,
  getCategoryMeta,
  getDomainCategory,
  getDomainSkills,
  getUnseededCatalogEntries,
  groupDomainsByCategory,
  syncCsItCatalog,
} from "@/lib/domainCatalog";

type Domain = {
  id: string;
  title: string;
  description: string | null;
  duration_months: number;
  is_active: boolean | null;
};

type UserApplication = {
  id: string;
  domain_id: string;
  status: string;
};

const CATEGORY_ICONS: Record<CsItCategoryId, typeof Code> = {
  "web-software": Code,
  mobile: Smartphone,
  "data-ai": Bot,
  "cloud-devops": Cloud,
  cybersecurity: Shield,
  "core-emerging": Database,
};

function getFlexCardBasis(itemCount: number): string {
  if (itemCount === 1) return "w-full";
  if (itemCount === 2) return "w-full sm:w-[calc(50%-0.625rem)]";
  if (itemCount === 3) return "w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)]";
  return "w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)] xl:w-[calc(25%-0.9375rem)]";
}

type DomainCardProps = {
  title: string;
  description: string;
  durationMonths: number;
  categoryId: CsItCategoryId;
  skills: string[];
  tasksCount: number;
  quizzesLabel: string;
  index: number;
  totalInSection: number;
  mutedPreview?: boolean;
  action: ReactNode;
};

const DomainShowcaseCard = ({
  title,
  description,
  durationMonths,
  categoryId,
  skills,
  tasksCount,
  quizzesLabel,
  index,
  totalInSection,
  mutedPreview = false,
  action,
}: DomainCardProps) => {
  const Icon = CATEGORY_ICONS[categoryId] || Code;
  const catMeta = getCategoryMeta(categoryId);
  const isSingle = totalInSection === 1;
  const basisClass = getFlexCardBasis(totalInSection);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay: Math.min(index * 0.035, 0.22), ease: "easeOut" }}
      className={`${basisClass} group relative overflow-hidden rounded-2xl border border-border/80 ${
        mutedPreview ? "bg-brand-card opacity-95" : "bg-brand-card"
      } brand-card-hover flex ${isSingle ? "flex-col md:flex-row md:items-center md:justify-between" : "flex-col"}`}
    >
      {/* Top logo-color accent bar */}
      <div className="absolute inset-x-0 top-0 h-1 bg-brand-gradient opacity-80 group-hover:opacity-100 transition-opacity" />

      {/* Ambient orbital ring motif in logo colors (primary & accent) */}
      <div className="pointer-events-none select-none absolute -right-10 -top-10 h-36 w-36 opacity-[0.11] group-hover:opacity-[0.22] transition-all duration-700 group-hover:scale-110 group-hover:rotate-12">
        <div className="absolute inset-0 rounded-full border-2 border-primary/70 border-t-transparent border-l-transparent" />
        <div className="absolute inset-3 rounded-full border border-accent/80 border-b-transparent" />
      </div>

      <div className={`relative z-10 flex-1 flex flex-col ${isSingle ? "p-5 sm:p-6 md:pr-4" : "p-5 sm:p-6"} space-y-3.5`}>
        {/* Icon + Duration row */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-10 w-10 rounded-xl bg-brand-gradient text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform duration-300">
              <Icon size={18} />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-primary/85 block truncate">
                {catMeta.shortLabel}
              </span>
              <h3 className="font-display text-base sm:text-lg font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                {title}
              </h3>
            </div>
          </div>
          <Badge
            variant="outline"
            className="shrink-0 border-accent/30 bg-accent/10 text-accent font-semibold text-[11px] flex items-center gap-1"
          >
            <Clock size={11} /> {durationMonths} {durationMonths === 1 ? "mo" : "mos"}
          </Badge>
        </div>

        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed flex-1">
          {description}
        </p>

        {skills.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-primary/15 bg-primary/[0.04] px-2 py-0.5 text-[11px] font-medium text-foreground/85 group-hover:border-primary/30 transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        <div className="rounded-xl border border-border/70 bg-background/75 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <CheckSquare size={12} className="text-primary" /> {tasksCount} {tasksCount === 1 ? "task" : "tasks"}
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium">
            <FileCheck2 size={12} className="text-accent" /> {quizzesLabel}
          </span>
        </div>
      </div>

      <div className={`relative z-10 ${isSingle ? "px-5 pb-5 md:py-6 md:pr-6 md:pl-0 md:w-56 shrink-0" : "px-5 pb-5 pt-0"}`}>
        {action}
      </div>
    </motion.div>
  );
};

const Internships = () => {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = searchParams.get("category") || "all";
  const isValidCat = CS_IT_CATEGORIES.some((c) => c.id === initialCategory);

  const [domains, setDomains] = useState<Domain[]>([]);
  const [taskCounts, setTaskCounts] = useState<Record<string, number>>({});
  const [assessmentCounts, setAssessmentCounts] = useState<Record<string, number>>({});
  const [userApps, setUserApps] = useState<UserApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [applying, setApplying] = useState<string | null>(null);
  const [selectedDomain, setSelectedDomain] = useState<Domain | null>(null);
  const [formData, setFormData] = useState({ full_name: "", email: "", phone: "", college: "" });
  const [hasActiveInternship, setHasActiveInternship] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>(isValidCat ? initialCategory : "all");
  const [selectedDuration, setSelectedDuration] = useState<string>("all");

  useEffect(() => {
    const paramCat = searchParams.get("category") || "all";
    if (paramCat === "all" || CS_IT_CATEGORIES.some((c) => c.id === paramCat)) {
      setSelectedCategory(paramCat);
    }
  }, [searchParams]);

  const fetchDomains = useCallback(async () => {
    setLoading(true);
    const [{ data }, { data: tasksData }, { data: assessData }] = await Promise.all([
      supabase.from("internship_domains").select("*").eq("is_active", true).order("title"),
      supabase.from("internship_tasks").select("domain_id"),
      supabase.from("internship_assessments").select("domain_id").eq("is_active", true),
    ]);

    setDomains(data || []);

    const tCounts: Record<string, number> = {};
    (tasksData || []).forEach((row) => {
      tCounts[row.domain_id] = (tCounts[row.domain_id] || 0) + 1;
    });
    setTaskCounts(tCounts);

    const aCounts: Record<string, number> = {};
    (assessData || []).forEach((row) => {
      aCounts[row.domain_id] = (aCounts[row.domain_id] || 0) + 1;
    });
    setAssessmentCounts(aCounts);

    if (user) {
      const [{ data: apps }, { data: profile }] = await Promise.all([
        supabase
          .from("internship_applications")
          .select("id, domain_id, status")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false }),
        supabase
          .from("profiles")
          .select("full_name, email, phone, company")
          .eq("user_id", user.id)
          .maybeSingle(),
      ]);

      const appsList = apps || [];
      setUserApps(appsList);
      setHasActiveInternship(summarizeUserApplications(appsList).hasActiveInternship);
      setFormData(buildApplicantFormDefaults(profile, user));
    } else {
      setUserApps([]);
      setHasActiveInternship(false);
      setFormData({ full_name: "", email: "", phone: "", college: "" });
    }
    setLoading(false);
  }, [user]);

  useEffect(() => {
    fetchDomains();
  }, [fetchDomains]);

  const handleCategoryChange = (catId: string) => {
    setSelectedCategory(catId);
    if (catId === "all") {
      searchParams.delete("category");
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: catId }, { replace: true });
    }
  };

  const handleAdminCatalogSync = async () => {
    if (!isAdmin || syncing) return;
    setSyncing(true);
    const [{ data: allDom }, { data: allTasks }, { data: allAssess }, { data: allQs }] = await Promise.all([
      supabase.from("internship_domains").select("id, title"),
      supabase.from("internship_tasks").select("domain_id"),
      supabase.from("internship_assessments").select("id, domain_id"),
      supabase.from("assessment_questions").select("assessment_id"),
    ]);

    const result = await syncCsItCatalog(
      supabase,
      allDom || [],
      allTasks || [],
      allAssess || [],
      allQs || []
    );

    if (result.error) {
      toast({ title: "Catalog sync failed", description: result.error, variant: "destructive" });
    } else {
      toast({
        title: "CS & IT Catalog Synced",
        description: `Added ${result.addedDomains} domains, ${result.addedTasks} tasks, and ${result.addedAssessments} quizzes.`,
      });
      await fetchDomains();
    }
    setSyncing(false);
  };

  const openApplyForm = async (domain: Domain) => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (hasActiveInternship) {
      toast({
        title: "One Internship at a Time",
        description: "You already have a pending or active internship. Finish it before applying for another domain.",
        variant: "destructive",
      });
      return;
    }
    const { data: latestProfile } = await supabase
      .from("profiles")
      .select("full_name, email, phone, company")
      .eq("user_id", user.id)
      .maybeSingle();
    setFormData(buildApplicantFormDefaults(latestProfile, user));
    setSelectedDomain(domain);
  };

  const handleApply = async () => {
    if (!user || !selectedDomain) return;
    const trimmedName = formData.full_name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPhone = formData.phone.trim();
    const trimmedCollege = formData.college.trim();

    if (!trimmedName || !trimmedEmail) {
      toast({ title: "Please fill in your name and email", variant: "destructive" });
      return;
    }
    setApplying(selectedDomain.id);

    const { data: sessionData } = await supabase.auth.getSession();
    if (!sessionData.session) {
      setApplying(null);
      toast({
        title: "Session expired",
        description: "Please sign in again before applying.",
        variant: "destructive",
      });
      navigate("/login");
      return;
    }

    // Re-check latest profile + active internship rule server-side right before applying
    const [{ data: existingProfile }, { data: activeApps }] = await Promise.all([
      supabase
        .from("profiles")
        .select("id, is_blocked")
        .eq("user_id", user.id)
        .maybeSingle(),
      supabase
        .from("internship_applications")
        .select("id, domain_id, status")
        .eq("user_id", user.id)
        .in("status", ["pending", "approved"]),
    ]);

    if (existingProfile?.is_blocked) {
      setApplying(null);
      toast({
        title: "Account suspended",
        description: "Your account is currently blocked. Contact support for help.",
        variant: "destructive",
      });
      return;
    }

    if ((activeApps || []).length > 0) {
      setApplying(null);
      setSelectedDomain(null);
      await fetchDomains();
      toast({
        title: "One Internship at a Time",
        description: "You already have a pending or active internship. Complete it before applying to another domain.",
        variant: "destructive",
      });
      return;
    }

    // Auto-create or update student profile with edited Name, Email, Mobile, and College
    const profilePayload = {
      full_name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone || null,
      company: trimmedCollege || null,
      is_approved: true,
    };

    const { error: profileError } = existingProfile
      ? await supabase.from("profiles").update(profilePayload).eq("user_id", user.id)
      : await supabase.from("profiles").insert({ user_id: user.id, ...profilePayload });

    if (profileError) {
      setApplying(null);
      toast({
        title: "Could not save your profile details",
        description: profileError.message,
        variant: "destructive",
      });
      return;
    }

    // Sync editable details to auth metadata so header/sidebar reflect edits immediately
    await supabase.auth.updateUser({
      data: {
        full_name: trimmedName,
        phone: trimmedPhone,
        company: trimmedCollege,
      },
    });

    // All new internship applications start pending until an Admin approves them
    const { error } = await supabase.from("internship_applications").insert({
      user_id: user.id,
      domain_id: selectedDomain.id,
      status: "pending",
    });
    if (error) {
      const isRlsError =
        error.code === "42501" || error.message.toLowerCase().includes("row-level security");
      toast({
        title: isRlsError ? "Database permission blocked application" : "Application Blocked",
        description: isRlsError
          ? "Supabase RLS prevented inserting this application. Please ask the Admin to run supabase/fix_internship_rls_policies.sql in Supabase SQL Editor."
          : error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Application Submitted!",
        description: "Profile updated & application sent for Admin approval. Your timeline will start once approved.",
      });
      setSelectedDomain(null);
      await fetchDomains();
    }
    setApplying(null);
  };

  const unseededCatalog = useMemo(() => getUnseededCatalogEntries(domains), [domains]);

  const matchesFilters = (title: string, description: string | null, durationMonths: number, skills: string[]) => {
    const catId = getDomainCategory(title, description);
    if (selectedCategory !== "all" && catId !== selectedCategory) return false;
    if (selectedDuration !== "all" && String(durationMonths) !== selectedDuration) return false;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    const catLabel = getCategoryMeta(catId).label.toLowerCase();
    return (
      title.toLowerCase().includes(q) ||
      (description || "").toLowerCase().includes(q) ||
      catLabel.includes(q) ||
      skills.some((s) => s.toLowerCase().includes(q))
    );
  };

  const filteredActiveDomains = useMemo(
    () =>
      domains.filter((d) =>
        matchesFilters(d.title, d.description, d.duration_months, getDomainSkills(d.title))
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [domains, selectedCategory, selectedDuration, searchQuery]
  );

  const groupedActive = useMemo(
    () => groupDomainsByCategory(filteredActiveDomains),
    [filteredActiveDomains]
  );

  const filteredUnseeded = useMemo(
    () =>
      unseededCatalog.filter((spec) =>
        matchesFilters(spec.title, spec.description, spec.duration_months, spec.skills)
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [unseededCatalog, selectedCategory, selectedDuration, searchQuery]
  );

  const groupedUnseeded = useMemo(
    () => groupDomainsByCategory(filteredUnseeded),
    [filteredUnseeded]
  );

  const categoryTotals = useMemo(() => {
    const counts: Record<CsItCategoryId, number> = {
      "web-software": 0,
      mobile: 0,
      "data-ai": 0,
      "cloud-devops": 0,
      cybersecurity: 0,
      "core-emerging": 0,
    };
    domains.forEach((d) => {
      const id = getDomainCategory(d.title, d.description);
      counts[id]++;
    });
    unseededCatalog.forEach((spec) => {
      counts[spec.categoryId]++;
    });
    return counts;
  }, [domains, unseededCatalog]);

  const totalDisplayedCatalog = domains.length + unseededCatalog.length;
  const userSummary = useMemo(() => summarizeUserApplications(userApps), [userApps]);
  const activeDomainTitle = useMemo(() => {
    if (!userSummary.activeOrPendingApp) return null;
    return (
      domains.find((d) => d.id === userSummary.activeOrPendingApp!.domain_id)?.title ||
      "Selected Internship"
    );
  }, [domains, userSummary]);

  return (
    <div className="py-10 sm:py-14 lg:py-18 w-full">
      <div className="site-gutter space-y-8">
        {/* Brand Orbital Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="relative overflow-hidden rounded-2xl border border-primary/15 bg-brand-card p-6 sm:p-10 text-center space-y-3 shadow-card"
        >
          <div className="pointer-events-none select-none absolute -left-16 -top-16 h-56 w-56 rounded-full border border-primary/15" />
          <div className="pointer-events-none select-none absolute -right-14 -bottom-16 h-52 w-52 rounded-full border-2 border-accent/15 border-dashed" />
          <div className="relative z-10 space-y-3">
            <Badge
              variant="outline"
              className="border-primary/25 bg-background/80 text-primary px-3.5 py-1 text-xs font-semibold shadow-sm"
            >
              {totalDisplayedCatalog} CS & IT Internship Domains • {CS_IT_CATEGORIES.length} Specializations
            </Badge>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
              CS & IT <span className="text-gradient">Internship Programs</span>
            </h1>
            <p className="text-muted-foreground max-w-3xl mx-auto text-sm sm:text-base">
              Pick a specialization across Software Engineering, Mobile & Games, Data & AI, Cloud & DevOps, Cybersecurity, or Core CS.
              Once approved by an admin, your timeline, weekly projects, and quiz unlock automatically.
            </p>
          </div>
        </motion.div>

        {/* Admin quick-sync bar if any catalog entries remain unseeded */}
        {isAdmin && unseededCatalog.length > 0 && (
          <div className="w-full rounded-xl border border-primary/30 bg-brand-card p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-foreground">
                Admin Notice: {unseededCatalog.length} CS & IT catalog domain(s) are not yet in Supabase
              </p>
              <p className="text-xs text-muted-foreground">
                Publish all {CS_IT_DOMAIN_CATALOG.length} CS & IT tracks with starter weekly tasks and MCQ assessments so students can apply directly.
              </p>
            </div>
            <Button onClick={handleAdminCatalogSync} disabled={syncing} className="w-full sm:w-auto gap-2 shrink-0 bg-brand-gradient text-white hover:opacity-95">
              <RefreshCw size={15} className={syncing ? "animate-spin" : ""} />
              {syncing ? "Syncing Catalog..." : `Sync All ${CS_IT_DOMAIN_CATALOG.length} CS & IT Domains`}
            </Button>
          </div>
        )}

        {/* Current Student Application Status Banner (1 internship at a time rule) */}
        {user && userSummary.activeOrPendingApp && (
          <div className="w-full rounded-xl border border-primary/25 bg-brand-card p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-foreground">
                {userSummary.activeOrPendingApp.status === "pending"
                  ? `Pending Approval: ${activeDomainTitle}`
                  : `Active Internship: ${activeDomainTitle}`}
              </p>
              <p className="text-xs text-muted-foreground">
                {userSummary.activeOrPendingApp.status === "pending"
                  ? "Only one internship can be started at a time. Once an Admin approves or reviews your request, your workspace will unlock."
                  : "Only one internship runs at a time. Complete this program to unlock applying for your next CS & IT domain."}
              </p>
            </div>
            <Button size="sm" onClick={() => navigate("/dashboard/internship")} className="shrink-0 bg-brand-gradient text-white hover:opacity-95 gap-1.5">
              <ArrowRight size={14} /> Open My Internship
            </Button>
          </div>
        )}

        {user && !userSummary.hasActiveInternship && userSummary.completedCount > 0 && (
          <div className="w-full rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-foreground flex items-center gap-2">
                <CheckCircle size={16} className="text-emerald-600" />
                {userSummary.completedCount} Internship{userSummary.completedCount > 1 ? "s" : ""} Completed — Ready for Next Domain
              </p>
              <p className="text-xs text-muted-foreground">
                You have finished your previous internship and can now apply for another domain below.
              </p>
            </div>
            <Button size="sm" variant="outline" onClick={() => navigate("/dashboard/certificates")} className="shrink-0 border-primary/30 text-primary hover:bg-primary/5 hover:text-primary">
              View Certificates
            </Button>
          </div>
        )}

        {/* Filter Controls */}
        <div className="w-full space-y-4 rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-card">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by domain or skill (e.g. React, Python, Docker, Ethical Hacking, SQL)..."
                className="pl-9 w-full"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              {[
                { label: "Any Duration", value: "all" },
                { label: "1 Month", value: "1" },
                { label: "2 Months", value: "2" },
                { label: "3 Months", value: "3" },
              ].map((d) => (
                <Button
                  key={d.value}
                  type="button"
                  size="sm"
                  variant={selectedDuration === d.value ? "default" : "outline"}
                  onClick={() => setSelectedDuration(d.value)}
                  className={
                    selectedDuration === d.value
                      ? "text-xs bg-brand-gradient text-white hover:text-white border-transparent shadow-sm"
                      : "text-xs bg-background text-foreground hover:bg-surface hover:text-primary hover:border-primary/40"
                  }
                >
                  {d.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 pt-1">
            <Button
              type="button"
              size="sm"
              variant={selectedCategory === "all" ? "default" : "outline"}
              onClick={() => handleCategoryChange("all")}
              className={
                selectedCategory === "all"
                  ? "gap-1.5 text-xs bg-brand-gradient text-white hover:text-white border-transparent shadow-sm"
                  : "gap-1.5 text-xs bg-background text-foreground hover:bg-surface hover:text-primary hover:border-primary/40"
              }
            >
              <Layers size={13} /> All Categories ({totalDisplayedCatalog})
            </Button>
            {CS_IT_CATEGORIES.map((cat) => (
              <Button
                key={cat.id}
                type="button"
                size="sm"
                variant={selectedCategory === cat.id ? "default" : "outline"}
                onClick={() => handleCategoryChange(cat.id)}
                className={
                  selectedCategory === cat.id
                    ? "gap-1.5 text-xs bg-brand-gradient text-white hover:text-white border-transparent shadow-sm"
                    : "gap-1.5 text-xs bg-background text-foreground hover:bg-surface hover:text-primary hover:border-primary/40"
                }
              >
                {cat.shortLabel}
                <span className="opacity-80">({categoryTotals[cat.id]})</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Active Live Domains Grouped by Category */}
        {loading ? (
          <div className="flex flex-wrap gap-5 w-full">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)] xl:w-[calc(25%-0.9375rem)] rounded-2xl border border-border bg-brand-card p-6 space-y-3"
              >
                <div className="flex justify-between"><Skeleton className="h-10 w-10 rounded-xl" /><Skeleton className="h-5 w-20 rounded-full" /></div>
                <Skeleton className="h-5 w-2/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-10 w-full rounded-md" />
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-10">
            {groupedActive.length === 0 && groupedUnseeded.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border bg-brand-card p-10 text-center space-y-3">
                <p className="text-base font-medium text-foreground">No matching internship domains found</p>
                <p className="text-sm text-muted-foreground">Try clearing your search or selecting another CS & IT category.</p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedDuration("all");
                    handleCategoryChange("all");
                  }}
                >
                  Reset Filters
                </Button>
              </div>
            ) : (
              <>
                {groupedActive.map(({ category, items }) => (
                  <section key={category.id} className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-3">
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-brand-gradient" />
                          <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                            {category.label}
                          </h2>
                          <Badge className="bg-primary/10 text-primary border border-primary/20 hover:bg-primary/15 text-xs">
                            {items.length} Open
                          </Badge>
                        </div>
                        <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 pl-5">{category.description}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-5 w-full">
                      {items.map((domain, idx) => {
                        const domainApp = userApps.find((a) => a.domain_id === domain.id);
                        const status = domainApp?.status;
                        const tCount = taskCounts[domain.id] || 0;
                        const aCount = assessmentCounts[domain.id] || 0;

                        const actionButton =
                          status === "pending" ? (
                            <Button disabled variant="outline" className="w-full gap-2 border-accent/40 text-accent">
                              <Clock size={16} /> Pending Admin Approval
                            </Button>
                          ) : status === "approved" ? (
                            <Button onClick={() => navigate("/dashboard/internship")} className="w-full gap-2 bg-brand-gradient text-white hover:opacity-95 shadow-sm">
                              <ArrowRight size={16} /> Open Workspace
                            </Button>
                          ) : status === "completed" ? (
                            <Button onClick={() => navigate("/dashboard/certificates")} variant="outline" className="w-full gap-2 border-primary/40 text-primary hover:bg-primary/5 hover:text-primary">
                              <CheckCircle size={16} /> Completed • Certificate
                            </Button>
                          ) : hasActiveInternship ? (
                            <Button disabled variant="outline" className="w-full gap-2 opacity-70">
                              {userSummary.activeOrPendingApp?.status === "pending"
                                ? "Wait for Current Approval"
                                : "Complete Current Internship First"}
                            </Button>
                          ) : (
                            <Button onClick={() => openApplyForm(domain)} className="w-full gap-2 bg-brand-gradient text-white hover:opacity-95 shadow-sm group-hover:shadow-md transition-all">
                              <BookOpen size={16} /> {status === "rejected" ? "Apply Again" : "Apply Now"}
                            </Button>
                          );

                        return (
                          <DomainShowcaseCard
                            key={domain.id}
                            title={domain.title}
                            description={domain.description || "Structured domain internship with project deliverables and assessment."}
                            durationMonths={domain.duration_months}
                            categoryId={category.id}
                            skills={getDomainSkills(domain.title)}
                            tasksCount={tCount}
                            quizzesLabel={`${aCount} ${aCount === 1 ? "quiz" : "quizzes"}`}
                            index={idx}
                            totalInSection={items.length}
                            action={actionButton}
                          />
                        );
                      })}
                    </div>
                  </section>
                ))}

                {/* Upcoming CS & IT tracks not yet pushed to Supabase */}
                {groupedUnseeded.length > 0 && (
                  <div className="space-y-8 pt-4">
                    <div className="rounded-2xl border border-dashed border-primary/30 bg-brand-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h2 className="font-display text-lg font-bold text-foreground">
                          Additional CS & IT Domains ({filteredUnseeded.length})
                        </h2>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          These tracks are part of our CS & IT curriculum and open for student applications as soon as published by an administrator.
                        </p>
                      </div>
                      {isAdmin && (
                        <Button size="sm" onClick={handleAdminCatalogSync} disabled={syncing} className="w-full sm:w-auto gap-1.5 shrink-0 bg-brand-gradient text-white hover:opacity-95">
                          <RefreshCw size={14} className={syncing ? "animate-spin" : ""} />
                          {syncing ? "Publishing..." : "Publish All Now"}
                        </Button>
                      )}
                    </div>

                    {groupedUnseeded.map(({ category, items }) => (
                      <section key={`upcoming-${category.id}`} className="space-y-4">
                        <div className="flex items-center justify-between border-b border-border/70 pb-2.5">
                          <div>
                            <div className="flex items-center gap-2.5">
                              <span className="h-2 w-2 rounded-full bg-brand-gradient opacity-75" />
                              <h3 className="font-display text-lg sm:text-xl font-semibold text-foreground">
                                {category.label}
                              </h3>
                              <Badge variant="outline" className="text-xs border-accent/30 text-accent bg-accent/5">
                                {items.length} Planned
                              </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground mt-0.5 pl-4">{category.description}</p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-5 w-full">
                          {items.map((spec, idx) => (
                            <DomainShowcaseCard
                              key={spec.key}
                              title={spec.title}
                              description={spec.description}
                              durationMonths={spec.duration_months}
                              categoryId={category.id}
                              skills={spec.skills}
                              tasksCount={spec.tasks.length}
                              quizzesLabel={`1 quiz (${spec.questions.length} Qs)`}
                              index={idx}
                              totalInSection={items.length}
                              mutedPreview
                              action={
                                isAdmin ? (
                                  <Button
                                    variant="outline"
                                    onClick={handleAdminCatalogSync}
                                    disabled={syncing}
                                    className="w-full gap-2 border-primary/30 text-primary hover:bg-primary/5"
                                  >
                                    <RefreshCw size={15} className={syncing ? "animate-spin" : ""} /> Publish CS & IT Catalog
                                  </Button>
                                ) : (
                                  <Button disabled variant="outline" className="w-full gap-2 opacity-80 border-primary/20">
                                    <Clock size={15} /> Opening Soon
                                  </Button>
                                )
                              }
                            />
                          ))}
                        </div>
                      </section>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {user && (
          <div className="text-center pt-4">
            <Button variant="outline" onClick={() => navigate("/dashboard")} className="border-primary/25 hover:border-primary/50">
              Go to My Dashboard
            </Button>
          </div>
        )}
      </div>

      {/* Application Form Dialog */}
      <Dialog open={!!selectedDomain} onOpenChange={(open) => !open && setSelectedDomain(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Apply for {selectedDomain?.title}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Duration: {selectedDomain?.duration_months} month(s) • {selectedDomain?.description || "No description"}
            </p>
            <div className="rounded-lg bg-surface border border-border/70 px-3 py-2 text-xs text-muted-foreground">
              Auto-filled from your account. You can update any details below and your profile will be updated automatically.
            </div>
            <div>
              <Label>Full Name *</Label>
              <Input value={formData.full_name} onChange={(e) => setFormData({ ...formData, full_name: e.target.value })} placeholder="Your full name" />
            </div>
            <div>
              <Label>Email *</Label>
              <Input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="your@email.com" />
            </div>
            <div>
              <Label>Mobile / Phone</Label>
              <Input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="+91 XXXXXXXXXX" />
            </div>
            <div>
              <Label>College / University / Company</Label>
              <Input value={formData.college} onChange={(e) => setFormData({ ...formData, college: e.target.value })} placeholder="Your institution" />
            </div>
            <Button onClick={handleApply} disabled={applying === selectedDomain?.id} className="w-full bg-brand-gradient text-white hover:opacity-95">
              {applying === selectedDomain?.id ? "Submitting..." : "Submit Application"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Internships;
