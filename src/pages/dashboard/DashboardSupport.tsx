import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MessageCircle, FileQuestion, BookOpen, Bug, Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

type TicketRow = {
  id: string;
  issue_type: string;
  subject: string;
  message: string;
  status: string | null;
  created_at: string;
};

const statusBadgeStyles: Record<string, string> = {
  open: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  in_progress: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  resolved: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
};

const faqItems = [
  {
    q: "How do I start an internship after registering?",
    a: "Sign in, open the Internships page, choose a domain, and submit your application. Once an Admin approves it, your domain timeline, weekly tasks, and quizzes open automatically.",
  },
  {
    q: "How are task and project submissions checked?",
    a: "Submit a valid GitHub repository or live web link (http:// or https://) for each task in your domain. Valid links are verified automatically, and Admins can still review or request resubmission if needed.",
  },
  {
    q: "When can my certificate be issued?",
    a: "All tasks in your domain must be approved, all active domain assessments must be passed (50%+), and your internship end date must be reached. After that, Admin approves and issues your certificate.",
  },
  {
    q: "Can I retake a failed assessment?",
    a: "Yes. If your score is under 50%, the assessment stays open with a Retake Assessment option until you pass.",
  },
];

const DashboardSupport = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const subjectInputRef = useRef<HTMLInputElement>(null);
  const faqSectionRef = useRef<HTMLDivElement>(null);

  const [issueType, setIssueType] = useState("General Inquiry");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [tickets, setTickets] = useState<TicketRow[]>([]);
  const [loadingTickets, setLoadingTickets] = useState(true);

  const fetchTickets = async () => {
    if (!user) {
      setLoadingTickets(false);
      return;
    }
    const { data } = await supabase
      .from("support_tickets")
      .select("id, issue_type, subject, message, status, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });
    setTickets(data || []);
    setLoadingTickets(false);
  };

  useEffect(() => {
    fetchTickets();
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast({ title: "Error", description: "You must be logged in to submit a ticket.", variant: "destructive" });
      return;
    }
    if (!subject.trim() || !message.trim()) {
      toast({ title: "Validation Error", description: "Subject and Message are required.", variant: "destructive" });
      return;
    }

    setIsSubmitting(true);
    const { error } = await supabase.from("support_tickets").insert({
      user_id: user.id,
      issue_type: issueType,
      subject: subject.trim(),
      message: message.trim(),
    });

    setIsSubmitting(false);

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Ticket Submitted!", description: "We will get back to you soon." });
      setSubject("");
      setMessage("");
      setIssueType("General Inquiry");
      await fetchTickets();
    }
  };

  const helpCards = [
    {
      icon: BookOpen,
      title: "Knowledge Base",
      desc: "Browse documentation and project guides.",
      onClick: () => navigate("/resources"),
    },
    {
      icon: FileQuestion,
      title: "FAQs",
      desc: "Answers on timelines, tasks, and certificates.",
      onClick: () => faqSectionRef.current?.scrollIntoView({ behavior: "smooth" }),
    },
    {
      icon: Bug,
      title: "Report a Bug",
      desc: "Pre-fill a technical support ticket below.",
      onClick: () => {
        setIssueType("Technical Issue");
        subjectInputRef.current?.focus();
      },
    },
  ];

  return (
    <div className="space-y-6 w-full">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground font-display">Help & Support</h1>
        <p className="text-muted-foreground text-sm">Browse common answers or submit a ticket to the support team.</p>
      </div>

      {/* Help Resource Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {helpCards.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.title}
              type="button"
              onClick={item.onClick}
              className="rounded-xl bg-card border border-border/50 shadow-sm hover:shadow-md hover:border-primary/40 transition-all cursor-pointer p-5 text-center flex flex-col items-center"
            >
              <div className="h-11 w-11 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-3">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold text-foreground mb-0.5">{item.title}</h3>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </button>
          );
        })}
      </div>

      {/* Contact Support Card */}
      <div className="rounded-xl bg-card border border-border/50 shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="bg-gradient-to-br from-primary to-accent p-7 text-white">
            <h2 className="text-lg font-bold mb-3 font-display">Contact Support</h2>
            <p className="text-white/80 text-sm mb-6 max-w-sm leading-relaxed">
              Need direct assistance? Send us a message and our team will respond within 24 hours.
            </p>
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-medium text-white/60 uppercase tracking-wider">Email Us</span>
                <p className="font-semibold text-sm">support@rsverse.in</p>
              </div>
              <div>
                <span className="text-[10px] font-medium text-white/60 uppercase tracking-wider">Support Hours</span>
                <p className="font-semibold text-sm">9am - 5pm IST (Mon - Sat)</p>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-7">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-foreground">Issue Type</label>
                <select
                  className="flex h-9 w-full rounded-lg border border-input bg-background px-3 py-1.5 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  value={issueType}
                  onChange={(e) => setIssueType(e.target.value)}
                >
                  <option>General Inquiry</option>
                  <option>Technical Issue</option>
                  <option>Mentorship Request</option>
                  <option>Account / Billing</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-foreground">Subject</label>
                <Input
                  ref={subjectInputRef}
                  placeholder="Briefly describe the issue..."
                  className="h-9 text-sm"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  disabled={isSubmitting}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-foreground">Message</label>
                <textarea
                  className="flex w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 min-h-[100px] resize-y"
                  placeholder="Tell us what is happening..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  disabled={isSubmitting}
                />
              </div>
              <Button type="submit" className="w-full h-9 rounded-lg text-sm" disabled={isSubmitting}>
                {isSubmitting ? <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" /> : <MessageCircle className="mr-1.5 h-3.5 w-3.5" />}
                {isSubmitting ? "Submitting..." : "Submit Ticket"}
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* My Support Tickets */}
      <div className="rounded-xl bg-card border border-border/50 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-border/40">
          <h2 className="text-base font-bold text-foreground font-display">My Support Tickets</h2>
          <p className="text-xs text-muted-foreground">Track the status of your submitted support requests.</p>
        </div>
        <div className="divide-y divide-border/40">
          {loadingTickets ? (
            <div className="p-6 text-xs text-muted-foreground">Loading your tickets...</div>
          ) : tickets.length === 0 ? (
            <div className="p-6 text-xs text-muted-foreground">You have not submitted any tickets yet.</div>
          ) : (
            tickets.map((t) => {
              const status = t.status || "open";
              return (
                <div key={t.id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="outline" className="text-[10px]">{t.issue_type}</Badge>
                      <span className="text-[11px] text-muted-foreground">
                        {new Date(t.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-foreground">{t.subject}</p>
                    <p className="text-xs text-muted-foreground line-clamp-2">{t.message}</p>
                  </div>
                  <Badge className={`text-[10px] border capitalize shrink-0 self-start sm:self-center ${statusBadgeStyles[status] || ""}`}>
                    {status.replace("_", " ")}
                  </Badge>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* FAQs Section */}
      <div ref={faqSectionRef} className="rounded-xl bg-card border border-border/50 shadow-sm p-5 sm:p-6">
        <h2 className="text-base font-bold text-foreground font-display mb-3">Frequently Asked Questions</h2>
        <Accordion type="single" collapsible className="w-full">
          {faqItems.map((item, idx) => (
            <AccordionItem key={idx} value={`faq-${idx}`}>
              <AccordionTrigger className="text-sm text-left">{item.q}</AccordionTrigger>
              <AccordionContent className="text-xs text-muted-foreground leading-relaxed">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
};

export default DashboardSupport;
