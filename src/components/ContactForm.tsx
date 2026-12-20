"use client";

import { FormEvent, useState } from "react";
import { FormConfirmation } from "@/components/FormConfirmation";
import { isValidPhone, required } from "@/lib/validation";

type FormState = {
  name: string;
  phone: string;
  service: string;
  message: string;
};

const INITIAL: FormState = {
  name: "",
  phone: "",
  service: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!required(form.name)) nextErrors.name = "Enter your name.";
    if (!isValidPhone(form.phone)) nextErrors.phone = "Enter a valid 10-digit phone number.";
    if (!required(form.service)) nextErrors.service = "Select the service needed.";
    if (!required(form.message)) nextErrors.message = "Enter a short message.";
    setErrors(nextErrors);
    setSubmitted(Object.keys(nextErrors).length === 0);
  }

  if (submitted) {
    return (
      <FormConfirmation title="Inquiry captured on this page">
        <p className="mt-3 text-sm text-ink">
          {form.name} asked about {form.service.toLowerCase()}. This summary stays in the browser
          only.
        </p>
      </FormConfirmation>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3" noValidate>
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
        Service Needed
        <select
          className="tap-target rounded-xl border border-navy/15 bg-white px-3 py-2.5 font-normal"
          value={form.service}
          onChange={(event) => update("service", event.target.value)}
        >
          <option value="">Select one</option>
          <option value="Plumbing">Plumbing</option>
          <option value="Irrigation">Irrigation</option>
          <option value="Both">Both</option>
          <option value="General question">General question</option>
        </select>
        {errors.service ? <span className="font-normal text-cta">{errors.service}</span> : null}
      </label>
      <label className="grid gap-1 text-sm font-semibold text-navy">
        Message
        <textarea
          className="min-h-28 rounded-xl border border-navy/15 px-3 py-2.5 font-normal"
          value={form.message}
          onChange={(event) => update("message", event.target.value)}
        />
        {errors.message ? <span className="font-normal text-cta">{errors.message}</span> : null}
      </label>
      <button
        type="submit"
        className="tap-target rounded-xl bg-cta px-4 py-3 font-bold text-white hover:bg-cta-hover"
      >
        Send Inquiry
      </button>
    </form>
  );
}
