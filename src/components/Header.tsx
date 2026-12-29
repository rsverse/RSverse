import { useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  LogOut,
  LayoutDashboard,
  ChevronDown,
  GraduationCap,
  BookOpen,
  Award,
  ShieldCheck,
  Briefcase,
  Calendar,
  Mail,
  Info,
  FileText,
  User,
  Settings,
  Key,
  Search,
  LayoutGrid,
  ArrowRight,
  Code,
  Smartphone,
  Bot,
  Cloud,
  Shield,
  Database,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import {
  CS_IT_CATEGORIES,
  CS_IT_DOMAIN_CATALOG,
  type CsItCategoryId,
} from "@/lib/domainCatalog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const CATEGORY_ICONS: Record<CsItCategoryId, typeof Code> = {
  "web-software": Code,
  mobile: Smartphone,
  "data-ai": Bot,
  "cloud-devops": Cloud,
  cybersecurity: Shield,
  "core-emerging": Database,
};

const companyAndResourceLinks = [
  {
    label: "Learning Resources",
    path: "/resources",
    icon: BookOpen,
    description: "Self-learning guides and checklists",
  },
  {
    label: "Certifications",
    path: "/certifications",
    icon: Award,
    description: "Recognized credential programs",
  },
  {
    label: "About Us",
    path: "/about",
    icon: Info,
    description: "Our mission and platform standards",
  },
  {
    label: "Our History",
    path: "/history",
    icon: Calendar,
    description: "Platform milestones and growth",
  },
  {
    label: "Blog",
    path: "/blog",
    icon: FileText,
    description: "Engineering updates and guides",
  },
  {
    label: "Contact",
    path: "/contact",
    icon: Mail,
    description: "Get in touch with our team",
  },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobileSection, setExpandedMobileSection] = useState<string | null>("internships");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAdmin, signOut } = useAuth();

  const avatarUrl = user?.user_metadata?.avatar_url;
  const initials = user?.user_metadata?.full_name
    ? user.user_metadata.full_name
        .split(" ")
        .map((n: string) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : user?.email?.slice(0, 2).toUpperCase() || "U";

  const handleSignOut = async () => {
    await signOut();
    setMobileOpen(false);
    navigate("/login");
  };

  const isPathActive = (path: string) => location.pathname === path.split("?")[0];

  const isResourcesActive = companyAndResourceLinks.some((item) => isPathActive(item.path));

  const quickSearchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const domainHits = CS_IT_DOMAIN_CATALOG.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.skills.some((s) => s.toLowerCase().includes(q))
    )
      .slice(0, 5)
      .map((d) => ({
        label: d.title,
        meta: `${d.duration_months} mo`,
        href: `/internships?category=${encodeURIComponent(d.categoryId)}`,
      }));

    const pageHits = [
      { label: "Verify Certificate", meta: "Page", href: "/verify-certificate" },
      { label: "Internship Projects Showcase", meta: "Page", href: "/projects" },
      { label: "Learning Resources", meta: "Page", href: "/resources" },
      { label: "Browse All Internships", meta: "Page", href: "/internships" },
    ].filter((p) => p.label.toLowerCase().includes(q));

    return [...domainHits, ...pageHits].slice(0, 6);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickSearchMatches[0]) {
      navigate(quickSearchMatches[0].href);
      setSearchOpen(false);
      setMobileOpen(false);
      setSearchQuery("");
    } else if (searchQuery.trim()) {
      navigate("/internships");
      setSearchOpen(false);
      setMobileOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-border/80 shadow-[0_1px_12px_-4px_rgba(19,59,118,0.08)]">
      {/* Top Signature Brand Hairline */}
      <div className="h-[3px] w-full bg-brand-gradient" />

      {/* Main Navigation Row */}
      <div className="site-gutter h-[68px] flex items-center justify-between gap-4">
        {/* Brand Lockup */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="h-full flex items-center gap-2 sm:gap-2.5 shrink-0 group py-0"
          aria-label="RSverse Home"
        >
          <img
            src="/android-chrome-192x192.png"
            alt="RSverse emblem"
            className="h-full w-auto py-0 object-contain shrink-0 transition-transform duration-200 group-hover:scale-105"
          />
          <div className="flex flex-col">
            <span className="font-display text-xl xl:text-2xl font-bold leading-none tracking-tight">
              <span className="text-primary">RS</span>
              <span className="text-accent">verse</span>
            </span>
            <span className="hidden sm:block lg:hidden xl:block text-[9.5px] font-semibold tracking-[0.12em] text-muted-foreground uppercase mt-1 leading-none whitespace-nowrap">
              Universe of Internships
            </span>
          </div>
        </Link>

        {/* Desktop Centered Primary Navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-0.5 xl:gap-2">
          {/* Internships Mega Dropdown */}
          <div className="relative group">
            <Link
              to="/internships"
              className={`inline-flex items-center gap-1 xl:gap-1.5 whitespace-nowrap rounded-lg px-2.5 xl:px-3.5 py-2 text-[13px] xl:text-sm font-semibold transition-colors ${
                isPathActive("/internships")
                  ? "bg-primary/[0.08] text-primary"
                  : "text-foreground/85 hover:text-primary hover:bg-surface"
              }`}
            >
              <span>Internships</span>
              <ChevronDown
                size={14}
                className="text-muted-foreground group-hover:text-primary group-hover:rotate-180 transition-transform duration-200"
              />
            </Link>

            <div className="absolute left-0 top-full h-3 w-full" />

            <div className="pointer-events-none group-hover:pointer-events-auto group-focus-within:pointer-events-auto absolute left-0 top-full mt-2 w-[500px] rounded-2xl bg-white text-foreground border border-border/90 p-3 shadow-elevated opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-150 origin-top-left scale-95 group-hover:scale-100 z-50">
              <Link
                to="/internships"
                className="flex items-center justify-between rounded-xl bg-surface/90 border border-border/70 px-3.5 py-2.5 mb-2.5 hover:border-primary/35 transition-colors group/all"
              >
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-lg bg-brand-gradient text-white flex items-center justify-center shrink-0">
                    <GraduationCap size={18} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-foreground group-hover/all:text-primary transition-colors">
                      Explore All 24 CS &amp; IT Domains
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      Admin-approved cohorts with real deadlines and certificates
                    </div>
                  </div>
                </div>
                <ArrowRight
                  size={15}
                  className="text-primary shrink-0 group-hover/all:translate-x-0.5 transition-transform"
                />
              </Link>

              <div className="grid grid-cols-2 gap-1.5">
                {CS_IT_CATEGORIES.map((cat) => {
                  const Icon = CATEGORY_ICONS[cat.id];
                  return (
                    <Link
                      key={cat.id}
                      to={`/internships?category=${encodeURIComponent(cat.id)}`}
                      className="flex items-start gap-2.5 rounded-xl p-2 hover:bg-surface transition-colors"
                    >
                      <div className="h-8 w-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                        <Icon size={15} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-foreground leading-tight truncate">
                          {cat.shortLabel}
                        </div>
                        <div className="text-[11px] text-muted-foreground mt-0.5 line-clamp-1">
                          {cat.label}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          <Link
            to="/projects"
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 xl:px-3.5 py-2 text-[13px] xl:text-sm font-semibold transition-colors ${
              isPathActive("/projects")
                ? "bg-primary/[0.08] text-primary"
                : "text-foreground/85 hover:text-primary hover:bg-surface"
            }`}
          >
            <Briefcase size={15} className={`hidden xl:inline-block shrink-0 ${isPathActive("/projects") ? "text-primary" : "text-muted-foreground"}`} />
            <span>Projects</span>
          </Link>

          <Link
            to="/verify-certificate"
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 xl:px-3.5 py-2 text-[13px] xl:text-sm font-semibold transition-colors ${
              isPathActive("/verify-certificate")
                ? "bg-accent/10 text-accent"
                : "text-foreground/85 hover:text-accent hover:bg-surface"
            }`}
          >
            <ShieldCheck size={15} className="hidden xl:inline-block shrink-0 text-accent" />
            <span>Verify Cert</span>
          </Link>

          {/* Resources & Company Dropdown */}
          <div className="relative group">
            <button
              type="button"
              className={`inline-flex items-center gap-1 xl:gap-1.5 whitespace-nowrap rounded-lg px-2.5 xl:px-3.5 py-2 text-[13px] xl:text-sm font-semibold transition-colors ${
                isResourcesActive
                  ? "bg-primary/[0.08] text-primary"
                  : "text-foreground/85 hover:text-primary hover:bg-surface"
              }`}
            >
              <span>Resources</span>
              <ChevronDown
                size={14}
                className="text-muted-foreground group-hover:text-primary group-hover:rotate-180 transition-transform duration-200"
              />
            </button>

            <div className="absolute left-0 top-full h-3 w-full" />

            <div className="pointer-events-none group-hover:pointer-events-auto group-focus-within:pointer-events-auto absolute right-0 top-full mt-2 w-72 rounded-2xl bg-white text-foreground border border-border/90 p-2 shadow-elevated opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-150 origin-top-right scale-95 group-hover:scale-100 z-50">
              <div className="grid gap-1">
                {companyAndResourceLinks.map((subItem) => {
                  const Icon = subItem.icon;
                  const subActive = isPathActive(subItem.path);
                  return (
                    <Link
                      key={subItem.path}
                      to={subItem.path}
                      className={`flex items-center gap-3 p-2.5 rounded-xl hover:bg-surface transition-colors ${
                        subActive ? "bg-surface text-primary" : "text-foreground"
                      }`}
                    >
                      <div className="h-8 w-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        <Icon size={15} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold leading-tight">{subItem.label}</div>
                        <div className="text-[11px] text-muted-foreground mt-0.5 line-clamp-1">
                          {subItem.description}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </nav>

        {/* Right Actions: Search + Auth / Portal */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            className={`inline-flex items-center gap-2 h-9 px-2.5 xl:px-3.5 rounded-lg border text-xs font-medium transition-colors ${
              searchOpen
                ? "border-primary/40 bg-primary/[0.06] text-primary"
                : "border-border/80 bg-surface/70 hover:bg-surface hover:border-primary/30 text-muted-foreground hover:text-foreground"
            }`}
            aria-label="Toggle site search"
            aria-expanded={searchOpen}
          >
            <Search size={15} className="text-primary shrink-0" />
            <span className="hidden xl:inline">Search tracks...</span>
          </button>

          <div className="hidden sm:block h-5 w-px bg-border/80" />

          {user ? (
            <>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-1.5 whitespace-nowrap h-9 px-3 xl:px-3.5 rounded-lg bg-primary text-white text-xs sm:text-sm font-semibold shadow-sm hover:bg-[#0F2F60] transition-colors"
              >
                <LayoutGrid size={15} />
                <span className="hidden sm:inline">{isAdmin ? "Admin" : "Dashboard"}</span>
              </Link>

              <DropdownMenu>
                <DropdownMenuTrigger
                  aria-label="Account menu"
                  className="flex items-center justify-center h-9 w-9 rounded-full bg-surface text-primary border border-primary/20 hover:border-primary/50 transition-colors focus:outline-none overflow-hidden shadow-xs"
                >
                  {avatarUrl ? (
                    <img src={avatarUrl} alt="Profile" className="h-full w-full object-cover" />
                  ) : (
                    <span className="font-bold text-xs">{initials}</span>
                  )}
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem asChild>
                    <Link to="/dashboard" className="flex items-center gap-2 cursor-pointer w-full">
                      {isAdmin ? <LayoutDashboard size={16} /> : <GraduationCap size={16} />}
                      {isAdmin ? "Admin Dashboard" : "Dashboard"}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/dashboard/settings" className="flex items-center gap-2 cursor-pointer w-full">
                      <Settings size={16} />
                      Settings
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/dashboard/settings?tab=profile" className="flex items-center gap-2 cursor-pointer w-full">
                      <User size={16} />
                      Edit Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/dashboard/settings?tab=security" className="flex items-center gap-2 cursor-pointer w-full">
                      <Key size={16} />
                      Reset Password
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={handleSignOut}
                    className="flex items-center gap-2 text-destructive focus:text-destructive cursor-pointer w-full"
                  >
                    <LogOut size={16} />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="hidden sm:inline-flex items-center whitespace-nowrap h-9 px-2.5 xl:px-3.5 rounded-lg text-[13px] xl:text-sm font-semibold text-primary hover:bg-primary/[0.06] transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-1.5 whitespace-nowrap h-9 px-3 sm:px-3.5 xl:px-4 rounded-lg bg-brand-gradient text-white text-xs xl:text-sm font-semibold shadow-sm hover:opacity-95 transition-opacity"
              >
                <span>Apply Now</span>
                <ArrowRight size={14} className="hidden xl:inline" />
              </Link>
            </>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="lg:hidden h-9 w-9 rounded-lg border border-border/80 flex items-center justify-center text-foreground hover:bg-surface transition-colors"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* Expandable Search Panel */}
      {searchOpen && (
        <div className="site-gutter bg-white border-t border-border/80 py-3.5 shadow-md">
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 max-w-3xl mx-auto">
            <Search size={16} className="text-primary shrink-0" />
            <Input
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search CS & IT domains, skills, projects, or pages..."
              className="h-9 text-sm flex-1"
            />
            <Button type="submit" size="sm" className="bg-primary text-white hover:bg-[#0F2F60]">
              Go
            </Button>
            <Button
              type="button"
              size="icon"
              variant="ghost"
              onClick={() => {
                setSearchOpen(false);
                setSearchQuery("");
              }}
              aria-label="Close search"
              className="h-9 w-9"
            >
              <X size={16} />
            </Button>
          </form>
          {quickSearchMatches.length > 0 && (
            <div className="max-w-3xl mx-auto mt-2.5 grid sm:grid-cols-2 gap-1.5">
              {quickSearchMatches.map((m) => (
                <Link
                  key={`${m.href}-${m.label}`}
                  to={m.href}
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchQuery("");
                  }}
                  className="flex items-center justify-between rounded-lg border border-border/70 bg-surface px-3 py-2 text-xs hover:border-primary/40 hover:text-primary transition-colors"
                >
                  <span className="font-semibold truncate">{m.label}</span>
                  <span className="text-[11px] text-muted-foreground shrink-0 ml-2">{m.meta}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden site-gutter bg-white border-t border-border/80 py-4 space-y-3 max-h-[82vh] overflow-y-auto shadow-lg">
          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-2">
            <Link
              to="/projects"
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold ${
                isPathActive("/projects")
                  ? "border-primary/40 bg-primary/[0.06] text-primary"
                  : "border-border/70 bg-surface/60 text-foreground"
              }`}
            >
              <Briefcase size={15} className="text-primary shrink-0" />
              Projects
            </Link>
            <Link
              to="/verify-certificate"
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold ${
                isPathActive("/verify-certificate")
                  ? "border-accent/40 bg-accent/[0.06] text-accent"
                  : "border-border/70 bg-surface/60 text-foreground"
              }`}
            >
              <ShieldCheck size={15} className="text-accent shrink-0" />
              Verify Cert
            </Link>
          </div>

          {/* Internships Accordion */}
          <div className="border-b border-border/60 pb-2">
            <button
              type="button"
              onClick={() =>
                setExpandedMobileSection(
                  expandedMobileSection === "internships" ? null : "internships"
                )
              }
              className="flex items-center justify-between w-full py-2 text-sm font-bold text-primary"
            >
              <span>Internships (24 CS &amp; IT Domains)</span>
              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${
                  expandedMobileSection === "internships" ? "rotate-180" : ""
                }`}
              />
            </button>
            {expandedMobileSection === "internships" && (
              <div className="pl-2 space-y-1 pb-1">
                <Link
                  to="/internships"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 py-2 text-xs font-bold text-accent"
                >
                  <GraduationCap size={15} className="shrink-0" />
                  Browse All 24 Domains
                </Link>
                {CS_IT_CATEGORIES.map((cat) => {
                  const Icon = CATEGORY_ICONS[cat.id];
                  return (
                    <Link
                      key={cat.id}
                      to={`/internships?category=${encodeURIComponent(cat.id)}`}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2.5 py-1.5 text-xs font-medium text-foreground hover:text-primary"
                    >
                      <Icon size={14} className="text-primary shrink-0" />
                      {cat.shortLabel}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Resources & Company Accordion */}
          <div className="border-b border-border/60 pb-2">
            <button
              type="button"
              onClick={() =>
                setExpandedMobileSection(
                  expandedMobileSection === "resources" ? null : "resources"
                )
              }
              className="flex items-center justify-between w-full py-2 text-sm font-bold text-primary"
            >
              <span>Resources &amp; Company</span>
              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${
                  expandedMobileSection === "resources" ? "rotate-180" : ""
                }`}
              />
            </button>
            {expandedMobileSection === "resources" && (
              <div className="pl-2 space-y-1 pb-1">
                {companyAndResourceLinks.map((subItem) => {
                  const Icon = subItem.icon;
                  return (
                    <Link
                      key={subItem.path}
                      to={subItem.path}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2.5 py-1.5 text-xs font-medium text-foreground hover:text-primary"
                    >
                      <Icon size={14} className="text-primary shrink-0" />
                      {subItem.label}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Mobile Auth / Account Footer */}
          <div className="pt-1 space-y-2">
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 py-2 text-sm font-bold text-primary"
                >
                  {isAdmin ? <LayoutDashboard size={17} /> : <GraduationCap size={17} />}
                  {isAdmin ? "Admin Panel" : "Dashboard"}
                </Link>
                <Link
                  to="/dashboard/settings"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 py-2 text-sm font-semibold text-muted-foreground hover:text-foreground"
                >
                  <Settings size={17} /> Settings
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="flex items-center gap-2 w-full text-left py-2 text-sm font-semibold text-destructive"
                >
                  <LogOut size={17} /> Sign Out
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-1">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="text-center rounded-lg border border-primary/30 text-primary px-4 py-2.5 text-xs font-semibold"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="text-center rounded-lg bg-brand-gradient text-white px-4 py-2.5 text-xs font-semibold"
                >
                  Apply Now
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
