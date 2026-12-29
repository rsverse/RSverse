import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, Video, FileText, PlayCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

type ResourceGuide = {
  title: string;
  summary: string;
  checklist: string[];
};

type ResourceCategory = {
  title: string;
  icon: typeof BookOpen;
  desc: string;
  items: ResourceGuide[];
};

const categories: ResourceCategory[] = [
  {
    title: "Documentation",
    icon: BookOpen,
    desc: "Step-by-step written guides for all tech stacks.",
    items: [
      {
        title: "React & Next.js Guide",
        summary: "Component architecture, hooks, client/server routing, and form validation patterns used in frontend tasks.",
        checklist: [
          "Structure reusable UI components and hooks",
          "Handle loading, empty, and error states cleanly",
          "Deploy preview builds on Vercel or Netlify",
        ],
      },
      {
        title: "Node.js API Basics",
        summary: "REST endpoint design, request validation, authentication middleware, and error handling.",
        checklist: [
          "Design clean CRUD routes and status codes",
          "Validate request bodies before database writes",
          "Keep API secrets in environment variables",
        ],
      },
      {
        title: "Database Schema Design",
        summary: "Relational modeling, foreign keys, row-level security, and indexing for PostgreSQL and Supabase.",
        checklist: [
          "Normalize tables and define foreign-key constraints",
          "Restrict reads and writes with row-level security policies",
          "Index columns used for filtering and joins",
        ],
      },
    ],
  },
  {
    title: "Video Tutorials",
    icon: Video,
    desc: "Guided walkthroughs and setup tutorials.",
    items: [
      {
        title: "Building a Fullstack App",
        summary: "End-to-end walkthrough connecting a React frontend to a hosted PostgreSQL backend with authentication.",
        checklist: [
          "Initialize Vite + TypeScript workspace",
          "Wire user sign-up, login, and protected dashboard routes",
          "Verify CRUD flows before submitting task links",
        ],
      },
      {
        title: "State Management Deep Dive",
        summary: "Managing server cache with React Query alongside local component state without stale UI bugs.",
        checklist: [
          "Separate server state from transient form state",
          "Invalidate cached queries after mutations",
          "Handle optimistic feedback and retries",
        ],
      },
      {
        title: "Deploying to Production",
        summary: "Environment variable configuration, SPA rewrite rules, and production build checks.",
        checklist: [
          "Run typechecks and production build locally",
          "Configure SPA fallback routing",
          "Verify deployed URLs before submission",
        ],
      },
    ],
  },
  {
    title: "Project Briefs",
    icon: FileText,
    desc: "Detailed requirements for internship projects.",
    items: [
      {
        title: "E-Commerce Dashboard",
        summary: "Build an admin inventory, order tracking, and revenue dashboard with filterable tables.",
        checklist: [
          "Product listing with search and category filters",
          "Order status workflow and responsive table layout",
          "Host repository on GitHub with clear README",
        ],
      },
      {
        title: "Real-Time Chat App",
        summary: "Create a responsive messaging application with authentication and persistent message history.",
        checklist: [
          "User login and conversation rooms",
          "Instant message updates and timestamps",
          "Mobile-friendly responsive layout",
        ],
      },
      {
        title: "Portfolio Generator",
        summary: "Build a customizable developer portfolio builder with live preview and shareable public URL.",
        checklist: [
          "Editable bio, skills, and project cards",
          "Responsive grid across phone, tablet, and desktop",
          "Live hosted demo URL",
        ],
      },
    ],
  },
  {
    title: "Career & Prep",
    icon: PlayCircle,
    desc: "Preparation guides for interviews and reviews.",
    items: [
      {
        title: "Resume Building",
        summary: "How to present internship projects with measurable outcomes and verified links.",
        checklist: [
          "Link live demos and clean GitHub repositories",
          "Describe technical decisions concisely",
          "Include your verifiable RSverse certificate ID",
        ],
      },
      {
        title: "Interview Prep",
        summary: "Common frontend, backend, and database questions asked during technical screenings.",
        checklist: [
          "Explain data flow and auth boundaries in your projects",
          "Walk through edge cases and error handling",
          "Practice debugging live code cleanly",
        ],
      },
      {
        title: "System Architecture",
        summary: "Designing reliable web systems with proper caching, pagination, and access control.",
        checklist: [
          "Understand client, API, and database responsibilities",
          "Avoid N+1 queries and oversized bundles",
          "Validate inputs on both client and server",
        ],
      },
    ],
  },
];

const Resources = () => {
  const [selectedCategory, setSelectedCategory] = useState<ResourceCategory | null>(null);
  const [selectedGuide, setSelectedGuide] = useState<ResourceGuide | null>(null);

  const openGuide = (cat: ResourceCategory, guide?: ResourceGuide) => {
    setSelectedCategory(cat);
    setSelectedGuide(guide || cat.items[0]);
  };

  return (
    <div className="pt-16 sm:pt-20 pb-16 min-h-screen w-full">
      <div className="site-gutter">
        <div className="text-center mb-12 sm:mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4"
          >
            Learning <span className="text-primary">Resources</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto"
          >
            Guides, walkthrough checklists, and project briefs to help you complete your internship tasks.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 w-full">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 + 0.2 }}
              className="bg-card border border-border/50 rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-all flex flex-col"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <cat.icon size={24} />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold">{cat.title}</h2>
                  <p className="text-sm text-muted-foreground">{cat.desc}</p>
                </div>
              </div>
              <ul className="space-y-2.5 mt-4 flex-1">
                {cat.items.map((item) => (
                  <li key={item.title}>
                    <button
                      type="button"
                      onClick={() => openGuide(cat, item)}
                      className="flex items-center gap-2 text-sm text-left hover:text-primary cursor-pointer transition-colors w-full py-1"
                    >
                      <div className="h-1.5 w-1.5 rounded-full bg-primary/50 shrink-0" />
                      <span>{item.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => openGuide(cat)}
                className="mt-6 text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1 self-start"
              >
                Open {cat.title} <ArrowRight size={15} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <Dialog
        open={Boolean(selectedCategory && selectedGuide)}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedCategory(null);
            setSelectedGuide(null);
          }
        }}
      >
        <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display">{selectedGuide?.title}</DialogTitle>
            <DialogDescription>{selectedCategory?.title}</DialogDescription>
          </DialogHeader>

          {selectedCategory && selectedGuide && (
            <div className="space-y-5">
              <div className="flex flex-wrap gap-1.5">
                {selectedCategory.items.map((item) => (
                  <Button
                    key={item.title}
                    type="button"
                    size="sm"
                    variant={item.title === selectedGuide.title ? "default" : "outline"}
                    onClick={() => setSelectedGuide(item)}
                    className="text-xs h-7"
                  >
                    {item.title}
                  </Button>
                ))}
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">{selectedGuide.summary}</p>

              <div className="rounded-xl border border-border/60 bg-muted/20 p-4 space-y-2.5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                  Recommended Checklist
                </h4>
                <ul className="space-y-2">
                  {selectedGuide.checklist.map((step) => (
                    <li key={step} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                <Button asChild size="sm">
                  <Link to="/internships">Browse Internships</Link>
                </Button>
                <Button asChild size="sm" variant="outline">
                  <Link to="/dashboard/tasks">Go to My Tasks</Link>
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Resources;
