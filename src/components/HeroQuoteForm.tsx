"use client";

import { FormEvent, useState } from "react";
import { FormConfirmation } from "@/components/FormConfirmation";
import { isValidPhone, required } from "@/lib/validation";

type FormState = {
  issueType: string;
  urgency: string;
  name: string;
  phone: string;
  description: string;
};

const INITIAL: FormState = {
  issueType: "",
  urgency: "",
  name: "",
  phone: "",
  description: "",
};

export function HeroQuoteForm() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!required(form.issueType)) nextErrors.issueType = "Select an issue type.";
    if (!required(form.urgency)) nextErrors.urgency = "Select urgency.";
    if (!required(form.name)) nextErrors.name = "Enter your name.";
    if (!isValidPhone(form.phone)) nextErrors.phone = "Enter a valid 10-digit phone number.";
    if (!required(form.description)) nextErrors.description = "Briefly describe the issue.";
    setErrors(nextErrors);
    setSubmitted(Object.keys(nextErrors).length === 0);
  }

  if (submitted) {
    return (
      <FormConfirmation title="Estimate request captured on this page">
        <dl className="mt-4 grid gap-2 text-sm">
          <div>
            <dt className="font-semibold text-navy">Issue type</dt>
            <dd>{form.issueType}</dd>
          </div>
          <div>
            <dt className="font-semibold text-navy">Urgency</dt>
            <dd>{form.urgency}</dd>
          </div>
          <div>
            <dt className="font-semibold text-navy">Name</dt>
            <dd>{form.name}</dd>
          </div>
          <div>
            <dt className="font-semibold text-navy">Phone</dt>
            <dd>{form.phone}</dd>
          </div>
          <div>
            <dt className="font-semibold text-navy">Description</dt>
            <dd>{form.description}</dd>
          </div>
        </dl>
      </FormConfirmation>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3" noValidate>
      <div>
        <h2 className="font-heading text-xl font-extrabold text-navy">Request Service / Free Estimate</h2>
        <p className="mt-1 text-sm text-muted">Client-side demonstration form. Nothing is emailed or posted.</p>
      </div>

      <label className="grid gap-1 text-sm font-semibold text-navy">
        Issue Type
        <select
          className="tap-target rounded-xl border border-navy/15 bg-white px-3 py-2.5 font-normal text-ink"
          value={form.issueType}
          onChange={(event) => update("issueType", event.target.value)}
        >
          <option value="">Select one</option>
          <option value="Plumbing">Plumbing</option>
          <option value="Irrigation">Irrigation</option>
          <option value="Both">Both</option>
        </select>
        {errors.issueType ? <span className="font-normal text-cta">{errors.issueType}</span> : null}
      </label>

      <label className="grid gap-1 text-sm font-semibold text-navy">
        Urgency
        <select
          className="tap-target rounded-xl border border-navy/15 bg-white px-3 py-2.5 font-normal text-ink"
          value={form.urgency}
          onChange={(event) => update("urgency", event.target.value)}
        >
          <option value="">Select one</option>
          <option value="Emergency / Today">Emergency / Today</option>
          <option value="This Week">This Week</option>
          <option value="Flexible / Estimate">Flexible / Estimate</option>
        </select>
        {errors.urgency ? <span className="font-normal text-cta">{errors.urgency}</span> : null}
      </label>

      <label className="grid gap-1 text-sm font-semibold text-navy">
        Name
        <input
          className="tap-target rounded-xl border border-navy/15 px-3 py-2.5 font-normal text-ink"
          value={form.name}
          onChange={(event) => update("name", event.target.value)}
          autoComplete="name"
        />
        {errors.name ? <span className="font-normal text-cta">{errors.name}</span> : null}
      </label>

      <label className="grid gap-1 text-sm font-semibold text-navy">
        Phone
        <input
          className="tap-target rounded-xl border border-navy/15 px-3 py-2.5 font-normal text-ink"
          value={form.phone}
          onChange={(event) => update("phone", event.target.value)}
          autoComplete="tel"
          inputMode="tel"
        />
        {errors.phone ? <span className="font-normal text-cta">{errors.phone}</span> : null}
      </label>

      <label className="grid gap-1 text-sm font-semibold text-navy">
        Brief description
        <textarea
          className="min-h-24 rounded-xl border border-navy/15 px-3 py-2.5 font-normal text-ink"
          value={form.description}
          onChange={(event) => update("description", event.target.value)}
        />
        {errors.description ? <span className="font-normal text-cta">{errors.description}</span> : null}
      </label>

      <button
        type="submit"
        className="tap-target rounded-xl bg-cta px-4 py-3 font-bold text-white hover:bg-cta-hover"
      >
        Request Service
      </button>
    </form>
  );
}
