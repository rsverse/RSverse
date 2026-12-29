import { describe, it, expect } from "vitest";
import {
  CS_IT_CATEGORIES,
  CS_IT_DOMAIN_CATALOG,
  INTERNSHIP_SHOWCASE_PROJECTS,
  RSVERSE_RECOGNIZED_CERTIFICATIONS,
  findCatalogEntry,
  getDomainCategory,
  getFlexCardBasis,
  getUnseededCatalogEntries,
  groupDomainsByCategory,
} from "@/lib/domainCatalog";
import { RSVERSE_STARTER_BLOG_POSTS, RSVERSE_STARTER_HISTORY } from "@/lib/showcaseContent";

describe("CS & IT internship domain catalog", () => {
  it("contains 20+ unique CS & IT domains covering all defined categories", () => {
    expect(CS_IT_DOMAIN_CATALOG.length).toBeGreaterThanOrEqual(20);

    const keys = new Set(CS_IT_DOMAIN_CATALOG.map((d) => d.key));
    const titles = new Set(CS_IT_DOMAIN_CATALOG.map((d) => d.title.toLowerCase()));
    expect(keys.size).toBe(CS_IT_DOMAIN_CATALOG.length);
    expect(titles.size).toBe(CS_IT_DOMAIN_CATALOG.length);

    CS_IT_CATEGORIES.forEach((cat) => {
      const items = CS_IT_DOMAIN_CATALOG.filter((d) => d.categoryId === cat.id);
      expect(items.length).toBeGreaterThan(0);
    });
  });

  it("includes starter weekly tasks and valid MCQ questions for every catalog domain", () => {
    for (const domain of CS_IT_DOMAIN_CATALOG) {
      expect(domain.duration_months).toBeGreaterThanOrEqual(1);
      expect(domain.skills.length).toBeGreaterThanOrEqual(3);
      expect(domain.tasks.length).toBeGreaterThanOrEqual(3);
      expect(domain.questions.length).toBeGreaterThanOrEqual(4);

      domain.questions.forEach((q) => {
        expect(["a", "b", "c", "d"]).toContain(q.correct_option);
        expect(q.question_text.trim().length).toBeGreaterThan(10);
      });
    }
  });

  it("resolves aliases and keyword fallback categories accurately", () => {
    expect(findCatalogEntry("Web Development")?.key).toBe("frontend-web");
    expect(findCatalogEntry("android development")?.key).toBe("android-dev");

    expect(getDomainCategory("Web Development")).toBe("web-software");
    expect(getDomainCategory("android development")).toBe("mobile");
    expect(getDomainCategory("Kubernetes Operations", "Docker and Helm")).toBe("cloud-devops");
    expect(getDomainCategory("Malware & SOC Triage", "SIEM and alerts")).toBe("cybersecurity");
    expect(getDomainCategory("NLP & Transformers", "PyTorch embeddings")).toBe("data-ai");
  });

  it("groups domains by category in catalog order and tracks unseeded entries without duplicates", () => {
    const grouped = groupDomainsByCategory(CS_IT_DOMAIN_CATALOG);
    expect(grouped.length).toBe(CS_IT_CATEGORIES.length);
    expect(grouped.map((g) => g.category.id)).toEqual(CS_IT_CATEGORIES.map((c) => c.id));

    const partialSeeded = [{ title: "Web Development" }, { title: "android development" }];
    const unseeded = getUnseededCatalogEntries(partialSeeded);
    expect(unseeded.length).toBe(CS_IT_DOMAIN_CATALOG.length - 2);
    expect(unseeded.some((u) => u.key === "frontend-web")).toBe(false);
    expect(unseeded.some((u) => u.key === "android-dev")).toBe(false);
  });

  it("provides curated sample internship projects covering every CS & IT category", () => {
    expect(INTERNSHIP_SHOWCASE_PROJECTS.length).toBeGreaterThanOrEqual(12);
    const ids = new Set(INTERNSHIP_SHOWCASE_PROJECTS.map((p) => p.id));
    expect(ids.size).toBe(INTERNSHIP_SHOWCASE_PROJECTS.length);

    CS_IT_CATEGORIES.forEach((cat) => {
      const catProjects = INTERNSHIP_SHOWCASE_PROJECTS.filter((p) => p.categoryId === cat.id);
      expect(catProjects.length).toBeGreaterThan(0);
    });

    INTERNSHIP_SHOWCASE_PROJECTS.forEach((proj) => {
      expect(findCatalogEntry(proj.domainTitle)).toBeDefined();
      expect(proj.tech_stack.length).toBeGreaterThanOrEqual(3);
      expect(proj.deliverables.length).toBeGreaterThanOrEqual(2);
    });
  });

  it("provides recognized CS & IT certifications covering all categories and responsive flex basis helper", () => {
    expect(RSVERSE_RECOGNIZED_CERTIFICATIONS.length).toBeGreaterThanOrEqual(8);
    const ids = new Set(RSVERSE_RECOGNIZED_CERTIFICATIONS.map((c) => c.id));
    expect(ids.size).toBe(RSVERSE_RECOGNIZED_CERTIFICATIONS.length);

    CS_IT_CATEGORIES.forEach((cat) => {
      const items = RSVERSE_RECOGNIZED_CERTIFICATIONS.filter((c) => c.categoryId === cat.id);
      expect(items.length).toBeGreaterThan(0);
    });

    RSVERSE_RECOGNIZED_CERTIFICATIONS.forEach((cert) => {
      expect(findCatalogEntry(cert.domainTitle)).toBeDefined();
      expect(cert.issuer.trim().length).toBeGreaterThan(0);
      expect(cert.competencies.length).toBeGreaterThanOrEqual(3);
    });

    expect(getFlexCardBasis(1)).toBe("w-full");
    expect(getFlexCardBasis(2)).toContain("50%");
    expect(getFlexCardBasis(3)).toContain("33.333%");
    expect(getFlexCardBasis(4)).toContain("25%");
  });

  it("provides valid fallback milestones and engineering blog posts", () => {
    expect(RSVERSE_STARTER_HISTORY.length).toBeGreaterThanOrEqual(4);
    RSVERSE_STARTER_HISTORY.forEach((h) => {
      expect(h.title.trim().length).toBeGreaterThan(0);
      expect(h.description.trim().length).toBeGreaterThan(0);
    });

    expect(RSVERSE_STARTER_BLOG_POSTS.length).toBeGreaterThanOrEqual(3);
    const slugs = new Set(RSVERSE_STARTER_BLOG_POSTS.map((p) => p.slug));
    expect(slugs.size).toBe(RSVERSE_STARTER_BLOG_POSTS.length);
  });
});
