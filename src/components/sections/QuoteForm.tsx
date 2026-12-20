"use client";

import { AlertCircle, Check, Loader2 } from "lucide-react";
import { useState } from "react";
import { SITE_CONFIG } from "@/lib/config";
import {
  BUDGET_OPTIONS,
  QUOTE_PROJECT_TYPES,
  quoteFormSchema,
  type QuoteFormValues,
} from "@/lib/schemas";
import { cn } from "@/lib/utils";

type FieldErrors = Partial<Record<keyof QuoteFormValues, string>>;

const INITIAL_VALUES: QuoteFormValues = {
  name: "",
  email: "",
  company: "",
  project_type: QUOTE_PROJECT_TYPES[0],
  budget: BUDGET_OPTIONS[0],
  message: "",
  company_website: "",
};

export function QuoteForm() {
  const [values, setValues] = useState<QuoteFormValues>(INITIAL_VALUES);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const validate = (next: QuoteFormValues): FieldErrors => {
    const res = quoteFormSchema.safeParse(next);
    if (res.success) return {};
    const fieldErrs: FieldErrors = {};
    for (const issue of res.error.issues) {
      const key = issue.path[0] as keyof QuoteFormValues | undefined;
      if (key && !fieldErrs[key]) fieldErrs[key] = issue.message;
    }
    return fieldErrs;
  };

  const handleChange = (field: keyof QuoteFormValues, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate(next));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    if (values.company_website) return;

    const fieldErrs = validate(values);
    setErrors(fieldErrs);
    setTouched({ name: true, email: true, company: true, message: true });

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
        body: JSON.stringify({ formType: "quote", ...values }),
      });
      const payload = (await res.json().catch(() => null)) as {
        message?: string;
        ok?: boolean;
      } | null;

      if (!res.ok) {
        setStatus({
          type: "error",
          message:
            payload?.message ??
            "Could not send your quote request right now. Please try again or email us directly.",
        });
        return;
      }

      setStatus({
        type: "success",
        message:
          payload?.message ??
          "Thanks — your quote request is in. We'll reply with a scoped recommendation within one business day.",
      });
      setValues(INITIAL_VALUES);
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

  return (
    <form className="card" onSubmit={handleSubmit} noValidate>
      <div className="form-grid cols-2">
        <div
          className={cn(
            "field",
            touched.name && (errors.name ? "has-error" : "has-success"),
          )}
        >
          <label htmlFor="q-name">Name</label>
          <div className="field-input-wrap">
            <input
              type="text"
              id="q-name"
              name="name"
              required
              autoComplete="name"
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
        </div>

        <div
          className={cn(
            "field",
            touched.email && (errors.email ? "has-error" : "has-success"),
          )}
        >
          <label htmlFor="q-email">Email</label>
          <div className="field-input-wrap">
            <input
              type="email"
              id="q-email"
              name="email"
              required
              autoComplete="email"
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
        </div>

        <div className="field">
          <label htmlFor="q-company">Company</label>
          <input
            type="text"
            id="q-company"
            name="company"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => handleChange("company", e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="q-project">Project type</label>
          <select
            id="q-project"
            name="project_type"
            value={values.project_type}
            onChange={(e) => handleChange("project_type", e.target.value)}
          >
            {QUOTE_PROJECT_TYPES.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="field field--full">
          <label htmlFor="q-budget">Budget range</label>
          <select
            id="q-budget"
            name="budget"
            value={values.budget}
            onChange={(e) => handleChange("budget", e.target.value)}
          >
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="field field--full">
          <label htmlFor="q-message">Project details</label>
          <textarea
            id="q-message"
            name="message"
            rows={4}
            value={values.message}
            onChange={(e) => handleChange("message", e.target.value)}
          />
        </div>
      </div>

      <div className="honeypot" aria-hidden="true">
        <label htmlFor="q-company_website">Company website</label>
        <input
          type="text"
          id="q-company_website"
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
        {submitting && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
        <span>{submitting ? "Sending..." : "Request My Quote"}</span>
      </button>

      {status && (
        <div className={cn("form-status", status.type)} role="status" aria-live="polite">
          {status.message}
        </div>
      )}
    </form>
  );
}
