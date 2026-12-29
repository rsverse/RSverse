import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  ExternalLink,
  FolderGit2,
  Layers,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  CS_IT_CATEGORIES,
  type CsItCategoryId,
  INTERNSHIP_SHOWCASE_PROJECTS,
  getCategoryMeta,
  getDomainCategory,
  getFlexCardBasis,
} from "@/lib/domainCatalog";

type DisplayProject = {
  id: string;
  title: string;
  description: string;
  tech_stack: string[];
  categoryId: CsItCategoryId;
  domainLabel: string;
  durationText?: string;
  deliverables?: string[];
  image_url?: string | null;
  live_url?: string | null;
};

const ProjectsPage = () => {
  const { isAdmin } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: cmsProjects, isLoading } = useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("published", true)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const allProjects: DisplayProject[] = useMemo(() => {
    if (cmsProjects && cmsProjects.length > 0) {
      return cmsProjects.map((p) => {
        const matchedSample = INTERNSHIP_SHOWCASE_PROJECTS.find(
          (s) => s.title.toLowerCase() === p.title.toLowerCase()
        );
        const categoryId =
          matchedSample?.categoryId ||
          getDomainCategory(p.title, `${p.description || ""} ${(p.tech_stack || []).join(" ")}`);
        const catMeta = getCategoryMeta(categoryId);
        return {
          id: p.id,
          title: p.title,
          description: p.description || "Hands-on internship capstone project.",
          tech_stack: p.tech_stack || [],
          categoryId,
          domainLabel: matchedSample?.domainTitle || catMeta.shortLabel,
          durationText: matchedSample?.durationText,
          deliverables: matchedSample?.deliverables,
          image_url: p.image_url,
          live_url: p.live_url,
        };
      });
    }

    return INTERNSHIP_SHOWCASE_PROJECTS.map((s) => ({
      id: s.id,
      title: s.title,
      description: s.description,
      tech_stack: s.tech_stack,
      categoryId: s.categoryId,
      domainLabel: s.domainTitle,
      durationText: s.durationText,
      deliverables: s.deliverables,
      live_url: null,
    }));
  }, [cmsProjects]);

  const isUsingShowcaseDefaults = !isLoading && (!cmsProjects || cmsProjects.length === 0);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allProjects.filter((p) => {
      if (selectedCategory !== "all" && p.categoryId !== selectedCategory) return false;
      if (!q) return true;
      const catLabel = getCategoryMeta(p.categoryId).label.toLowerCase();
      return (
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.domainLabel.toLowerCase().includes(q) ||
        catLabel.includes(q) ||
        p.tech_stack.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [allProjects, selectedCategory, searchQuery]);

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    CS_IT_CATEGORIES.forEach((c) => {
      map[c.id] = 0;
    });
    allProjects.forEach((p) => {
      map[p.categoryId] = (map[p.categoryId] || 0) + 1;
    });
    return map;
  }, [allProjects]);

  const basisClass = getFlexCardBasis(filteredProjects.length);

  return (
    <div className="py-10 sm:py-14 lg:py-18 w-full">
      <div className="site-gutter space-y-8">
        {/* Hero Banner in RSverse Logo Colors */}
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
              Internship Capstone Showcase • {allProjects.length} Real-World Tracks
            </Badge>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
              Internship <span className="text-gradient">Projects</span>
            </h1>
            <p className="text-muted-foreground max-w-3xl mx-auto text-sm sm:text-base">
              Preview the practical engineering, AI, cloud, mobile, and security projects interns build during their domain timelines.
              Pick any track below to apply and start shipping similar work.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <Button asChild className="bg-brand-gradient text-white hover:opacity-95 gap-2">
                <Link to="/internships">
                  Browse All 24 Internship Domains <ArrowRight size={16} />
                </Link>
              </Button>
              {isAdmin && isUsingShowcaseDefaults && (
                <Button asChild variant="outline" className="border-primary/30 text-primary hover:bg-primary/5 hover:text-primary gap-1.5">
                  <Link to="/dashboard/projects">
                    <Sparkles size={15} /> Manage / Seed Projects in Admin
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Category Filter & Search */}
        <div className="w-full space-y-4 rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-card">
          <div className="relative w-full">
            <Search className="h-4 w-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects by title, domain, or stack (e.g. React, RAG, Docker, Kotlin, OWASP)..."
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

          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              size="sm"
              variant={selectedCategory === "all" ? "default" : "outline"}
              onClick={() => setSelectedCategory("all")}
              className={
                selectedCategory === "all"
                  ? "gap-1.5 text-xs bg-brand-gradient text-white hover:text-white border-transparent shadow-sm"
                  : "gap-1.5 text-xs bg-background text-foreground hover:bg-surface hover:text-primary hover:border-primary/40"
              }
            >
              <Layers size={13} /> All Projects ({allProjects.length})
            </Button>
            {CS_IT_CATEGORIES.map((cat) => (
              <Button
                key={cat.id}
                type="button"
                size="sm"
                variant={selectedCategory === cat.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(cat.id)}
                className={
                  selectedCategory === cat.id
                    ? "gap-1.5 text-xs bg-brand-gradient text-white hover:text-white border-transparent shadow-sm"
                    : "gap-1.5 text-xs bg-background text-foreground hover:bg-surface hover:text-primary hover:border-primary/40"
                }
              >
                {cat.shortLabel}
                <span className="opacity-80">({categoryCounts[cat.id] || 0})</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        {isLoading ? (
          <div className="flex flex-wrap gap-6 w-full">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] xl:w-[calc(25%-1.125rem)] rounded-2xl border border-border bg-brand-card p-6 space-y-3"
              >
                <Skeleton className="h-10 w-10 rounded-xl" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
                <div className="flex gap-2">
                  <Skeleton className="h-5 w-16 rounded-full" />
                  <Skeleton className="h-5 w-16 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-brand-card p-10 text-center space-y-3">
            <p className="text-base font-medium text-foreground">No matching internship projects found</p>
            <p className="text-sm text-muted-foreground">Try clearing your search or selecting another CS & IT category.</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="flex flex-wrap gap-6 w-full">
            {filteredProjects.map((p, i) => {
              const catMeta = getCategoryMeta(p.categoryId);
              const internshipHref = `/internships?category=${encodeURIComponent(p.categoryId)}`;
              const isExternalLive = Boolean(p.live_url && /^https?:\/\//i.test(p.live_url));

              return (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: Math.min(i * 0.035, 0.22), ease: "easeOut" }}
                  className={`${basisClass} group relative rounded-2xl bg-brand-card border border-border/80 shadow-card brand-card-hover overflow-hidden flex flex-col`}
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-brand-gradient opacity-85 group-hover:opacity-100 transition-opacity" />

                  <div className="pointer-events-none select-none absolute -right-10 -top-10 h-36 w-36 opacity-[0.11] group-hover:opacity-[0.22] transition-all duration-700 group-hover:scale-110 group-hover:rotate-12">
                    <div className="absolute inset-0 rounded-full border-2 border-primary/70 border-t-transparent border-l-transparent" />
                    <div className="absolute inset-3 rounded-full border border-accent/80 border-b-transparent" />
                  </div>

                  {p.image_url && (
                    <img src={p.image_url} alt={p.title} className="w-full h-44 object-cover border-b border-border/60" />
                  )}

                  <div className="relative z-10 p-5 sm:p-6 flex flex-col flex-1 space-y-3.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="h-9 w-9 rounded-xl bg-brand-gradient text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                          <FolderGit2 size={17} />
                        </div>
                        <div className="min-w-0">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-primary block truncate">
                            {catMeta.shortLabel}
                          </span>
                          <span className="text-[11px] text-muted-foreground block truncate">
                            {p.domainLabel}
                          </span>
                        </div>
                      </div>
                      {p.durationText && (
                        <Badge
                          variant="outline"
                          className="shrink-0 border-accent/30 bg-accent/10 text-accent font-semibold text-[11px] flex items-center gap-1"
                        >
                          <Clock size={11} /> {p.durationText}
                        </Badge>
                      )}
                    </div>

                    <h2 className="font-display text-base sm:text-lg font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                      {p.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed flex-1">
                      {p.description}
                    </p>

                    {p.tech_stack.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {p.tech_stack.map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-primary/15 bg-primary/[0.04] px-2 py-0.5 text-[11px] font-medium text-foreground/85"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}

                    {p.deliverables && p.deliverables.length > 0 && (
                      <div className="rounded-xl border border-border/70 bg-background/75 px-3 py-2 text-[11px] text-muted-foreground">
                        <span className="font-semibold text-foreground">Deliverables:</span>{" "}
                        {p.deliverables.join(" • ")}
                      </div>
                    )}

                    <div className="pt-1 flex flex-wrap gap-2">
                      <Button asChild size="sm" className="flex-1 bg-brand-gradient text-white hover:opacity-95 gap-1.5">
                        <Link to={internshipHref}>
                          View Internship Track <ArrowRight size={14} />
                        </Link>
                      </Button>
                      {isExternalLive && p.live_url && (
                        <Button asChild size="sm" variant="outline" className="gap-1 border-primary/25">
                          <a href={p.live_url} target="_blank" rel="noopener noreferrer">
                            Demo <ExternalLink size={13} />
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectsPage;
