import React, { useState } from "react";
import { ContactFormData, ContactResponse } from "../types";
import { Mail, MessageSquare, Send, CheckCircle2, AlertTriangle, ShieldCheck, RefreshCw, Star } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
    honeypot: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({});
  const [recentRequests, setRecentRequests] = useState<any[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field-level error when user starts typing again
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setStatusMessage("");
    setFieldErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data: ContactResponse = await response.json();

      if (response.ok && data.success) {
        setSubmitStatus("success");
        setStatusMessage(data.message);
        // Add log entry to show real-time validation in UI
        const newLog = {
          timestamp: new Date().toLocaleTimeString(),
          email: formData.email,
          status: "PASSED validation checks & honepot bypass negative",
          type: "SECURE"
        };
        setRecentRequests((prev) => [newLog, ...prev]);

        // Reset form inputs except honeypot to clear fully
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
          honeypot: ""
        });
      } else {
        setSubmitStatus("error");
        setStatusMessage(data.message || "Submission rejected by system.");
        if (data.errors) {
          setFieldErrors(data.errors);
        }
        
        // Add log entry
        const failedLog = {
          timestamp: new Date().toLocaleTimeString(),
          email: formData.email || "unknown",
          status: "FAILED syntax or domain block rules",
          type: "BLOCKED"
        };
        setRecentRequests((prev) => [failedLog, ...prev]);
      }
    } catch (err) {
      setSubmitStatus("error");
      setStatusMessage("Could not connect to the security filter server. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-150 dark:border-emerald-900/40 text-emerald-700 dark:text-emerald-450 text-xs font-mono rounded-full mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            SECURED SPAM-RESISTANT GATEWAY
          </div>
          <h2 className="font-sans font-bold text-3xl sm:text-4.25xl text-slate-900 dark:text-neutral-50 tracking-tight leading-tight">
            Initiate Consultation & Contact
          </h2>
          <p className="font-sans text-slate-600 dark:text-slate-400 mt-4 leading-relaxed">
            Interested in optimizing server-side scaling, data visualization grids, or generative workflows? Leave a secure message below.
          </p>
        </div>

        {/* Form panel grids */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Details & Real-Time Firewall logs */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-xs">
              <h3 className="font-sans font-bold text-xl text-slate-900 dark:text-neutral-50 mb-6">
                Consultation Specs
              </h3>

              <div className="space-y-6 font-sans">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center border border-indigo-100/50 dark:border-indigo-900/30 text-indigo-650 dark:text-violet-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-slate-450 text-xs uppercase tracking-widest font-semibold">Direct Communication</span>
                    <a href="mailto:contact@alexmercer.io" className="text-sm font-semibold text-slate-850 dark:text-slate-200 hover:text-indigo-600 transition-colors mt-0.5 block">
                      contact@alexmercer.io
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center border border-indigo-100/50 dark:border-indigo-900/30 text-indigo-650 dark:text-violet-400 shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-slate-450 text-xs uppercase tracking-widest font-semibold">Spam Prevention Engine</span>
                    <p className="text-sm text-slate-655 dark:text-slate-350 mt-1 leading-relaxed">
                      Powered by server-side regular expressions syntax validation, temporary disposable domains filtering, in-memory IP rate locks, and silent honeypot analysis.
                    </p>
                  </div>
                </div>
              </div>

              {/* Security info grid */}
              <div className="bg-slate-50 dark:bg-slate-950/60 border border-slate-200/40 dark:border-slate-805/40 p-4 rounded-xl mt-8 flex items-center gap-3">
                <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shrink-0" />
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  Firewall State: <span className="text-emerald-500 font-semibold uppercase">ACTIVE & STANDBY</span> for bots
                </span>
              </div>
            </div>

            {/* Real-Time submission telemetry logs inside UI for feedback */}
            <div className="bg-slate-950 text-slate-300 font-mono text-xs p-6 rounded-2xl border border-slate-850 shadow-inner">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4 text-slate-400">
                <span className="text-amber-400 font-bold flex items-center gap-1.5">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  VALIDATION TRANSMISSION LOG
                </span>
                <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded text-slate-300">SECURE SHELL</span>
              </div>

              {recentRequests.length === 0 ? (
                <p className="text-slate-500 italic text-[11px]">
                  No submissions processed in the current session. Submit a message to observe telemetry logs...
                </p>
              ) : (
                <div className="space-y-3 max-h-40 overflow-y-auto pr-2">
                  {recentRequests.map((log, idx) => (
                    <div key={idx} className="border-b border-slate-900/60 pb-2">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-slate-500">[{log.timestamp}]</span>
                        <span className={`font-bold px-1.5 rounded text-[10px] ${
                          log.type === "SECURE" ? "bg-emerald-950 text-emerald-400" : "bg-red-950 text-red-500"
                        }`}>
                          {log.type}
                        </span>
                      </div>
                      <p className="text-slate-300 text-[11px] mt-1 truncate">
                        Mail: <span className="text-indigo-400">{log.email}</span>
                      </p>
                      <p className="text-slate-400 text-[10px] mt-0.5">
                        Log: <span className={log.type === "SECURE" ? "text-emerald-500" : "text-red-400"}>{log.status}</span>
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Interaction Form */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-slate-900 border border-slate-205/50 dark:border-slate-800/50 rounded-2xl p-8 shadow-xs">
              
              <h3 className="font-sans font-bold text-xl text-slate-900 dark:text-neutral-50 mb-6 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-indigo-500" />
                Secure Transit Form
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5 font-sans">
                
                {/* Visual anti-bot honeypot field. 
                    Absolutely zero visibility, tabIndex -1 removes it from keyboard navigation entirely,
                    autoComplete off keeps it clear for normal autocomplete engines. */}
                <input
                  type="text"
                  name="honeypot"
                  id="contact-honeypot"
                  value={formData.honeypot}
                  onChange={handleChange}
                  className="absolute opacity-0 -z-50 pointer-events-none w-0 h-0"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  placeholder="Leave empty"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name Input */}
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold uppercase text-slate-500 dark:text-slate-400 tracking-wider mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="contact-name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Alex Mercer"
                      className={`w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all dark:text-neutral-50 ${
                        fieldErrors.name
                          ? "border-red-500 focus:ring-red-200"
                          : "border-slate-200 dark:border-slate-800/80 focus:border-indigo-500 focus:ring-indigo-100 dark:focus:ring-violet-950"
                      }`}
                    />
                    {fieldErrors.name && (
                      <p className="text-xs text-red-500 font-medium mt-1.5 flex items-center gap-1">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" /> {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  {/* Email Input with special regex secure indicators */}
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold uppercase text-slate-500 dark:text-slate-400 tracking-wider mb-2">
                      Email Address <span className="text-[10px] text-indigo-600 dark:text-violet-400 font-mono italic">(scanned)</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="contact-email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="alex@domain.io"
                      className={`w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all dark:text-neutral-50 ${
                        fieldErrors.email
                          ? "border-red-500 focus:ring-red-200"
                          : "border-slate-200 dark:border-slate-800/80 focus:border-indigo-500 focus:ring-indigo-100 dark:focus:ring-violet-950"
                      }`}
                    />
                    {fieldErrors.email && (
                      <p className="text-xs text-red-500 font-medium mt-1.5 flex items-center gap-1">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" /> {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject Input */}
                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-semibold uppercase text-slate-500 dark:text-slate-400 tracking-wider mb-2">
                    Subject / Project Goal
                  </label>
                  <input
                    type="text"
                    name="subject"
                    id="contact-subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="SaaS Analytics Observability Architecture"
                    className={`w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all dark:text-neutral-50 ${
                      fieldErrors.subject
                        ? "border-red-500 focus:ring-red-200"
                        : "border-slate-200 dark:border-slate-800/80 focus:border-indigo-500 focus:ring-indigo-100 dark:focus:ring-violet-950"
                    }`}
                  />
                  {fieldErrors.subject && (
                    <p className="text-xs text-red-500 font-medium mt-1.5 flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" /> {fieldErrors.subject}
                    </p>
                  )}
                </div>

                {/* Message Input with max letters validation indicator */}
                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold uppercase text-slate-500 dark:text-slate-400 tracking-wider mb-2 flex justify-between items-center">
                    <span>Detailed Brief</span>
                    <span className="text-[10px] font-mono text-slate-400">
                      {formData.message.length} / 2500 letters
                    </span>
                  </label>
                  <textarea
                    name="message"
                    id="contact-message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Explain challenge parameters, telemetry rates, or AI taxonomies..."
                    className={`w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all dark:text-neutral-50 resize-y ${
                      fieldErrors.message
                        ? "border-red-500 focus:ring-red-200"
                        : "border-slate-200 dark:border-slate-800/80 focus:border-indigo-500 focus:ring-indigo-100 dark:focus:ring-violet-950"
                    }`}
                  />
                  {fieldErrors.message && (
                    <p className="text-xs text-red-500 font-medium mt-1.5 flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" /> {fieldErrors.message}
                    </p>
                  )}
                </div>

                {/* Submitting Actions Buttons & Feedback Bars */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                  
                  {/* API response message block */}
                  <div className="w-full sm:w-auto">
                    <AnimatePresence mode="wait">
                      {submitStatus !== "idle" && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          className={`px-4 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2 border ${
                            submitStatus === "success"
                              ? "bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-250/50 text-emerald-800 dark:text-emerald-400"
                              : "bg-red-50/50 dark:bg-red-950/20 border-red-250/50 text-red-800 dark:text-red-400"
                          }`}
                        >
                          {submitStatus === "success" ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                          ) : (
                            <AlertTriangle className="w-4 h-4 text-red-500 shrink-0" />
                          )}
                          <span>{statusMessage}</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Standard Submit Button */}
                  <button
                    id="contact-submit-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-6 py-3 bg-indigo-600 dark:bg-violet-600 text-white font-semibold text-xs rounded-xl shadow-lg shadow-indigo-500/10 hover:bg-indigo-700 dark:hover:bg-violet-700 flex items-center justify-center gap-2 cursor-pointer transition-all disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        Firewall Verifying...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Dispersed Secure Submit
                      </>
                    )}
                  </button>

                </div>

              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
