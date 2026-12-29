import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import {
  Bot, Code, Globe, Smartphone, Cloud, Headphones,
  Cpu, Building2, ShoppingCart, GraduationCap, Heart, Factory, Rocket,
  ArrowRight, Zap, Shield, Users, CheckCircle2, LayoutTemplate, PenTool, Megaphone, MonitorPlay, Briefcase, BookOpen, Award, Database
} from "lucide-react";
import {
  CS_IT_CATEGORIES,
  type CsItCategoryId,
  getCategoryMeta,
  getDomainCategory,
} from "@/lib/domainCatalog";
import HeroScene from "@/components/HeroScene";
import WaveBottom from "@/components/WaveBottom";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const features = [
  { icon: Bot, title: "Guided Domain Flow", desc: "Admin approves your domain, then your timeline and curriculum open automatically.", color: "from-primary to-primary" },
  { icon: BookOpen, title: "Learning Guides", desc: "Clear documentation to help you complete each week's assignments.", color: "from-accent to-accent" },
  { icon: MonitorPlay, title: "Project Submissions", desc: "Submit live demos and GitHub repositories directly inside your workspace.", color: "from-primary to-accent" },
  { icon: Briefcase, title: "Practical Tasks", desc: "Work through structured tasks based on real production deliverables.", color: "from-accent to-primary" },
  { icon: Cloud, title: "Timeline Tracking", desc: "Keep track of start dates, weekly targets, and end dates in one place.", color: "from-primary to-primary" },
  { icon: Award, title: "Verified Certificates", desc: "Issued by admins once all domain tasks, quizzes, and dates are finished.", color: "from-accent to-accent" },
];

const whyUs = [
  { icon: Cpu, title: "Automated Task Checks", desc: "Valid project links and domain quizzes are graded automatically once submitted." },
  { icon: Shield, title: "Remote Schedule", desc: "Complete your weekly tasks and assessments from anywhere within your timeline." },
  { icon: Zap, title: "Clear Milestones", desc: "Always know which tasks, quizzes, and dates are left before completion." },
  { icon: Users, title: "Admin-Verified Output", desc: "Every internship starts and finishes with admin review to keep certificates credible." },
];

const stats = [
  { value: "24+", label: "CS & IT Programs" },
  { value: "100%", label: "Verified Certificates" },
  { value: "4-12 Wks", label: "Structured Timelines" },
  { value: "QR Code", label: "Credential Checks" },
];

const techStack = ["React", "Next.js", "Node.js", "Python", "TensorFlow", "AWS", "PostgreSQL", "Docker", "Kubernetes", "Flutter", "FastAPI", "Redis"];

const Index = () => {
  const { user } = useAuth();
  const { data: liveDomains = [] } = useQuery({
    queryKey: ["featured-internship-domains"],
    queryFn: async () => {
      const { data } = await supabase
        .from("internship_domains")
        .select("id, title, description, duration_months")
        .eq("is_active", true)
        .order("created_at", { ascending: false })
        .limit(4);
      return data || [];
    },
  });

  const featuredPrograms =
    liveDomains.length > 0
      ? liveDomains.map((d, idx) => ({
          title: d.title,
          category: getCategoryMeta(getDomainCategory(d.title, d.description)).shortLabel,
          domain: d.description || "Virtual Internship Domain",
          duration: `${d.duration_months} ${d.duration_months === 1 ? "Month" : "Months"}`,
          color: idx % 2 === 0 ? "from-primary to-primary" : "from-accent to-accent",
        }))
      : [
          { title: "Full Stack Web Development", category: "Web & Software", domain: "React, Next.js, Node.js, and PostgreSQL.", duration: "3 Months", color: "from-primary to-primary" },
          { title: "Data Science & Analytics", category: "Data & AI/ML", domain: "Python, Pandas, SQL, and exploratory analytics.", duration: "2 Months", color: "from-accent to-accent" },
          { title: "Cloud Computing (AWS & Azure)", category: "Cloud & DevOps", domain: "IAM, VPCs, compute, and serverless APIs.", duration: "2 Months", color: "from-primary to-primary" },
        ];

  return (
    <div>
      {/* Hero with 3D */}
      <section className="relative min-h-[calc(100vh-4.5rem)] flex items-center pt-16 pb-28 sm:py-24 overflow-hidden bg-hero">
        <HeroScene />
        <div className="site-gutter relative z-10">
          <motion.div initial="hidden" animate="visible" className="w-full text-center">
            <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-4 py-1.5 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
              </span>
              <span className="text-white text-xs font-semibold tracking-[0.2em] uppercase">Learn · Intern · Certify</span>
            </motion.div>
            <motion.h1 variants={fadeUp} custom={1} className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.08] mb-6">
              Build skills. Gain experience. Get certified.
            </motion.h1>
            <motion.p variants={fadeUp} custom={2} className="text-base sm:text-lg md:text-xl text-white/90 max-w-3xl mx-auto mb-8 leading-relaxed">
              Your path from learning computer science to career-ready engineering starts here with structured timelines, real project submissions, and verified certificates.
            </motion.p>
            <motion.div variants={fadeUp} custom={3} className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center">
              <Link to="/internships" className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base font-bold text-primary transition-all hover:shadow-xl hover:-translate-y-1">
                Explore Internships <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/about" className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-transparent border border-white/35 px-6 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base font-bold text-white transition-all hover:bg-white/10 hover:-translate-y-1">
                Learn More
              </Link>
            </motion.div>
          </motion.div>
        </div>
        <WaveBottom className="z-20" />
      </section>

      {/* Stats Bar */}
      <section className="relative z-20 py-10 sm:py-12 bg-white">
        <div className="site-gutter">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 rounded-2xl bg-surface p-5 sm:p-8 md:p-10 border border-border shadow-card"
          >
            {stats.map((s, idx) => (
              <motion.div key={s.label} variants={scaleIn} className="text-center">
                <p className={`font-display text-3xl md:text-4xl font-bold ${idx % 2 === 0 ? "text-primary" : "text-accent"}`}>{s.value}</p>
                <p className="text-sm md:text-base text-muted-foreground mt-2 font-medium">{s.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why RSverse */}
      <section className="py-14 sm:py-20 lg:py-24 bg-white">
        <div className="site-gutter">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12 sm:mb-16">
            <motion.h2 variants={fadeUp} custom={0} className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
               Why <span className="text-accent">RSverse</span>?
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-gray-500 max-w-2xl mx-auto text-lg">
              A structured internship platform that keeps applications, timelines, project checks, and certificates straightforward.
            </motion.p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {whyUs.map((item, i) => (
              <motion.div key={item.title} variants={scaleIn} className="group rounded-2xl bg-card p-8 shadow-sm border border-border/50 hover:shadow-xl hover:shadow-primary/10 transition-all duration-500 hover:-translate-y-2 hover:border-primary/30">
                <div className="w-16 h-16 rounded-xl bg-primary/15 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="text-primary" size={28} />
                </div>
                <h3 className="font-display text-lg font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="py-14 sm:py-20 lg:py-24 bg-white">
        <div className="site-gutter">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12 sm:mb-16">
            <motion.h2 variants={fadeUp} custom={0} className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">Everything You Need</motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-muted-foreground max-w-2xl mx-auto text-lg">
              A comprehensive virtual platform designed for self-paced learning and practical experience.
            </motion.p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((s, i) => (
              <motion.div key={s.title} variants={scaleIn} className="group relative rounded-2xl bg-card p-8 shadow-sm border border-border/50 hover:shadow-xl hover:shadow-primary/10 transition-all duration-500 hover:-translate-y-2 hover:border-primary/30 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${s.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-accent/15 flex items-center justify-center mb-5 group-hover:bg-white/20 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    <s.icon className="text-primary group-hover:text-white transition-colors" size={32} />
                  </div>
                  <h3 className="font-display text-xl font-bold text-foreground group-hover:text-white transition-colors mb-3">{s.title}</h3>
                  <p className="text-sm text-muted-foreground group-hover:text-white/90 transition-colors leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
          <div className="text-center mt-12">
            <Link to="/internships" className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-bold text-white transition-all hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-1">
              Browse Programs <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-14 sm:py-20 lg:py-24 bg-white">
        <div className="site-gutter">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12">
            <motion.h2 variants={fadeUp} custom={0} className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Tech Stack</motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-gray-500 text-lg">Industry-leading tools and frameworks we master</motion.p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="flex flex-wrap justify-center gap-3 w-full">
            {techStack.map((tech) => (
              <motion.span key={tech} variants={scaleIn} className="rounded-full border-2 border-primary/20 bg-primary/10 px-6 py-2.5 text-sm font-semibold text-gray-900 shadow-card hover:border-primary/50 hover:shadow-primary/10 hover:shadow-lg hover:scale-110 transition-all duration-200 cursor-default">
                {tech}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>



      {/* Testimonials */}
      <section className="py-14 sm:py-20 lg:py-24 bg-surface">
        <div className="site-gutter">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="w-full">
            <motion.div variants={fadeUp} custom={0} className="text-center mb-12">
              <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-3">Student Feedback</p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">What Interns Say</h2>
            </motion.div>
            <motion.div variants={fadeUp} custom={1} className="grid gap-6 md:grid-cols-3">
              {[
                { quote: "Having clear weekly tasks and project links in one dashboard made it easy to stay on schedule during college.", author: "Aarav S., Frontend Intern", stars: 5 },
                { quote: "Once my application was approved, I could immediately see my end date, submit assignments, and check my quiz scores.", author: "Priya M., Data Science Intern", stars: 5 },
                { quote: "Building and deploying the weekly projects gave me real code to show in interviews, plus a certificate anyone can verify.", author: "Rohan K., Full Stack Intern", stars: 5 },
              ].map((t, i) => (
                <motion.div key={i} variants={scaleIn} className="group rounded-2xl bg-card p-8 shadow-sm border border-border/50 hover:shadow-xl hover:shadow-primary/10 transition-all duration-500 hover:-translate-y-2 hover:border-primary/30">
                  <div className="flex gap-1 mb-4">{[...Array(t.stars)].map((_, j) => <span key={j} className="text-yellow-400 text-lg">★</span>)}</div>
                  <p className="text-muted-foreground leading-relaxed mb-6 italic text-sm">"{t.quote}"</p>
                  <p className="text-xs font-bold text-foreground">{t.author}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══ INTERNSHIP PLATFORM SECTIONS ═══ */}

      {/* How It Works */}
      <section className="py-14 sm:py-20 lg:py-24 bg-white">
        <div className="site-gutter">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12 sm:mb-16">
            <motion.p variants={fadeUp} custom={0} className="text-primary font-semibold uppercase tracking-widest text-sm mb-3">Simple Process</motion.p>
            <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              How It <span className="text-primary">Works</span>
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-gray-500 max-w-2xl mx-auto text-lg">Four clear steps from registration to certification</motion.p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Register", desc: "Create your student profile and choose your path" },
              { step: "02", title: "Choose", desc: "Select an internship domain that matches your passion" },
              { step: "03", title: "Complete", desc: "Finish real-world tasks & skill assessments" },
              { step: "04", title: "Certify", desc: "Get your official verified certificate" },
            ].map((item, i) => (
              <motion.div key={i} variants={scaleIn} className="flex flex-col items-center text-center group">
                <div className="h-20 w-20 rounded-2xl bg-primary/10 flex items-center justify-center text-2xl font-bold text-primary mb-5 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/20 transition-all duration-300">
                  {item.step}
                </div>
                <h3 className="font-display text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Internship Categories */}
      <section className="py-14 sm:py-20 lg:py-24 bg-surface">
        <div className="site-gutter">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12 sm:mb-16">
            <motion.h2 variants={fadeUp} custom={0} className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
              Internship <span className="text-accent">Categories</span>
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-muted-foreground max-w-2xl mx-auto text-lg">Explore domains that fit your skills</motion.p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
            {(() => {
              const categoryVisuals: Record<CsItCategoryId, { icon: typeof Code; color: string }> = {
                "web-software": { icon: Code, color: "from-primary to-primary" },
                mobile: { icon: Smartphone, color: "from-primary to-accent" },
                "data-ai": { icon: Bot, color: "from-accent to-accent" },
                "cloud-devops": { icon: Cloud, color: "from-accent to-primary" },
                cybersecurity: { icon: Shield, color: "from-primary to-primary" },
                "core-emerging": { icon: Database, color: "from-accent to-accent" },
              };
              return CS_IT_CATEGORIES.map((cat) => {
                const visual = categoryVisuals[cat.id];
                const Icon = visual.icon;
                return (
                  <motion.div key={cat.id} variants={scaleIn}>
                    <Link
                      to={`/internships?category=${encodeURIComponent(cat.id)}`}
                      className="group flex flex-col items-center justify-center rounded-2xl bg-card p-6 sm:p-8 shadow-sm border border-border/50 hover:shadow-xl hover:shadow-primary/10 transition-all duration-500 hover:-translate-y-2 hover:border-primary/30 cursor-pointer h-full"
                    >
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${visual.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="text-white" size={24} />
                      </div>
                      <h3 className="font-display font-bold text-sm text-foreground text-center">{cat.shortLabel}</h3>
                    </Link>
                  </motion.div>
                );
              });
            })()}
          </motion.div>
        </div>
      </section>

      {/* Featured Internships */}
      <section className="py-14 sm:py-20 lg:py-24 bg-white">
        <div className="site-gutter">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 sm:mb-12 gap-4">
            <div>
              <motion.h2 variants={fadeUp} custom={0} className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Featured <span className="text-primary">Internships</span>
              </motion.h2>
              <motion.p variants={fadeUp} custom={1} className="text-gray-500 text-lg">Pick a domain and apply online</motion.p>
            </div>
            <motion.div variants={fadeUp} custom={2}>
              <Link to="/internships" className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 sm:px-8 sm:py-4 text-sm sm:text-base font-bold text-white transition-all hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-1">
                View All <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="flex flex-wrap gap-6 w-full">
            {featuredPrograms.map((intern, i) => {
              const cardBasis =
                featuredPrograms.length === 1
                  ? "w-full"
                  : featuredPrograms.length === 2
                    ? "w-full md:w-[calc(50%-0.75rem)]"
                    : featuredPrograms.length === 3
                      ? "w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
                      : "w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] xl:w-[calc(25%-1.125rem)]";
              return (
              <motion.div key={i} variants={scaleIn} className={`${cardBasis} group rounded-2xl bg-brand-card overflow-hidden shadow-card border border-border/70 brand-card-hover flex flex-col`}>
                <div className="h-40 bg-brand-gradient relative overflow-hidden flex items-center justify-center">
                  <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full border-2 border-white/20 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-12" />
                  <div className="pointer-events-none absolute -left-8 -bottom-10 h-28 w-28 rounded-full border border-white/15" />
                  <div className="w-20 h-20 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
                    <GraduationCap className="text-white" size={36} />
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-[10px] font-semibold text-primary uppercase tracking-wide mb-3 self-start">
                    {intern.category} • Remote
                  </span>
                  <h3 className="font-display text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors">{intern.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-1">{intern.domain}</p>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border/60">
                    <span className="text-sm font-medium text-foreground">{intern.duration}</span>
                    <Link to={user ? "/internships" : "/register"} className="group inline-flex items-center justify-center gap-2 rounded-xl bg-brand-gradient px-5 py-2.5 text-sm font-bold text-white transition-all hover:opacity-95 shadow-sm">
                      Apply Now
                    </Link>
                  </div>
                </div>
              </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Why Choose RSverse - Benefits */}
      <section className="py-14 sm:py-20 lg:py-24 bg-gradient-to-br from-primary via-accent to-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/3 left-1/4 w-80 h-80 rounded-full bg-white blur-[100px]" />
          <div className="absolute bottom-1/3 right-1/4 w-64 h-64 rounded-full bg-accent blur-[80px]" />
        </div>
        <div className="site-gutter relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 gap-10 lg:gap-12 items-center">
            <div>
              <motion.h2 variants={fadeUp} custom={0} className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-8">Why Choose RSverse?</motion.h2>
              <motion.ul variants={staggerContainer} className="space-y-4">
                {[
                  "Work on Real-world Projects",
                  "Earn a Verified Certificate",
                  "Get a Letter of Recommendation (LOR)",
                  "100% Remote & Flexible",
                  "Practical Skill Development",
                ].map((benefit, i) => (
                  <motion.li key={i} variants={fadeUp} custom={i} className="flex items-center gap-3">
                    <div className="h-7 w-7 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-base sm:text-lg font-medium">{benefit}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
            <motion.div variants={fadeUp} custom={3} className="relative min-h-[260px] sm:h-[360px] rounded-3xl bg-white/10 border border-white/20 backdrop-blur-sm p-6 sm:p-8 flex items-center justify-center">
              <div className="text-center">
                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-white/20">
                  <Award className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 font-display">Build Practical Skills</h3>
                <p className="text-white/80 max-w-xs mx-auto">Work through domain projects, quizzes, and timelines reviewed before certification.</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Internship CTA */}
      <section className="py-14 sm:py-20 lg:py-24 bg-white">
        <div className="site-gutter text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.h2 variants={fadeUp} custom={0} className="font-display text-3xl sm:text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Ready to <span className="text-accent">Start</span>?
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-gray-500 max-w-2xl mx-auto mb-10 text-lg sm:text-xl">
              Apply for an internship today and start building your domain project.
            </motion.p>
            <motion.div variants={fadeUp} custom={2}>
              <Link to="/register" className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base font-bold text-white transition-all hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-1">
                Apply for Internship Today <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 sm:py-20 lg:py-24 bg-gradient-to-br from-primary via-accent to-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-white blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-accent blur-[100px]" />
        </div>
        <div className="site-gutter text-center relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.h2 variants={fadeUp} custom={0} className="font-display text-3xl sm:text-4xl md:text-6xl font-bold mb-6">
              Need Custom Software or Automation?
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-white/90 max-w-2xl mx-auto mb-10 text-lg sm:text-xl">
              Tell us what you are building and our engineering team will send over a practical plan.
            </motion.p>
            <motion.div variants={fadeUp} custom={2}>
              <Link to="/contact" className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base font-bold text-primary transition-all hover:shadow-xl hover:-translate-y-1">
                Contact Our Team <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
