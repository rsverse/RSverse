import { useEffect, useMemo, useState } from "react";
import { Bell, Search, Menu, Settings, User, Key, LogOut } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { DashboardSidebarContent } from "@/components/DashboardSidebar";
import { useAuth } from "@/hooks/useAuth";
import { useStudentInternship } from "@/hooks/useStudentInternship";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const quickNavItems = [
  { label: "Dashboard Overview", sub: "Page", href: "/dashboard" },
  { label: "My Internship & Timeline", sub: "Page", href: "/dashboard/internship" },
  { label: "Tasks & Project Submissions", sub: "Page", href: "/dashboard/tasks" },
  { label: "Skill Assessments", sub: "Page", href: "/dashboard/assessments" },
  { label: "Overall Progress", sub: "Page", href: "/dashboard/progress" },
  { label: "Certificates", sub: "Page", href: "/dashboard/certificates" },
  { label: "Profile & Settings", sub: "Page", href: "/dashboard/settings" },
  { label: "Help & Support", sub: "Page", href: "/dashboard/support" },
];

const DashboardTopNav = () => {
  const { user, signOut } = useAuth();
  const { pendingApp, currentApp, tasks, submissions, assessments, assessmentResults, currentCertificate, completion } =
    useStudentInternship();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  const initials = user?.user_metadata?.full_name
    ? user.user_metadata.full_name
        .split(" ")
        .map((n: string) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : user?.email?.slice(0, 2).toUpperCase() || "U";

  const displayName = user?.user_metadata?.full_name || user?.email || "Student";
  const avatarUrl = user?.user_metadata?.avatar_url;

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const items = [
      ...quickNavItems,
      ...tasks.map((t) => ({
        label: t.title,
        sub: `Week ${t.week_number} Task`,
        href: "/dashboard/tasks",
      })),
      ...assessments.map((a) => ({
        label: a.title,
        sub: "Assessment",
        href: "/dashboard/assessments",
      })),
      ...(currentCertificate
        ? [
            {
              label: `Certificate: ${currentCertificate.domain_name}`,
              sub: "Certificate",
              href: `/certificate/${currentCertificate.id}`,
            },
          ]
        : []),
    ];
    return items
      .filter((item) => item.label.toLowerCase().includes(q) || item.sub.toLowerCase().includes(q))
      .slice(0, 6);
  }, [searchQuery, tasks, assessments, currentCertificate]);

  const notifications = useMemo(() => {
    const list: { title: string; detail: string; href: string }[] = [];
    if (pendingApp) {
      list.push({
        title: "Application pending approval",
        detail: `${pendingApp.domain?.title || "Internship"} is under Admin review`,
        href: "/dashboard/internship",
      });
    }
    if (currentApp && completion) {
      const rejectedCount = submissions.filter((s) => s.status === "rejected").length;
      if (rejectedCount > 0) {
        list.push({
          title: `${rejectedCount} task submission(s) rejected`,
          detail: "Open Tasks to update and resubmit",
          href: "/dashboard/tasks",
        });
      }
      const unsubmittedTasks = tasks.length - completion.approvedTasksCount;
      if (unsubmittedTasks > 0) {
        list.push({
          title: `${unsubmittedTasks} domain task(s) remaining`,
          detail: currentApp.domain?.title || "Active internship",
          href: "/dashboard/tasks",
        });
      }
      const remainingAssessments = assessments.length - completion.passedAssessmentsCount;
      if (remainingAssessments > 0) {
        const failedCount = assessmentResults.filter((r) => r.status === "failed").length;
        list.push({
          title: `${remainingAssessments} assessment(s) to pass`,
          detail: failedCount > 0 ? "Includes assessments available for retake" : "Complete before timeline ends",
          href: "/dashboard/assessments",
        });
      }
      if (completion.isEligibleForCertificate && !currentCertificate) {
        list.push({
          title: "Ready for Admin certificate approval",
          detail: "All requirements and timeline complete",
          href: "/dashboard/certificates",
        });
      }
    }
    if (currentCertificate) {
      list.push({
        title: "Certificate issued",
        detail: `${currentCertificate.domain_name} is ready to download`,
        href: `/certificate/${currentCertificate.id}`,
      });
    }
    return list;
  }, [
    pendingApp,
    currentApp,
    completion,
    submissions,
    tasks,
    assessments,
    assessmentResults,
    currentCertificate,
  ]);

  return (
    <header className="flex h-14 w-full shrink-0 items-center gap-3 sm:gap-4 border-b border-border/60 bg-card px-3 sm:px-4 md:px-6">
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="lg:hidden h-9 w-9 shrink-0">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0 w-64 border-r-0">
          <DashboardSidebarContent onNavigate={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>
      <Link to="/" className="flex items-center gap-2 lg:hidden shrink-0">
        <img src="/android-chrome-192x192.png" alt="RSverse Logo" className="w-7 h-7 rounded-md object-contain bg-white border border-border/60 p-0.5" />
        <span className="font-display font-bold text-primary">
          RSverse
        </span>
      </Link>
      <div className="w-full flex-1">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (searchResults[0]) {
              navigate(searchResults[0].href);
              setSearchQuery("");
              setSearchOpen(false);
            }
          }}
          className="relative hidden sm:flex items-center max-w-sm"
        >
          <Search className="absolute left-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            value={searchQuery}
            onFocus={() => setSearchOpen(true)}
            onBlur={() => setTimeout(() => setSearchOpen(false), 150)}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setSearchOpen(true);
            }}
            placeholder="Search tasks, assessments, pages..."
            className="w-full bg-muted/50 pl-9 border-none h-9 rounded-lg focus-visible:ring-1 text-sm"
          />
          {searchOpen && searchQuery.trim().length > 0 && (
            <div className="absolute left-0 right-0 top-10 z-50 rounded-xl border border-border bg-card shadow-lg overflow-hidden">
              {searchResults.length === 0 ? (
                <div className="px-3 py-2.5 text-xs text-muted-foreground">No matching items</div>
              ) : (
                searchResults.map((item) => (
                  <button
                    key={`${item.href}-${item.label}`}
                    type="button"
                    onMouseDown={() => {
                      navigate(item.href);
                      setSearchQuery("");
                      setSearchOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 hover:bg-muted/60 transition-colors flex items-center justify-between gap-2"
                  >
                    <span className="text-xs font-medium text-foreground truncate">{item.label}</span>
                    <span className="text-[10px] text-muted-foreground shrink-0">{item.sub}</span>
                  </button>
                ))
              )}
            </div>
          )}
        </form>
      </div>
      <div className="flex items-center gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="relative text-muted-foreground hover:text-foreground h-9 w-9"
            >
              <Bell className="h-4 w-4" />
              {notifications.length > 0 && (
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 border-2 border-card" />
              )}
              <span className="sr-only">Notifications</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-72">
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {notifications.length === 0 ? (
              <div className="px-3 py-4 text-xs text-muted-foreground text-center">
                No new alerts right now.
              </div>
            ) : (
              notifications.map((note, idx) => (
                <DropdownMenuItem key={idx} asChild>
                  <Link to={note.href} className="cursor-pointer flex flex-col items-start gap-0.5 py-2">
                    <span className="text-xs font-semibold text-foreground">{note.title}</span>
                    <span className="text-[11px] text-muted-foreground">{note.detail}</span>
                  </Link>
                </DropdownMenuItem>
              ))
            )}
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="flex items-center gap-2.5 border-l border-border/60 pl-3 cursor-pointer hover:opacity-80 transition-opacity outline-none">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary/20 to-accent flex items-center justify-center text-primary font-bold text-xs border border-primary/20 overflow-hidden">
                {avatarUrl ? (
                  <img src={avatarUrl} alt="Profile" className="h-full w-full object-cover" />
                ) : (
                  initials
                )}
              </div>
              <div className="hidden md:flex flex-col text-left">
                <span className="text-sm font-semibold leading-none text-foreground">
                  {displayName}
                </span>
                <span className="text-[11px] text-muted-foreground mt-0.5">Student</span>
              </div>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link to="/dashboard/settings" className="cursor-pointer w-full flex items-center">
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/dashboard/settings?tab=profile" className="cursor-pointer w-full flex items-center">
                <User className="mr-2 h-4 w-4" />
                Edit Profile
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/dashboard/settings?tab=security" className="cursor-pointer w-full flex items-center">
                <Key className="mr-2 h-4 w-4" />
                Reset Password
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={signOut} className="cursor-pointer text-red-600 focus:text-red-600 focus:bg-red-100 dark:focus:bg-red-900/20 flex items-center">
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

export default DashboardTopNav;
