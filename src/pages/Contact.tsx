import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, Phone, Clock, ExternalLink } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

const Contact = () => {
  const { user } = useAuth();
  const [submitted, setSubmitted] = useState(false);
  const [savedToPortal, setSavedToPortal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    email: user?.email || "",
    phone: "",
    company: "",
    track: "",
    duration: "",
    portfolio: "",
    message: "",
  });

  const mailtoHref = `mailto:careers@rsverse.in?subject=${encodeURIComponent(
    `[RSverse Inquiry] ${form.track || "General"} - ${form.fullName || "Visitor"}`,
  )}&body=${encodeURIComponent(
    `Name: ${form.fullName}\nEmail: ${form.email}\nPhone: ${form.phone}\nCollege/Company: ${form.company}\nTrack: ${form.track}\nDuration: ${form.duration}\nResume/Portfolio: ${form.portfolio}\n\nMessage:\n${form.message}`,
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    let persisted = false;
    if (user) {
      const { error } = await supabase.from("support_tickets").insert({
        user_id: user.id,
        issue_type: "General Inquiry",
        subject: `Contact Form: ${form.track || "General Inquiry"} (${form.fullName})`,
        message: [
          `Email: ${form.email}`,
          `Phone: ${form.phone}`,
          `College/Company: ${form.company}`,
          `Track: ${form.track}`,
          `Duration: ${form.duration}`,
          `Portfolio/Resume: ${form.portfolio}`,
          "",
          form.message,
        ].join("\n"),
      });
      if (!error) {
        persisted = true;
      }
    }

    setSubmitting(false);
    setSavedToPortal(persisted);
    setSubmitted(true);
    toast.success(
      persisted
        ? "Inquiry submitted and saved to your support tickets."
        : "Inquiry prepared. You can also send directly via email below.",
    );
  };

  return (
    <div>
      {/* Hero */}
      <section className="py-16 sm:py-24 lg:py-32 bg-gradient-to-br from-primary via-accent to-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-white blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-accent blur-[80px]" />
        </div>
        <div className="site-gutter text-center relative z-10">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-white/70 text-sm font-semibold uppercase tracking-widest mb-4">
            Get In Touch
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-3xl sm:text-5xl md:text-6xl font-bold mb-6"
          >
            Internships & Inquiries
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
            className="text-white/80 max-w-2xl mx-auto text-base sm:text-xl leading-relaxed"
          >
            Have a question about our virtual internships or custom software work? Send us a message below.
          </motion.p>
        </div>
      </section>

      <section className="py-14 sm:py-20 lg:py-24 bg-white">
        <div className="site-gutter">
          <div className="grid gap-8 lg:gap-12 lg:grid-cols-3 w-full">
            {/* Contact Info */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-6">
              <motion.h2 variants={fadeUp} custom={0} className="font-display text-2xl font-bold text-gray-900">
                Internship Program
              </motion.h2>
              {[
                { icon: Mail, label: "Careers Email", value: "careers@rsverse.in", href: "mailto:careers@rsverse.in" },
                { icon: Phone, label: "Contact Phone", value: "+91 78690 21171", href: "tel:+917869021171" },
                { icon: MapPin, label: "Work Mode", value: "Remote / Hybrid (India)" },
                { icon: Clock, label: "Review Time", value: "Within 2-3 business days" },
              ].map((c, i) => (
                <motion.div key={c.label} variants={fadeUp} custom={i + 1} className="flex items-start gap-4 p-4 rounded-xl bg-card shadow-card border border-primary/10">
                  <div className="w-12 h-12 rounded-xl bg-primary/15 flex items-center justify-center shrink-0">
                    <c.icon className="text-primary" size={22} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{c.label}</p>
                    {c.href ? (
                      <a href={c.href} className="text-sm text-gray-500 hover:text-primary transition-colors">{c.value}</a>
                    ) : (
                      <p className="text-sm text-gray-500">{c.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
              <div className="rounded-xl bg-primary/5 border border-primary/15 p-4 text-sm text-gray-600 space-y-2">
                <p className="font-semibold text-gray-900">Ready to enroll directly?</p>
                <p className="text-xs">Create an account and apply inside the Internship Portal so an Admin can approve your domain timeline.</p>
                <Link to="/internships" className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline">
                  Open Internship Portal <ExternalLink size={12} />
                </Link>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-xl bg-card p-8 sm:p-12 shadow-card text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto">
                    <Send className="text-accent" size={28} />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-foreground">
                    {savedToPortal ? "Inquiry Saved!" : "Message Prepared"}
                  </h3>
                  <p className="text-muted-foreground max-w-lg mx-auto text-sm">
                    {savedToPortal
                      ? "Your inquiry has been logged in the support queue and our team will review it within 2-3 business days."
                      : "Click below to send this message directly via your email client, or sign in and apply through the Internship Portal."}
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    {!savedToPortal && (
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
                      >
                        <Mail size={16} /> Send via Email
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="inline-flex items-center gap-2 rounded-xl border border-border px-6 py-3 text-sm font-semibold text-foreground hover:bg-muted transition-colors"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="rounded-xl bg-gray-50 p-5 sm:p-8 shadow-sm border border-gray-100 space-y-5">
                  <div className="grid gap-5 md:grid-cols-2">
                    <motion.div variants={fadeUp} custom={0}>
                      <label className="block text-sm font-medium text-gray-900 mb-1.5">Full Name</label>
                      <input
                        required
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="Your full name"
                      />
                    </motion.div>
                    <motion.div variants={fadeUp} custom={1}>
                      <label className="block text-sm font-medium text-gray-900 mb-1.5">Email Address</label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="you@example.com"
                      />
                    </motion.div>
                  </div>
                  <div className="grid gap-5 md:grid-cols-2">
                    <motion.div variants={fadeUp} custom={2}>
                      <label className="block text-sm font-medium text-gray-900 mb-1.5">Phone Number (Optional)</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </motion.div>
                    <motion.div variants={fadeUp} custom={3}>
                      <label className="block text-sm font-medium text-gray-900 mb-1.5">College / University / Company (Optional)</label>
                      <input
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="Institution or company name"
                      />
                    </motion.div>
                  </div>
                  <div className="grid gap-5 md:grid-cols-2">
                    <motion.div variants={fadeUp} custom={4}>
                      <label className="block text-sm font-medium text-gray-900 mb-1.5">Preferred Track / Topic</label>
                      <select
                        value={form.track}
                        onChange={(e) => setForm({ ...form, track: e.target.value })}
                        className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      >
                        <option value="">Select a track</option>
                        <option value="software-engineering">Software Engineering (Frontend/Backend/Fullstack)</option>
                        <option value="ai-ml">AI/ML & Automation Engineering</option>
                        <option value="ui-ux">UI/UX Design</option>
                        <option value="tech-support">Technical Support & QA</option>
                        <option value="custom-software">Custom Software Project</option>
                        <option value="other">Other</option>
                      </select>
                    </motion.div>
                    <motion.div variants={fadeUp} custom={5}>
                      <label className="block text-sm font-medium text-gray-900 mb-1.5">Duration / Timeline (Optional)</label>
                      <select
                        value={form.duration}
                        onChange={(e) => setForm({ ...form, duration: e.target.value })}
                        className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      >
                        <option value="">Select duration</option>
                        <option value="1-month">1 Month</option>
                        <option value="2-months">2 Months</option>
                        <option value="3-months">3 Months</option>
                        <option value="6-months">6 Months</option>
                        <option value="other">Other / Flexible</option>
                      </select>
                    </motion.div>
                  </div>
                  <motion.div variants={fadeUp} custom={6}>
                    <label className="block text-sm font-medium text-gray-900 mb-1.5">Resume / Portfolio Link (Optional)</label>
                    <input
                      type="url"
                      value={form.portfolio}
                      onChange={(e) => setForm({ ...form, portfolio: e.target.value })}
                      className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="https://github.com/username or resume URL"
                    />
                  </motion.div>
                  <motion.div variants={fadeUp} custom={7}>
                    <label className="block text-sm font-medium text-gray-900 mb-1.5">Message / Internship Query</label>
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                      placeholder="Share your background, skills, or project requirements..."
                    />
                  </motion.div>
                  <motion.div variants={fadeUp} custom={8}>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full rounded-xl bg-primary text-white px-6 py-3.5 font-bold hover:shadow-lg hover:shadow-primary/25 hover:scale-[1.01] transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                    >
                      {submitting ? "Sending..." : "Submit Inquiry"} <Send size={18} />
                    </button>
                  </motion.div>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
