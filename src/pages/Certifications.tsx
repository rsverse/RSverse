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
  Award,
  Calendar,
  CheckCircle2,
  Layers,
  QrCode,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import {
  CS_IT_CATEGORIES,
  type CsItCategoryId,
  RSVERSE_RECOGNIZED_CERTIFICATIONS,
  getCategoryMeta,
  getDomainCategory,
  getFlexCardBasis,
} from "@/lib/domainCatalog";

type DisplayCertification = {
  id: string;
  title: string;
  issuer: string;
  date_issued: string | null;
  image_url: string | null;
  description: string;
  categoryId: CsItCategoryId;
  domainLabel: string;
  competencies: string[];
};

const Certifications = () => {
  const { isAdmin } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: cmsCerts, isLoading } = useQuery({
    queryKey: ["certifications"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("certifications")
        .select("*")
        .eq("published", true)
        .order("date_issued", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const allCertifications: DisplayCertification[] = useMemo(() => {
    if (cmsCerts && cmsCerts.length > 0) {
      return cmsCerts.map((c) => {
        const matchedSample = RSVERSE_RECOGNIZED_CERTIFICATIONS.find(
          (s) => s.title.toLowerCase() === c.title.toLowerCase()
        );
        const categoryId =
          matchedSample?.categoryId ||
          getDomainCategory(c.title, `${c.description || ""} ${c.issuer || ""}`);
        const catMeta = getCategoryMeta(categoryId);
        return {
          id: c.id,
          title: c.title,
          issuer: c.issuer || "RSverse Academic & Engineering Board",
          date_issued: c.date_issued,
          image_url: c.image_url,
          description:
            c.description ||
            "Issued upon completing approved domain assignments, project review, and final skill verification.",
          categoryId,
          domainLabel: matchedSample?.domainTitle || catMeta.shortLabel,
          competencies: matchedSample?.competencies || [
            "Verified Project",
            "Assessment >= 50%",
            "QR Credential",
          ],
        };
      });
    }

    return RSVERSE_RECOGNIZED_CERTIFICATIONS.map((s) => ({
      id: s.id,
      title: s.title,
      issuer: s.issuer,
      date_issued: s.date_issued,
      image_url: null,
      description: s.description,
      categoryId: s.categoryId,
      domainLabel: s.domainTitle,
      competencies: s.competencies,
    }));
  }, [cmsCerts]);

  const isUsingShowcaseDefaults = !isLoading && (!cmsCerts || cmsCerts.length === 0);

  const filteredCertifications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allCertifications.filter((c) => {
      if (selectedCategory !== "all" && c.categoryId !== selectedCategory) return false;
      if (!q) return true;
      const catLabel = getCategoryMeta(c.categoryId).label.toLowerCase();
      return (
        c.title.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.domainLabel.toLowerCase().includes(q) ||
        catLabel.includes(q) ||
        c.competencies.some((comp) => comp.toLowerCase().includes(q))
      );
    });
  }, [allCertifications, selectedCategory, searchQuery]);

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    CS_IT_CATEGORIES.forEach((cat) => {
      map[cat.id] = 0;
    });
    allCertifications.forEach((c) => {
      map[c.categoryId] = (map[c.categoryId] || 0) + 1;
    });
    return map;
  }, [allCertifications]);

  const basisClass = getFlexCardBasis(filteredCertifications.length);

  return (
    <div className="py-10 sm:py-14 lg:py-18 w-full">
      <div className="site-gutter space-y-8">
        {/* Hero Banner in Official RSverse Brand Colors */}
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
              Credential Standards • {allCertifications.length} Internship Certifications
            </Badge>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
              Recognized <span className="text-gradient">Certifications</span>
            </h1>
            <p className="text-muted-foreground max-w-3xl mx-auto text-sm sm:text-base">
              Every RSverse certificate is earned through approved domain timelines, reviewed project deliverables, and scored skill checks—backed by instant public ID and QR verification.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <Button asChild className="bg-brand-gradient text-white hover:opacity-95 gap-2">
                <Link to="/internships">
                  Browse 24 CS &amp; IT Tracks <ArrowRight size={16} />
                </Link>
              </Button>
              <Button asChild variant="outline" className="border-primary/30 text-primary hover:bg-primary/5 hover:text-primary gap-1.5">
                <Link to="/verify-certificate">
                  <ShieldCheck size={15} /> Verify Certificate ID
                </Link>
              </Button>
              {isAdmin && isUsingShowcaseDefaults && (
                <Button asChild variant="outline" className="border-accent/35 text-accent hover:bg-accent/5 hover:text-accent gap-1.5">
                  <Link to="/dashboard/certifications">
                    <Sparkles size={15} /> Seed / Manage in Admin
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Credential Guarantee Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              icon: CheckCircle2,
              title: "Earned, Never Auto-Gifted",
              desc: "Certificates only unlock after admin domain approval, submitted projects, passing assessments, and completion of the timeline.",
            },
            {
              icon: QrCode,
              title: "Instant Public Verification",
              desc: "Each certificate carries a unique RSverse verification ID and QR link that employers or universities can validate anytime.",
            },
            {
              icon: Award,
              title: "Domain-Specific Proof",
              desc: "Credentials reflect your exact CS & IT track, project deliverables, duration, and completion date.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border/80 bg-card p-5 shadow-card flex items-start gap-3.5"
            >
              <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <item.icon size={19} />
              </div>
              <div>
                <h2 className="font-display text-sm font-bold text-foreground mb-1">{item.title}</h2>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Search & Category Filter */}
        <div className="w-full space-y-4 rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-card">
          <div className="relative w-full">
            <Search className="h-4 w-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search certifications by title, issuer, domain, or skill (e.g. React, ML, Cloud, AppSec)..."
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
              <Layers size={13} /> All Certifications ({allCertifications.length})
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

        {/* Certifications Flex Grid */}
        {isLoading ? (
          <div className="flex flex-wrap gap-6 w-full">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] xl:w-[calc(25%-1.125rem)] rounded-2xl border border-border bg-brand-card p-6 space-y-3"
              >
                <Skeleton className="h-11 w-11 rounded-xl" />
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            ))}
          </div>
        ) : filteredCertifications.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-brand-card p-10 text-center space-y-3">
            <p className="text-base font-medium text-foreground">No matching certifications found</p>
            <p className="text-sm text-muted-foreground">
              Try clearing your search or choosing another CS &amp; IT category.
            </p>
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
            {filteredCertifications.map((c, i) => {
              const catMeta = getCategoryMeta(c.categoryId);
              const internshipHref = `/internships?category=${encodeURIComponent(c.categoryId)}`;

              return (
                <motion.div
                  key={c.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: Math.min(i * 0.035, 0.22), ease: "easeOut" }}
                  className={`${basisClass} group relative overflow-hidden rounded-2xl bg-brand-card border border-border/80 shadow-card brand-card-hover flex flex-col`}
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-brand-gradient opacity-85 group-hover:opacity-100 transition-opacity" />

                  <div className="pointer-events-none select-none absolute -right-10 -top-10 h-36 w-36 opacity-[0.11] group-hover:opacity-[0.22] transition-all duration-700 group-hover:scale-110 group-hover:rotate-12">
                    <div className="absolute inset-0 rounded-full border-2 border-primary/70 border-t-transparent border-l-transparent" />
                    <div className="absolute inset-3 rounded-full border border-accent/80 border-b-transparent" />
                  </div>

                  <div className="relative z-10 p-5 sm:p-6 flex flex-col flex-1 space-y-3.5">
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-11 w-11 rounded-xl bg-brand-gradient text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                          {c.image_url ? (
                            <img src={c.image_url} alt={c.title} className="w-7 h-7 object-contain" />
                          ) : (
                            <Award size={20} />
                          )}
                        </div>
                        <div className="min-w-0">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-primary block truncate">
                            {catMeta.shortLabel}
                          </span>
                          <span className="text-[11px] text-muted-foreground block truncate">
                            {c.issuer}
                          </span>
                        </div>
                      </div>
                      {c.date_issued && (
                        <Badge
                          variant="outline"
                          className="shrink-0 border-accent/30 bg-accent/10 text-accent font-semibold text-[11px] flex items-center gap-1"
                        >
                          <Calendar size={11} />
                          {new Date(c.date_issued).toLocaleDateString()}
                        </Badge>
                      )}
                    </div>

                    <h2 className="font-display text-base sm:text-lg font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                      {c.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed flex-1">
                      {c.description}
                    </p>

                    {c.competencies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {c.competencies.map((comp) => (
                          <span
                            key={comp}
                            className="rounded-md border border-primary/15 bg-primary/[0.04] px-2 py-0.5 text-[11px] font-medium text-foreground/85"
                          >
                            {comp}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="rounded-xl border border-border/70 bg-background/75 px-3 py-2 text-[11px] text-muted-foreground flex items-center justify-between gap-2">
                      <span>Track: <strong className="text-foreground font-semibold">{c.domainLabel}</strong></span>
                      <span className="text-accent font-semibold shrink-0">QR Verified</span>
                    </div>

                    <div className="pt-1 flex flex-wrap gap-2">
                      <Button asChild size="sm" className="flex-1 bg-brand-gradient text-white hover:opacity-95 gap-1.5">
                        <Link to={internshipHref}>
                          Earn This Credential <ArrowRight size={14} />
                        </Link>
                      </Button>
                      <Button asChild size="sm" variant="outline" className="border-primary/25 text-primary hover:bg-primary/5 hover:text-primary">
                        <Link to="/verify-certificate">Verify</Link>
                      </Button>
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

export default Certifications;
