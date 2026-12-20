"use client";

import { FormEvent, useMemo, useState } from "react";
import { FormConfirmation } from "@/components/FormConfirmation";
import { isValidPhone, isValidZip, required } from "@/lib/validation";

const PLUMBING_ISSUES = [
  "Drain or sewer clog",
  "Leak repair",
  "Water heater",
  "Faucet, toilet, or fixture",
  "Emergency leak",
  "Other plumbing issue",
];

const IRRIGATION_ISSUES = [
  "Sprinkler diagnostics",
  "Zone valve or solenoid",
  "Head or rotor replacement",
  "Controller / timer",
  "Underground irrigation leak",
  "Other irrigation issue",
];

type FormState = {
  category: string;
  issue: string;
  urgency: string;
  propertyType: string;
  name: string;
  phone: string;
  zip: string;
  callback: string;
  details: string;
};

const INITIAL: FormState = {
  category: "",
  issue: "",
  urgency: "",
  propertyType: "",
  name: "",
  phone: "",
  zip: "",
  callback: "",
  details: "",
};

export function FullQuoteForm() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const issueOptions = useMemo(() => {
    if (form.category === "Plumbing") return PLUMBING_ISSUES;
    if (form.category === "Irrigation") return IRRIGATION_ISSUES;
    if (form.category === "Both") return [...PLUMBING_ISSUES, ...IRRIGATION_ISSUES];
    return [];
  }, [form.category]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!required(form.category)) nextErrors.category = "Select a service category.";
    if (!required(form.issue)) nextErrors.issue = "Select a specific issue.";
    if (!required(form.urgency)) nextErrors.urgency = "Select urgency.";
    if (!required(form.propertyType)) nextErrors.propertyType = "Select a property type.";
    if (!required(form.name)) nextErrors.name = "Enter your name.";
    if (!isValidPhone(form.phone)) nextErrors.phone = "Enter a valid 10-digit phone number.";
    if (!isValidZip(form.zip)) nextErrors.zip = "Enter a 5-digit ZIP code.";
    if (!required(form.callback)) nextErrors.callback = "Select a callback window.";
    if (!required(form.details)) nextErrors.details = "Add a few details about the job.";
    setErrors(nextErrors);
    setSubmitted(Object.keys(nextErrors).length === 0);
  }

  if (submitted) {
    return (
      <FormConfirmation title="Your demonstration estimate summary">
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          {[
            ["Service category", form.category],
            ["Specific issue", form.issue],
            ["Urgency", form.urgency],
            ["Property type", form.propertyType],
            ["Name", form.name],
            ["Phone", form.phone],
            ["ZIP code", form.zip],
            ["Preferred callback", form.callback],
            ["Details", form.details],
          ].map(([label, value]) => (
            <div key={label} className={label === "Details" ? "sm:col-span-2" : ""}>
              <dt className="font-semibold text-navy">{label}</dt>
              <dd className="mt-0.5 text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      </FormConfirmation>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-1 text-sm font-semibold text-navy">
          Service Category
          <select
            className="tap-target rounded-xl border border-navy/15 bg-white px-3 py-2.5 font-normal"
            value={form.category}
            onChange={(event) => {
              update("category", event.target.value);
              update("issue", "");
            }}
          >
            <option value="">Select one</option>
            <option value="Plumbing">Plumbing</option>
            <option value="Irrigation">Irrigation</option>
            <option value="Both">Both</option>
          </select>
          {errors.category ? <span className="font-normal text-cta">{errors.category}</span> : null}
        </label>

        <label className="grid gap-1 text-sm font-semibold text-navy">
          Specific Issue
          <select
            className="tap-target rounded-xl border border-navy/15 bg-white px-3 py-2.5 font-normal"
            value={form.issue}
            onChange={(event) => update("issue", event.target.value)}
            disabled={!form.category}
          >
            <option value="">{form.category ? "Select one" : "Choose a category first"}</option>
            {issueOptions.map((issue) => (
              <option key={issue} value={issue}>
                {issue}
              </option>
            ))}
          </select>
          {errors.issue ? <span className="font-normal text-cta">{errors.issue}</span> : null}
        </label>

        <label className="grid gap-1 text-sm font-semibold text-navy">
          Urgency
          <select
            className="tap-target rounded-xl border border-navy/15 bg-white px-3 py-2.5 font-normal"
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
          Property Type
          <select
            className="tap-target rounded-xl border border-navy/15 bg-white px-3 py-2.5 font-normal"
            value={form.propertyType}
            onChange={(event) => update("propertyType", event.target.value)}
          >
            <option value="">Select one</option>
            <option value="Single-family home">Single-family home</option>
            <option value="Townhome or condo">Townhome or condo</option>
            <option value="Small commercial">Small commercial</option>
            <option value="Other">Other</option>
          </select>
          {errors.propertyType ? <span className="font-normal text-cta">{errors.propertyType}</span> : null}
        </label>

        <label className="grid gap-1 text-sm font-semibold text-navy">
          Name
          <input
            className="tap-target rounded-xl border border-navy/15 px-3 py-2.5 font-normal"
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
            autoComplete="name"
          />
          {errors.name ? <span className="font-normal text-cta">{errors.name}</span> : null}
        </label>

        <label className="grid gap-1 text-sm font-semibold text-navy">
          Phone
          <input
            className="tap-target rounded-xl border border-navy/15 px-3 py-2.5 font-normal"
            value={form.phone}
            onChange={(event) => update("phone", event.target.value)}
            autoComplete="tel"
            inputMode="tel"
          />
          {errors.phone ? <span className="font-normal text-cta">{errors.phone}</span> : null}
        </label>

        <label className="grid gap-1 text-sm font-semibold text-navy">
          ZIP Code
          <input
            className="tap-target rounded-xl border border-navy/15 px-3 py-2.5 font-normal"
            value={form.zip}
            onChange={(event) => update("zip", event.target.value)}
            inputMode="numeric"
            autoComplete="postal-code"
          />
          {errors.zip ? <span className="font-normal text-cta">{errors.zip}</span> : null}
        </label>

        <label className="grid gap-1 text-sm font-semibold text-navy">
          Preferred Callback Window
          <select
            className="tap-target rounded-xl border border-navy/15 bg-white px-3 py-2.5 font-normal"
            value={form.callback}
            onChange={(event) => update("callback", event.target.value)}
          >
            <option value="">Select one</option>
            <option value="Morning">Morning</option>
            <option value="Afternoon">Afternoon</option>
            <option value="Evening">Evening</option>
            <option value="Anytime">Anytime</option>
          </select>
          {errors.callback ? <span className="font-normal text-cta">{errors.callback}</span> : null}
        </label>
      </div>

      <label className="grid gap-1 text-sm font-semibold text-navy">
        Details
        <textarea
          className="min-h-32 rounded-xl border border-navy/15 px-3 py-2.5 font-normal"
          value={form.details}
          onChange={(event) => update("details", event.target.value)}
        />
        {errors.details ? <span className="font-normal text-cta">{errors.details}</span> : null}
      </label>

      <button
        type="submit"
        className="tap-target rounded-xl bg-cta px-5 py-3 font-bold text-white hover:bg-cta-hover"
      >
        Review Estimate Request
      </button>
    </form>
  );
}
