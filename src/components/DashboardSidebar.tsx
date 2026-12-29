import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Briefcase,
  ClipboardList,
  CheckSquare,
  BarChart,
  Award,
  User,
  LifeBuoy,
} from "lucide-react";

const navLinks = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "My Internship", href: "/dashboard/internship", icon: Briefcase },
  { name: "Assessments", href: "/dashboard/assessments", icon: ClipboardList },
  { name: "Tasks", href: "/dashboard/tasks", icon: CheckSquare },
  { name: "Progress", href: "/dashboard/progress", icon: BarChart },
  { name: "Certificates", href: "/dashboard/certificates", icon: Award },
  { name: "Profile", href: "/dashboard/profile", icon: User },
  { name: "Support", href: "/dashboard/support", icon: LifeBuoy },
];

export const DashboardSidebarContent = ({ onNavigate }: { onNavigate?: () => void }) => {
  const location = useLocation();

  const isActive = (href: string) => {
    if (href === "/dashboard") {
      return location.pathname === href;
    }
    return location.pathname.startsWith(href);
  };

  return (
    <div className="flex flex-col h-full bg-card">
      <div className="flex h-16 shrink-0 items-center px-6 border-b border-border/60">
        <Link to="/" onClick={onNavigate} className="flex items-center gap-2.5">
          <img src="/android-chrome-192x192.png" alt="RSverse Logo" className="w-8 h-8 rounded-lg object-contain bg-white border border-border/60 p-0.5" />
          <div className="flex flex-col">
            <span className="font-display text-base font-bold text-primary leading-none">
              RSverse
            </span>
            <span className="text-[9px] font-semibold tracking-wider text-accent uppercase mt-0.5">
              Student Portal
            </span>
          </div>
        </Link>
      </div>
      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {navLinks.map((link) => {
          const Icon = link.icon;
          const active = isActive(link.href);
          return (
            <Link
              key={link.name}
              to={link.href}
              onClick={onNavigate}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                active
                  ? "bg-primary/10 text-primary shadow-sm"
                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
              }`}
            >
              <Icon
                className={`h-[18px] w-[18px] ${
                  active ? "text-primary" : "text-muted-foreground/70"
                }`}
              />
              {link.name}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-border/60">
        <Link
          to="/"
          onClick={onNavigate}
          className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors px-3 py-2"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
};

const DashboardSidebar = () => {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-border/60 bg-card lg:flex h-full">
      <DashboardSidebarContent />
    </aside>
  );
};

export default DashboardSidebar;
