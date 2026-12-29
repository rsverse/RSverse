import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

export type StarterHistoryEvent = {
  id: string;
  title: string;
  description: string;
  event_date: string;
  icon: string;
};

export type StarterBlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  created_at: string;
};

export const RSVERSE_STARTER_HISTORY: StarterHistoryEvent[] = [
  {
    id: "hist-2022-founded",
    title: "RSverse Founded",
    description:
      "Started building custom web engineering systems and practical workflow automation tools for startups and small teams.",
    event_date: "2022-04-15",
    icon: "🚀",
  },
  {
    id: "hist-2024-training",
    title: "Structured Engineering Tracks Launched",
    description:
      "Introduced weekly milestone reviews, real repository submissions, and structured mentoring across core computer science tracks.",
    event_date: "2024-06-10",
    icon: "💻",
  },
  {
    id: "hist-2025-verification",
    title: "QR & ID Certificate Verification System",
    description:
      "Shipped public instant verification so universities and hiring teams can validate intern credentials using unique IDs.",
    event_date: "2025-09-01",
    icon: "🛡️",
  },
  {
    id: "hist-2026-cs-it-24",
    title: "24 CS & IT Internship Domains Open",
    description:
      "Expanded to 24 domain tracks across Software, Mobile, AI/ML, Cloud/DevOps, Cybersecurity, and Databases with admin-managed cohorts.",
    event_date: "2026-01-15",
    icon: "🎓",
  },
];

export const RSVERSE_STARTER_BLOG_POSTS: StarterBlogPost[] = [
  {
    id: "blog-git-pr-habits",
    title: "How to Structure Internship GitHub Repositories for Review",
    slug: "how-to-structure-internship-github-repositories",
    excerpt:
      "Practical habits for clean READMEs, commit history, environment examples, and live deployment links before submitting weekly tasks.",
    created_at: "2026-01-10T09:00:00Z",
    content: `Submitting a working link is only half of completing an engineering task. Reviewers look closely at how quickly they can clone, run, and inspect what you built.

1. Keep your README clear and honest
Start with a short summary of what the project does, followed by local setup commands, required environment variables (never commit real secrets), and a working demo or screenshot.

2. Commit in logical steps
Instead of one final commit with 50 changed files, push incremental commits per milestone (schema setup, API route, UI form, tests). That mirrors real team workflows.

3. Test edge cases before submitting
Check empty inputs, loading states, error responses, and mobile responsiveness before submitting your task URL for verification.`,
  },
  {
    id: "blog-internship-assessment-prep",
    title: "Preparing for Domain Quizzes & Final Credential Approval",
    slug: "preparing-for-domain-quizzes-and-certification",
    excerpt:
      "What RSverse checks automatically during your internship timeline—and how admins review final work before issuing certificates.",
    created_at: "2026-01-18T11:30:00Z",
    content: `At RSverse, certificates are never issued automatically on signup. Each domain follows a clear, verifiable path:

1. Admin Application Review
Once you register and submit a domain request, an admin reviews and approves your cohort start and end dates.

2. Weekly Task Submissions & Skill Checks
During your timeline, submit your repository or live URLs for domain deliverables and complete active assessments with at least a 50% score.

3. End-of-Timeline Issuance
Once all tasks are submitted, assessments are passed, and your cohort end date is reached, your verified certificate becomes ready for public lookup and QR verification.`,
  },
  {
    id: "blog-choosing-cs-it-track",
    title: "Choosing Your First CS & IT Specialization Track",
    slug: "choosing-your-first-cs-it-track",
    excerpt:
      "Comparing Web Engineering, AI/ML, Cloud/DevOps, and Cybersecurity tracks based on your background and weekly project goals.",
    created_at: "2026-01-25T14:00:00Z",
    content: `With 24 CS and IT internship tracks spanning 6 major categories, picking one focused domain is far more effective than spreading across five at once.

• Software & Web Engineering: Best if you enjoy building full user-facing apps, REST APIs, and automated end-to-end tests.
• Mobile & Games: Great if you want to ship native Kotlin/Swift or cross-platform Flutter applications with offline persistence.
• Data Science & AI/ML: Ideal if you prefer Python notebooks, statistical evaluation, and building practical RAG pipelines.
• Cloud, DevOps & Cybersecurity: Built for students interested in containers, CI/CD pipelines, IAM, OWASP audits, and SIEM logs.`,
  },
];

export async function syncStarterHistory(
  client: SupabaseClient<Database>,
  existing: Array<{ title: string }>
): Promise<{ added: number; error?: string }> {
  const existingTitles = new Set(existing.map((e) => e.title.trim().toLowerCase()));
  const missing = RSVERSE_STARTER_HISTORY.filter(
    (item) => !existingTitles.has(item.title.trim().toLowerCase())
  );
  if (missing.length === 0) return { added: 0 };

  const payloads: Database["public"]["Tables"]["company_history"]["Insert"][] = missing.map(
    (item) => ({
      title: item.title,
      description: item.description,
      event_date: item.event_date,
      icon: item.icon,
      published: true,
    })
  );

  const { error } = await client.from("company_history").insert(payloads);
  if (error) return { added: 0, error: error.message };
  return { added: payloads.length };
}

export async function syncStarterBlogPosts(
  client: SupabaseClient<Database>,
  existing: Array<{ slug: string }>,
  authorId?: string
): Promise<{ added: number; error?: string }> {
  const existingSlugs = new Set(existing.map((p) => p.slug.trim().toLowerCase()));
  const missing = RSVERSE_STARTER_BLOG_POSTS.filter(
    (post) => !existingSlugs.has(post.slug.trim().toLowerCase())
  );
  if (missing.length === 0) return { added: 0 };

  const payloads: Database["public"]["Tables"]["blog_posts"]["Insert"][] = missing.map(
    (post) => ({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      content: post.content,
      author_id: authorId || null,
      published: true,
    })
  );

  const { error } = await client.from("blog_posts").insert(payloads);
  if (error) return { added: 0, error: error.message };
  return { added: payloads.length };
}
