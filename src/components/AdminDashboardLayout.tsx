
import { useState, useEffect } from "react";
import { Link, Outlet, useLocation, Navigate, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  LayoutDashboard,
  Users,
  Briefcase,
  BookOpen,
  FolderKanban,
  Award,
  History as HistoryIcon,
  BarChart3,
  Settings,
  Menu,
  Bell,
  Search,
  User,
  LogOut,
  ChevronRight,
  LifeBuoy
} from "lucide-react";

const adminNavLinks = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Students", href: "/dashboard/students", icon: Users },
  { name: "Internships", href: "/dashboard/internships", icon: Briefcase },
  { name: "Blog", href: "/dashboard/blog", icon: BookOpen },
  { name: "Projects", href: "/dashboard/projects", icon: FolderKanban },
  { name: "Certifications", href: "/dashboard/certifications", icon: Award },
  { name: "History", href: "/dashboard/history", icon: HistoryIcon },
  { name: "Reports", href: "/dashboard/reports", icon: BarChart3 },
  { name: "Support Tickets", href: "/dashboard/support", icon: LifeBuoy },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

const AdminDashboardLayout = () => {
  const { user, isAdmin, loading, signOut, setViewAsStudent } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const { data: adminAlerts } = useQuery({
    queryKey: ["admin-alerts"],
    enabled: Boolean(user && isAdmin),
    queryFn: async () => {
      const [{ count: pendingApps }, { count: pendingSubs }, { count: openTickets }] =
        await Promise.all([
          supabase
            .from("internship_applications")
            .select("*", { count: "exact", head: true })
            .eq("status", "pending"),
          supabase
            .from("internship_submissions")
            .select("*", { count: "exact", head: true })
            .eq("status", "pending"),
          supabase
            .from("support_tickets")
            .select("*", { count: "exact", head: true })
            .or("status.is.null,status.eq.open"),
        ]);
      return {
        pendingApps: pendingApps || 0,
        pendingSubs: pendingSubs || 0,
        openTickets: openTickets || 0,
      };
    },
  });

  const totalAlerts =
    (adminAlerts?.pendingApps || 0) +
    (adminAlerts?.pendingSubs || 0) +
    (adminAlerts?.openTickets || 0);

  // Close sidebar on path changes
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 rounded-full border-4 border-primary/30 border-t-primary animate-spin" />
          <p className="text-sm text-muted-foreground font-medium">Loading Admin Portal...</p>
        </div>
      </div>
    );
  }

  if (!user || !isAdmin) {
    return <Navigate to="/login" replace />;
  }

  const initials = user?.user_metadata?.full_name
    ? user.user_metadata.full_name
        .split(" ")
        .map((n: string) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : user?.email?.slice(0, 2).toUpperCase() || "AD";

  const displayName = user?.user_metadata?.full_name || user?.email?.split("@")[0] || "Administrator";

  const isActive = (href: string) => {
    if (href === "/dashboard") {
      return location.pathname === href;
    }
    return location.pathname.startsWith(href);
  };

  const getBreadcrumbLabel = () => {
    const current = adminNavLinks.find(link => {
      if (link.href === "/dashboard") {
        return location.pathname === link.href;
      }
      return location.pathname.startsWith(link.href);
    });
    return current ? current.name : "Admin";
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-card">
      <div className="flex h-16 shrink-0 items-center px-6 border-b border-border/60">
        <Link to="/" className="flex items-center gap-2.5">
          <img src="/android-chrome-192x192.png" alt="RSverse Logo" className="w-8 h-8 rounded-lg object-contain bg-white border border-border/60 p-0.5" />
          <div className="flex flex-col">
            <span className="font-display text-base font-bold text-primary leading-none">
              RSverse
            </span>
            <span className="text-[9px] font-semibold tracking-wider text-accent uppercase mt-0.5">
              Admin Panel
            </span>
          </div>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-6">
        <div>
          <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Main Menu</p>
          <div className="space-y-1">
            {adminNavLinks.slice(0, 7).map((link) => {
              const Icon = link.icon;
              const active = isActive(link.href);
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                    active
                      ? "bg-primary/10 text-primary shadow-sm"
                      : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                  }`}
                >
                  <Icon className={`h-[18px] w-[18px] ${active ? "text-primary" : "text-muted-foreground/70"}`} />
                  {link.name}
                </Link>
              );
            })}
          </div>
        </div>

        <div>
          <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Analytics & Config</p>
          <div className="space-y-1">
            {adminNavLinks.slice(7).map((link) => {
              const Icon = link.icon;
              const active = isActive(link.href);
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                    active
                      ? "bg-primary/10 text-primary shadow-sm"
                      : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                  }`}
                >
                  <Icon className={`h-[18px] w-[18px] ${active ? "text-primary" : "text-muted-foreground/70"}`} />
                  {link.name}
                </Link>
              );
            })}
          </div>
        </div>


      </nav>

      <div className="p-4 border-t border-border/60">
        <div className="flex items-center justify-between p-2 rounded-xl bg-muted/40">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary/20 to-accent flex items-center justify-center text-primary font-bold text-xs border border-primary/20 shrink-0">
              {initials}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-semibold leading-none text-foreground truncate">
                {displayName}
              </span>
              <span className="text-[10px] text-muted-foreground mt-1">
                Admin
              </span>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => signOut()}
            className="text-muted-foreground hover:text-destructive h-8 w-8 rounded-lg shrink-0"
            title="Sign Out"
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen w-full overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 flex-col border-r border-border/60 bg-card lg:flex h-full shrink-0">
        <SidebarContent />
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 w-full min-w-0 overflow-hidden">
        {/* Top Navbar */}
        <header className="flex h-14 w-full shrink-0 items-center gap-3 sm:gap-4 border-b border-border/60 bg-card px-3 sm:px-4 md:px-6">
          {/* Mobile Navigation Trigger */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden h-9 w-9 shrink-0">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-64 border-r-0">
              <SidebarContent />
            </SheetContent>
          </Sheet>

          {/* Mobile Logo */}
          <Link to="/" className="flex items-center gap-2 lg:hidden">
            <img src="/android-chrome-192x192.png" alt="RSverse Logo" className="w-7 h-7 rounded-md object-contain bg-white border border-border/60 p-0.5" />
            <span className="font-display font-bold text-primary">
              RSverse
            </span>
          </Link>

          {/* Student View Toggle (Text Reveal Button) */}
          <div className="hidden sm:flex items-center">
            <Button
              variant="outline"
              onClick={() => {
                if (setViewAsStudent) setViewAsStudent(true);
                navigate('/dashboard');
              }}
              className="group relative flex items-center justify-start overflow-hidden rounded-full w-9 h-9 hover:w-[140px] transition-all duration-300 ease-in-out bg-primary/10 border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground mr-4 px-0"
              title="Switch to Student View"
            >
              <div className="w-9 h-9 flex items-center justify-center shrink-0">
                <User className="h-4 w-4" />
              </div>
              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap text-xs font-medium pr-3">
                Student View
              </span>
            </Button>
          </div>

          {/* Breadcrumbs */}
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <span className="hidden sm:inline">Admin</span>
            <ChevronRight className="h-3.5 w-3.5 hidden sm:inline" />
            <span className="font-medium text-foreground">{getBreadcrumbLabel()}</span>
          </div>

          <div className="w-full flex-1" />

          {/* Notifications and Info */}
          <div className="flex items-center gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative text-muted-foreground hover:text-foreground h-9 w-9 rounded-lg"
                >
                  <Bell className="h-4 w-4" />
                  {totalAlerts > 0 && (
                    <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 border-2 border-card" />
                  )}
                  <span className="sr-only">Notifications</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-72">
                <DropdownMenuLabel>Admin Alerts</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {totalAlerts === 0 ? (
                  <div className="px-3 py-4 text-xs text-muted-foreground text-center">
                    No pending items right now.
                  </div>
                ) : (
                  <>
                    {(adminAlerts?.pendingApps || 0) > 0 && (
                      <DropdownMenuItem asChild>
                        <Link to="/dashboard/internships" className="cursor-pointer flex flex-col items-start gap-0.5 py-2">
                          <span className="text-xs font-semibold text-foreground">
                            {adminAlerts?.pendingApps} pending application(s)
                          </span>
                          <span className="text-[11px] text-muted-foreground">Review in Internship Management</span>
                        </Link>
                      </DropdownMenuItem>
                    )}
                    {(adminAlerts?.pendingSubs || 0) > 0 && (
                      <DropdownMenuItem asChild>
                        <Link to="/dashboard/internships" className="cursor-pointer flex flex-col items-start gap-0.5 py-2">
                          <span className="text-xs font-semibold text-foreground">
                            {adminAlerts?.pendingSubs} pending task review(s)
                          </span>
                          <span className="text-[11px] text-muted-foreground">Open Submissions tab</span>
                        </Link>
                      </DropdownMenuItem>
                    )}
                    {(adminAlerts?.openTickets || 0) > 0 && (
                      <DropdownMenuItem asChild>
                        <Link to="/dashboard/support" className="cursor-pointer flex flex-col items-start gap-0.5 py-2">
                          <span className="text-xs font-semibold text-foreground">
                            {adminAlerts?.openTickets} open support ticket(s)
                          </span>
                          <span className="text-[11px] text-muted-foreground">Respond in Support Tickets</span>
                        </Link>
                      </DropdownMenuItem>
                    )}
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            <div className="h-8 w-px bg-border/60 hidden sm:block" />
            <Link
              to="/dashboard/settings"
              className="hidden sm:flex items-center gap-2 text-xs bg-primary/10 text-primary border border-primary/20 px-2.5 py-1 rounded-full font-semibold hover:bg-primary/15 transition-colors"
            >
              Portal Admin
            </Link>
          </div>
        </header>

        {/* Content Outlet */}
        <main className="flex-1 w-full overflow-y-auto overflow-x-hidden p-3 sm:p-5 md:p-6 lg:p-8 bg-surface">
          <div className="w-full space-y-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboardLayout;
