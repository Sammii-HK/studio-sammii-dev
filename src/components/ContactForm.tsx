"use client";

import { useRef, useState } from "react";
import Button from "./Button";
import { enquiryTopics, timelineOptions, topicGuidance, type TopicValue } from "@/lib/studio";

const inputClasses =
  "w-full px-4 py-3 border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-black dark:text-white rounded-xl focus:ring-2 focus:ring-black dark:focus:ring-white focus:border-transparent";
const labelClasses = "block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2";
const errorClasses = "mt-2 text-sm text-red-700 dark:text-red-400";

type Fields = {
  name: string;
  email: string;
  company: string;
  topic: string;
  budget: string;
  timeline: string;
  message: string;
  website: string; // honeypot
};

const empty: Fields = { name: "", email: "", company: "", topic: "", budget: "", timeline: "", message: "", website: "" };

/** Sends a conversion event if an analytics script has installed `window.va` or `window.plausible`. Safe to call without one. */
function track(event: string, data: Record<string, string>) {
  const w = window as unknown as { va?: (a: string, b: { name: string; data?: unknown }) => void; plausible?: (n: string, o: { props: unknown }) => void };
  try {
    w.va?.("event", { name: event, data });
    w.plausible?.(event, { props: data });
  } catch {
    /* analytics must never break the form */
  }
}

export default function ContactForm({ initialTopic = "" }: { initialTopic?: string }) {
  const [formData, setFormData] = useState<Fields>({
    ...empty,
    topic: enquiryTopics.some((t) => t.value === initialTopic) ? initialTopic : "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const statusRef = useRef<HTMLDivElement>(null);

  const guidance = formData.topic ? topicGuidance[formData.topic as TopicValue] : null;
  const budgets = guidance?.budgets ?? topicGuidance.other.budgets;
  const canSubmit = formData.name.trim() && formData.email.trim() && formData.message.trim();
  // The £500 deposit is for fixed-scope projects; packages, bespoke work, agencies, contracts and rescues don't take one.
  const showDeposit = formData.topic === "" || formData.topic === "project";

  const validate = () => {
    const next: Record<string, string> = {};
    if (!formData.name.trim()) next.name = "Please tell me your name.";
    if (!formData.email.trim()) next.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) next.email = "Please enter a valid email address.";
    if (!formData.message.trim()) next.message = "Please tell me a little about what you need.";
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(Object.keys(next)[0])?.focus();
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.website) return; // honeypot triggered
    if (!validate()) return;
    setIsSubmitting(true);
    setStatus(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        track("enquiry_sent", { topic: formData.topic || "none" });
        setStatus({ ok: true, text: data.message });
        setFormData({ ...empty });
        setErrors({});
      } else {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setStatus({ ok: false, text: data.error || "Something went wrong. Please try again, or email hello@sammii.dev." });
      }
    } catch {
      setStatus({ ok: false, text: "Something went wrong. Please try again, or email hello@sammii.dev." });
    } finally {
      setIsSubmitting(false);
      requestAnimationFrame(() => statusRef.current?.focus());
    }
  };

  const handleDeposit = async () => {
    if (formData.website || !validate()) return;
    setIsRedirecting(true);
    setStatus(null);
    try {
      // The enquiry goes first. A failed notification must not block a payment the customer has chosen to make:
      // the payment itself notifies me through the webhook.
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: formData.name, email: formData.email, projectDescription: formData.message }),
      });
      const data = await res.json();
      if (data.url) {
        track("deposit_started", { topic: formData.topic || "none" });
        window.location.href = data.url;
      } else {
        setStatus({ ok: false, text: "Could not create checkout session. Please try again." });
        setIsRedirecting(false);
      }
    } catch {
      setStatus({ ok: false, text: "Something went wrong. Please try again." });
      setIsRedirecting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value, ...(name === "topic" ? { budget: "" } : {}) }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const field = (name: string) => ({
    "aria-invalid": errors[name] ? (true as const) : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  const err = (name: string) =>
    errors[name] ? (
      <p id={`${name}-error`} className={errorClasses}>
        {errors[name]}
      </p>
    ) : null;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Honeypot: hidden from real users */}
      <div style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
        <input type="text" name="website" value={formData.website} onChange={handleChange} tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor="topic" className={labelClasses}>
          What is this about?
        </label>
        <select id="topic" name="topic" value={formData.topic} onChange={handleChange} className={inputClasses}>
          <option value="">Choose one</option>
          {enquiryTopics.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className={labelClasses}>
            Name
          </label>
          <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required autoComplete="name" className={inputClasses} {...field("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="email" className={labelClasses}>
            Email
          </label>
          <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required autoComplete="email" className={inputClasses} {...field("email")} />
          {err("email")}
        </div>
      </div>

      <div>
        <label htmlFor="company" className={labelClasses}>
          Company or project <span className="font-normal text-neutral-500">(optional)</span>
        </label>
        <input type="text" id="company" name="company" value={formData.company} onChange={handleChange} autoComplete="organization" className={inputClasses} />
      </div>

      {formData.topic !== "contract" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="budget" className={labelClasses}>
              Budget <span className="font-normal text-neutral-500">(optional)</span>
            </label>
            <select id="budget" name="budget" value={formData.budget} onChange={handleChange} className={inputClasses}>
              <option value="">Select a range</option>
              {budgets.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="timeline" className={labelClasses}>
              Timeline <span className="font-normal text-neutral-500">(optional)</span>
            </label>
            <select id="timeline" name="timeline" value={formData.timeline} onChange={handleChange} className={inputClasses}>
              <option value="">Select a timeline</option>
              {timelineOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      <div>
        <label htmlFor="message" className={labelClasses}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={5}
          required
          className={`${inputClasses} resize-none`}
          placeholder={guidance?.placeholder ?? "Tell me about your project."}
          {...field("message")}
        />
        {err("message")}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Button type="submit" variant={showDeposit ? "secondary" : "primary"} disabled={isSubmitting || isRedirecting}>
          {isSubmitting ? "Sending..." : "Send enquiry"}
        </Button>
        {showDeposit && (
          <Button type="button" variant="primary" onClick={handleDeposit} disabled={!canSubmit || isSubmitting || isRedirecting}>
            {isRedirecting ? "Redirecting..." : "Pay £500 deposit to secure your start date"}
          </Button>
        )}
      </div>

      <p className="text-sm text-neutral-500 dark:text-neutral-400">
        {showDeposit
          ? "The deposit is for fixed-scope projects. It locks in your project slot and is deducted from your final invoice."
          : "No deposit needed. Send the enquiry and I'll reply within one working day."}
      </p>

      <div ref={statusRef} tabIndex={-1} role="status" aria-live="polite" className="outline-none">
        {status && (
          <div
            className={`mt-4 p-4 rounded-xl text-sm ${
              status.ok ? "bg-green-50 text-green-700 border border-green-200" : "bg-red-50 text-red-700 border border-red-200"
            }`}
          >
            {status.text}
          </div>
        )}
      </div>
    </form>
  );
}
