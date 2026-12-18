"use client";

import { useId, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { consentLabel, trackingKeys, validateEnquiry, type Interest } from "./enquiry";

type LeadFormProps = { popup?: boolean; interest?: Interest; apartment?: string };

export function LeadForm({ popup = false, interest = "general", apartment }: LeadFormProps) {
  const id = useId();
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setError("");

    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const payload = validateEnquiry({
      name: form.get("name"),
      phone: form.get("phone"),
      email,
      consent: form.has("consent"),
      source: popup ? "popup" : "cinematic-landing",
      interest,
      apartment,
      tracking: Object.fromEntries(trackingKeys.map((key) => [key, params.get(key)])),
    });

    if (!payload) {
      setError("Please share your name, a valid mobile number, and accept the consent.");
      return;
    }

    setPending(true);
    try {
      const response = await fetch("/api/enquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error || "We couldn’t send your enquiry. Please try again.");
        return;
      }
      router.push("/thank-you");
    } catch {
      setError("We couldn’t send your enquiry. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} className={`lead-form${popup ? " lead-form-popup" : ""}`} noValidate>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="lead-fields grid">
        <label className="sr-only" htmlFor={`${id}-name`}>Full Name</label>
        <input id={`${id}-name`} name="name" type="text" autoComplete="name" placeholder="Name" maxLength={120} required />
        <label className="sr-only" htmlFor={`${id}-phone`}>Phone</label>
        <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="Mobile (+code for NRI)" maxLength={25} required />
        <label className="sr-only" htmlFor={`${id}-email`}>Email</label>
        <input id={`${id}-email`} name="email" type="email" autoComplete="email" placeholder="Email Id" maxLength={254} />
      </div>
      <label className="lead-consent flex cursor-pointer items-start">
        <input name="consent" type="checkbox" required />
        <span>{consentLabel}</span>
      </label>
      <button type="submit" className="button form-submit" disabled={pending}>
        {pending ? "Submitting…" : "Submit  →"}
      </button>
    </form>
  );
}
