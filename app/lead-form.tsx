"use client";

import { useId, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { getCountryCallingCode, type CountryCode } from "libphonenumber-js/min";
import { consentLabel, parseMobile, trackingKeys, validateEnquiry, type Interest } from "./enquiry";

export type CountryOption = { code: CountryCode; name: string };

type LeadFormProps = { countries: CountryOption[]; popup?: boolean; interest?: Interest; apartment?: string };

export function LeadForm({ countries, popup = false, interest = "general", apartment }: LeadFormProps) {
  const id = useId();
  const router = useRouter();
  const [country, setCountry] = useState<CountryCode>("IN");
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
      country,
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
        <div className="phone-field flex items-stretch">
          <label className="dial-code relative flex shrink-0 items-center">
            <span aria-hidden="true" className="flex items-center gap-2">
              <span className="text-xs font-semibold tracking-wider text-brass-soft">{country}</span>
              +{getCountryCallingCode(country)}
              <svg width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="m1 1 5 5 5-5" />
              </svg>
            </span>
            <select aria-label="Country calling code" name="country" value={country}
              onChange={(event) => setCountry(event.target.value as CountryCode)}
              className="absolute inset-0 size-full cursor-pointer opacity-0">
              {countries.map(({ code, name }) => (
                <option key={code} value={code}>{name} (+{getCountryCallingCode(code)})</option>
              ))}
            </select>
          </label>
          <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel-national" inputMode="tel"
            placeholder="Mobile number" maxLength={25} required
            onBlur={({ currentTarget }) => {
              if (!/^\s*(?:\+|00)/.test(currentTarget.value)) return;
              const phone = parseMobile(currentTarget.value, country);
              if (phone?.country) {
                setCountry(phone.country);
                currentTarget.value = phone.nationalNumber;
              }
            }} />
        </div>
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
