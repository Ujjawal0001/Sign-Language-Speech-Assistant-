"use client";

import { useState } from "react";
import {
  LifeBuoy,
  Mail,
  MessageSquare,
  ChevronDown,
  CheckCircle2,
  Send,
  Copy,
  Check,
  Clock,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

const SUPPORT_EMAIL = "support@auralis.edu";

const FAQS = [
  {
    q: "Which browsers work best for live speech-to-text captions?",
    a: "Auralis uses the native Web Speech API for zero-latency speech recognition. Google Chrome and Microsoft Edge (desktop) provide the highest caption accuracy and continuous recognition stability.",
  },
  {
    q: "How do students join an instructor's live classroom?",
    a: "After signing in as a Student, enter the 6-to-8 character invite code (e.g. AURA-782) shared by your instructor on the Student Dashboard, then open the room to receive live captions and sign updates.",
  },
  {
    q: "Why is my webcam not detecting ISL hand gestures?",
    a: "Ensure camera permissions are granted in your browser address bar, keep your hand well-lit against a plain background, and click 'Enable Gesture Camera' inside the live classroom controls.",
  },
  {
    q: "Is classroom audio or webcam video stored on external servers?",
    a: "No. Speech processing and MediaPipe 21-landmark hand tracking run directly inside your browser. Only finalized text transcripts are saved to your classroom lecture history.",
  },
];

export function CustomerSupport() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("Technical & Setup Help");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState("");
  const [submittedTicket, setSubmittedTicket] = useState(null);

  const handleCopyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(SUPPORT_EMAIL).catch(() => {});
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setFormError("Please enter your full name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError("Please enter a valid email address so we can reply.");
      return;
    }

    if (trimmedMessage.length < 10) {
      setFormError("Please describe your question or issue in at least 10 characters.");
      return;
    }

    const ticketId = `AUR-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedTicket({
      id: ticketId,
      name: trimmedName,
      email: trimmedEmail,
      category,
      subject: subject.trim() || `${category} Inquiry`,
      message: trimmedMessage,
    });

    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <section
      className="py-24 border-t border-auralis-border bg-auralis-bg"
      id="support"
      aria-labelledby="support-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-auralis-accent bg-auralis-highlight px-3 py-1 rounded-full border border-auralis-secondary/60">
            <LifeBuoy className="w-3.5 h-3.5" />
            <span>Customer &amp; Accessibility Support</span>
          </span>
          <h2
            id="support-heading"
            className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-auralis-text mt-4 mb-4"
          >
            Need help setting up your classroom?
          </h2>
          <p className="text-base text-auralis-muted leading-relaxed">
            Whether you are an instructor configuring live captioning, a student testing ISL gesture tracking, or an institution onboarding your department, our support team is ready to assist.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Channels & Interactive FAQs */}
          <div className="lg:col-span-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-white border border-auralis-border shadow-tactile flex flex-col justify-between space-y-4">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-auralis-highlight text-auralis-accent flex items-center justify-center mb-3">
                    <Mail className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-bold text-base text-auralis-text">
                    Email Support Desk
                  </h3>
                  <p className="text-xs text-auralis-muted mt-1 leading-relaxed">
                    Reach out directly for account, classroom code, or accessibility assistance.
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-auralis-border/60">
                  <a
                    href={`mailto:${SUPPORT_EMAIL}?subject=Auralis%20Support%20Request`}
                    className="text-xs font-mono font-bold text-auralis-accent hover:underline truncate"
                  >
                    {SUPPORT_EMAIL}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-auralis-bg border border-auralis-border text-[11px] font-semibold text-auralis-text hover:bg-auralis-surface transition-colors shrink-0 cursor-pointer"
                    aria-label="Copy support email address"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3 h-3 text-auralis-success" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 text-auralis-muted" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-auralis-border shadow-tactile flex flex-col justify-between space-y-4">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-auralis-highlight text-auralis-accent flex items-center justify-center mb-3">
                    <Clock className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-bold text-base text-auralis-text">
                    Response &amp; Onboarding
                  </h3>
                  <p className="text-xs text-auralis-muted mt-1 leading-relaxed">
                    Dedicated support for live lecture troubleshooting, browser mic/webcam setup, and campus rollout.
                  </p>
                </div>

                <div className="pt-3 border-t border-auralis-border/60 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-auralis-muted">Typical Response</span>
                  <span className="text-auralis-success font-bold">Under 24 Hours</span>
                </div>
              </div>
            </div>

            {/* Frequently Asked Questions */}
            <div className="p-6 sm:p-7 rounded-2xl bg-white border border-auralis-border shadow-tactile space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-heading font-bold text-lg text-auralis-text">
                  Quick Answers (FAQ)
                </h3>
                <span className="text-[11px] font-mono font-semibold text-auralis-accent bg-auralis-highlight px-2.5 py-0.5 rounded-full">
                  Self-Service Help
                </span>
              </div>

              <div className="divide-y divide-auralis-border/70">
                {FAQS.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={idx} className="py-3.5 first:pt-1 last:pb-1">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-3 text-left text-xs sm:text-sm font-heading font-bold text-auralis-text hover:text-auralis-accent transition-colors cursor-pointer"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 text-auralis-muted transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-auralis-accent" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-2 text-xs text-auralis-muted leading-relaxed pr-6">
                          {item.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Contact Support Request Form */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-white border border-auralis-border shadow-float">
            <div className="flex items-center gap-3 pb-5 mb-6 border-b border-auralis-border">
              <div className="w-10 h-10 rounded-xl bg-auralis-dark text-white flex items-center justify-center shrink-0">
                <MessageSquare className="w-5 h-5 text-auralis-secondary" />
              </div>
              <div>
                <h3 className="font-heading font-extrabold text-xl text-auralis-text">
                  Send a Support Request
                </h3>
                <p className="text-xs text-auralis-muted">
                  Report an issue, request accessibility assistance, or ask a question.
                </p>
              </div>
            </div>

            {submittedTicket ? (
              <div className="p-6 rounded-2xl bg-auralis-highlight/50 border border-auralis-secondary text-center space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-auralis-accent text-white mx-auto flex items-center justify-center shadow-tactile">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-auralis-accent">
                    Ticket Reference: {submittedTicket.id}
                  </span>
                  <h4 className="font-heading font-extrabold text-lg text-auralis-text">
                    Support Request Prepared
                  </h4>
                  <p className="text-xs text-auralis-muted max-w-md mx-auto leading-relaxed">
                    Thank you, <strong>{submittedTicket.name}</strong>. Your inquiry under{" "}
                    <strong>{submittedTicket.category}</strong> is ready. You can also send it directly via your email client below.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <a
                    href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
                      `[${submittedTicket.id}] ${submittedTicket.subject}`
                    )}&body=${encodeURIComponent(
                      `Name: ${submittedTicket.name}\nReply Email: ${submittedTicket.email}\nCategory: ${submittedTicket.category}\n\n${submittedTicket.message}`
                    )}`}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-auralis-accent hover:bg-auralis-accent-hover text-white text-xs font-bold shadow-tactile transition-all"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Open in Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedTicket(null)}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-auralis-border bg-white hover:bg-auralis-bg text-xs font-bold text-auralis-text transition-colors cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {formError && (
                  <div
                    className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2"
                    role="alert"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="support-name"
                      className="block text-xs font-bold uppercase tracking-wider text-auralis-text mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="support-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Aarav Sharma"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-auralis-border text-sm text-auralis-text placeholder:text-auralis-muted focus:outline-none focus:ring-2 focus:ring-auralis-accent transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="support-email"
                      className="block text-xs font-bold uppercase tracking-wider text-auralis-text mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="support-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@university.edu"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-auralis-border text-sm text-auralis-text placeholder:text-auralis-muted focus:outline-none focus:ring-2 focus:ring-auralis-accent transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="support-category"
                      className="block text-xs font-bold uppercase tracking-wider text-auralis-text mb-1.5"
                    >
                      Support Topic
                    </label>
                    <select
                      id="support-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-auralis-border text-sm text-auralis-text focus:outline-none focus:ring-2 focus:ring-auralis-accent transition-all cursor-pointer"
                    >
                      <option value="Technical & Setup Help">Technical &amp; Setup Help</option>
                      <option value="Student Classroom Access">Student Classroom Access</option>
                      <option value="Instructor Onboarding">Instructor Onboarding</option>
                      <option value="Accessibility Feedback">Accessibility Feedback</option>
                      <option value="Bug Report">Bug Report</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="support-subject"
                      className="block text-xs font-bold uppercase tracking-wider text-auralis-text mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      id="support-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Brief summary of your question"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-auralis-border text-sm text-auralis-text placeholder:text-auralis-muted focus:outline-none focus:ring-2 focus:ring-auralis-accent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="support-message"
                    className="block text-xs font-bold uppercase tracking-wider text-auralis-text mb-1.5"
                  >
                    How can we help? *
                  </label>
                  <textarea
                    id="support-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe what you need help with (e.g. browser type, classroom code issue, or accessibility request)..."
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-auralis-border text-sm text-auralis-text placeholder:text-auralis-muted focus:outline-none focus:ring-2 focus:ring-auralis-accent transition-all"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5 text-[11px] text-auralis-muted">
                    <ShieldCheck className="w-4 h-4 text-auralis-success shrink-0" />
                    <span>WCAG-accessible support desk</span>
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-auralis-accent hover:bg-auralis-accent-hover text-white font-heading font-bold text-sm shadow-tactile transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Support Request</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
