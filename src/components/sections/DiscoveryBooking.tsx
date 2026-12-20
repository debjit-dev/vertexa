"use client";

import Link from "next/link";
import { AlertCircle, Check, Loader2, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { DISCOVERY_SLOTS } from "@/data/site";
import { SITE_CONFIG } from "@/lib/config";
import {
  contactFormSchema,
  SERVICE_OPTIONS,
  type ContactFormValues,
} from "@/lib/schemas";
import { cn } from "@/lib/utils";

type FieldErrors = Partial<Record<keyof ContactFormValues, string>>;

interface DiscoveryBookingProps {
  initialService?: string;
}

export function DiscoveryBooking({ initialService }: DiscoveryBookingProps) {
  const matchedService =
    SERVICE_OPTIONS.find((opt) =>
      initialService?.toLowerCase().includes(opt.toLowerCase()),
    ) ?? SERVICE_OPTIONS[0];

  const [values, setValues] = useState<ContactFormValues>({
    name: "",
    email: "",
    phone: "",
    service_interest: matchedService,
    subject: "",
    message: "",
    company_website: "",
  });

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("service");
    if (!param) return;
    const match = SERVICE_OPTIONS.find((opt) =>
      param.toLowerCase().includes(opt.toLowerCase()),
    );
    if (!match) return;
    const id = window.requestAnimationFrame(() => {
      setValues((prev) => ({ ...prev, service_interest: match }));
    });
    return () => window.cancelAnimationFrame(id);
  }, []);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const validate = (next: ContactFormValues): FieldErrors => {
    const res = contactFormSchema.safeParse(next);
    if (res.success) return {};
    const fieldErrs: FieldErrors = {};
    for (const issue of res.error.issues) {
      const key = issue.path[0] as keyof ContactFormValues | undefined;
      if (key && !fieldErrs[key]) fieldErrs[key] = issue.message;
    }
    return fieldErrs;
  };

  const handleChange = (field: keyof ContactFormValues, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate(next));
  };

  const selectSlot = (slotValue: string) => {
    if (selectedSlot === slotValue) {
      setSelectedSlot(null);
      return;
    }
    setSelectedSlot(slotValue);
    setValues((prev) => {
      const next: ContactFormValues = {
        ...prev,
        subject: prev.subject.includes("Discovery Call")
          ? prev.subject
          : `Discovery Call Request: ${slotValue}`,
        message: prev.message.includes("Preferred Slot:")
          ? prev.message
          : `${prev.message ? `${prev.message}\n\n` : ""}Preferred Slot: ${slotValue}`,
      };
      setErrors(validate(next));
      return next;
    });
    setTouched((prev) => ({ ...prev, subject: true, message: true }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    if (values.company_website) return;

    const fieldErrs = validate(values);
    setErrors(fieldErrs);
    setTouched({
      name: true,
      email: true,
      phone: true,
      subject: true,
      message: true,
    });

    if (Object.keys(fieldErrs).length > 0) {
      setStatus({
        type: "error",
        message: "Please fix the highlighted fields above.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(SITE_CONFIG.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formType: "contact", ...values }),
      });
      const payload = (await res.json().catch(() => null)) as {
        message?: string;
      } | null;

      if (!res.ok) {
        setStatus({
          type: "error",
          message:
            payload?.message ??
            "Could not send your message right now. Please try again or email us directly.",
        });
        return;
      }

      setStatus({
        type: "success",
        message:
          payload?.message ??
          "Thanks — your message is in. We'll be in touch within one business day.",
      });
      setValues({
        name: "",
        email: "",
        phone: "",
        service_interest: SERVICE_OPTIONS[0],
        subject: "",
        message: "",
        company_website: "",
      });
      setSelectedSlot(null);
      setTouched({});
      setErrors({});
    } catch {
      setStatus({
        type: "error",
        message:
          "Something went wrong sending that. Please try again or email hello@vertexa.agency.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const socialItems = [
    { label: "Vertexa on LinkedIn", short: "in", href: SITE_CONFIG.social.linkedin },
    { label: "Vertexa on X", short: "X", href: SITE_CONFIG.social.x },
    { label: "Vertexa on Instagram", short: "IG", href: SITE_CONFIG.social.instagram },
  ];

  return (
    <div className="container two-col two-col--top">
      <form className="card contact-form-card" onSubmit={handleSubmit} noValidate>
        <div className="form-intro">
          <span className="form-intro-icon" aria-hidden="true">
            <Mail size={22} />
          </span>
          <div>
            <h2>Send us a message</h2>
            <p>
              Every field checks itself live as you type — no surprises when you hit
              submit.
            </p>
          </div>
        </div>

        <div className="form-grid cols-2">
          <div
            className={cn(
              "field",
              touched.name && (errors.name ? "has-error" : "has-success"),
            )}
          >
            <label htmlFor="c-name">Name</label>
            <div className="field-input-wrap">
              <input
                type="text"
                id="c-name"
                name="name"
                required
                autoComplete="name"
                placeholder="Your full name"
                value={values.name}
                onChange={(e) => handleChange("name", e.target.value)}
                onBlur={() => setTouched((p) => ({ ...p, name: true }))}
                aria-invalid={Boolean(touched.name && errors.name)}
              />
              {touched.name &&
                (errors.name ? (
                  <AlertCircle
                    size={18}
                    className="field-icon field-icon--invalid"
                    aria-hidden="true"
                  />
                ) : (
                  <Check
                    size={18}
                    className="field-icon field-icon--valid"
                    aria-hidden="true"
                  />
                ))}
            </div>
            {touched.name && errors.name && (
              <span className="field-error">{errors.name}</span>
            )}
            {touched.name && !errors.name && (
              <span className="field-success">Looks good.</span>
            )}
          </div>

          <div
            className={cn(
              "field",
              touched.email && (errors.email ? "has-error" : "has-success"),
            )}
          >
            <label htmlFor="c-email">Email</label>
            <div className="field-input-wrap">
              <input
                type="email"
                id="c-email"
                name="email"
                required
                autoComplete="email"
                placeholder="you@company.com"
                value={values.email}
                onChange={(e) => handleChange("email", e.target.value)}
                onBlur={() => setTouched((p) => ({ ...p, email: true }))}
                aria-invalid={Boolean(touched.email && errors.email)}
              />
              {touched.email &&
                (errors.email ? (
                  <AlertCircle
                    size={18}
                    className="field-icon field-icon--invalid"
                    aria-hidden="true"
                  />
                ) : (
                  <Check
                    size={18}
                    className="field-icon field-icon--valid"
                    aria-hidden="true"
                  />
                ))}
            </div>
            {touched.email && errors.email && (
              <span className="field-error">{errors.email}</span>
            )}
            {touched.email && !errors.email && (
              <span className="field-success">Valid email address.</span>
            )}
          </div>

          <div
            className={cn(
              "field",
              touched.phone &&
                values.phone.length > 0 &&
                (errors.phone ? "has-error" : "has-success"),
            )}
          >
            <label htmlFor="c-phone">
              Phone <span className="field-hint">(optional)</span>
            </label>
            <div className="field-input-wrap">
              <input
                type="tel"
                id="c-phone"
                name="phone"
                autoComplete="tel"
                placeholder="+91 00000 00000"
                value={values.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                onBlur={() => setTouched((p) => ({ ...p, phone: true }))}
                aria-invalid={Boolean(touched.phone && errors.phone)}
              />
              {touched.phone &&
                values.phone.length > 0 &&
                (errors.phone ? (
                  <AlertCircle
                    size={18}
                    className="field-icon field-icon--invalid"
                    aria-hidden="true"
                  />
                ) : (
                  <Check
                    size={18}
                    className="field-icon field-icon--valid"
                    aria-hidden="true"
                  />
                ))}
            </div>
            {touched.phone && errors.phone && (
              <span className="field-error">{errors.phone}</span>
            )}
          </div>

          <div className="field">
            <label htmlFor="c-interest">I&apos;m interested in</label>
            <select
              id="c-interest"
              name="service_interest"
              value={values.service_interest}
              onChange={(e) => handleChange("service_interest", e.target.value)}
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div
            className={cn(
              "field field--full",
              touched.subject && (errors.subject ? "has-error" : "has-success"),
            )}
          >
            <label htmlFor="c-subject">Subject</label>
            <div className="field-input-wrap">
              <input
                type="text"
                id="c-subject"
                name="subject"
                required
                placeholder="What's this about?"
                value={values.subject}
                onChange={(e) => handleChange("subject", e.target.value)}
                onBlur={() => setTouched((p) => ({ ...p, subject: true }))}
                aria-invalid={Boolean(touched.subject && errors.subject)}
              />
              {touched.subject &&
                (errors.subject ? (
                  <AlertCircle
                    size={18}
                    className="field-icon field-icon--invalid"
                    aria-hidden="true"
                  />
                ) : (
                  <Check
                    size={18}
                    className="field-icon field-icon--valid"
                    aria-hidden="true"
                  />
                ))}
            </div>
            {touched.subject && errors.subject && (
              <span className="field-error">{errors.subject}</span>
            )}
            {touched.subject && !errors.subject && (
              <span className="field-success">Looks good.</span>
            )}
          </div>

          <div
            className={cn(
              "field field--full",
              touched.message && (errors.message ? "has-error" : "has-success"),
            )}
          >
            <label htmlFor="c-message">Message</label>
            <div className="field-input-wrap">
              <textarea
                id="c-message"
                name="message"
                rows={5}
                required
                placeholder="Tell us a bit about your project..."
                value={values.message}
                onChange={(e) => handleChange("message", e.target.value)}
                onBlur={() => setTouched((p) => ({ ...p, message: true }))}
                aria-invalid={Boolean(touched.message && errors.message)}
              />
              {touched.message &&
                (errors.message ? (
                  <AlertCircle
                    size={18}
                    className="field-icon field-icon--top field-icon--invalid"
                    aria-hidden="true"
                  />
                ) : (
                  <Check
                    size={18}
                    className="field-icon field-icon--top field-icon--valid"
                    aria-hidden="true"
                  />
                ))}
            </div>
            {touched.message && errors.message && (
              <span className="field-error">{errors.message}</span>
            )}
            {touched.message && !errors.message && (
              <span className="field-success">Great — that&apos;s plenty of detail.</span>
            )}
          </div>
        </div>

        <div className="honeypot" aria-hidden="true">
          <label htmlFor="c-company_website">Company website</label>
          <input
            type="text"
            id="c-company_website"
            name="company_website"
            tabIndex={-1}
            autoComplete="off"
            value={values.company_website}
            onChange={(e) => handleChange("company_website", e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary btn-block"
          style={{ marginTop: "1.4rem" }}
          disabled={submitting}
        >
          {submitting && (
            <Loader2 size={18} className="animate-spin" aria-hidden="true" />
          )}
          <span>{submitting ? "Sending..." : "Send Message"}</span>
        </button>

        {status && (
          <div
            className={cn("form-status", status.type)}
            role="status"
            aria-live="polite"
          >
            {status.message}
          </div>
        )}
      </form>

      <div>
        <div className="card">
          <h3>Instant Discovery Booking</h3>
          <p style={{ fontSize: "0.92rem", marginBottom: "0.75rem" }}>
            Select a preferred 20-minute video intro slot to pre-fill your inquiry:
          </p>
          <div className="booking-slots" role="group" aria-label="Discovery call slots">
            {DISCOVERY_SLOTS.map((slot) => (
              <button
                key={slot.value}
                type="button"
                className={cn("slot-btn", selectedSlot === slot.value && "is-selected")}
                aria-pressed={selectedSlot === slot.value}
                onClick={() => selectSlot(slot.value)}
              >
                {slot.label}
              </button>
            ))}
          </div>
          <p style={{ fontSize: "0.84rem", marginBottom: "0.85rem" }}>
            We&apos;ll confirm with a Google Meet or Zoom invite upon submission.
          </p>
          <p style={{ fontSize: "0.9rem", marginBottom: "0.5rem" }}>
            <strong>Email:</strong>{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              style={{ color: "var(--text-accent)", textDecoration: "underline" }}
            >
              {SITE_CONFIG.email}
            </a>
          </p>
          <p style={{ fontSize: "0.9rem", marginBottom: "1rem" }}>
            <strong>Location:</strong> {SITE_CONFIG.address.formatted}
          </p>
          <div className="social-row social-row--light">
            {socialItems.map((s) =>
              s.href ? (
                <a
                  key={s.short}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                >
                  {s.short}
                </a>
              ) : (
                <Link key={s.short} href="/about" aria-label={s.label}>
                  {s.short}
                </Link>
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
