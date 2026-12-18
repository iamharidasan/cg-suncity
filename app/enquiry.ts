import { isSupportedCountry, parsePhoneNumberFromString } from "libphonenumber-js/min";

export const enquiryError =
  "Please share your name, a valid mobile number, and accept the consent.";

export const trackingKeys = ["utm_campaign", "utm_content", "utm_medium", "utm_source", "utm_term", "gclid"] as const;

type EnquiryInput = {
  name?: unknown;
  phone?: unknown;
  country?: unknown;
  email?: unknown;
  consent?: unknown;
  source?: unknown;
  interest?: unknown;
  apartment?: unknown;
  tracking?: unknown;
};

export type Interest = "general" | "brochure" | "pricing";
export const consentLabel =
  "I agree and authorize team to contact me. This will override the registry with DNC / NDNC";

export function parseMobile(value: unknown, country: unknown = "IN") {
  if (typeof value !== "string" || typeof country !== "string" || !isSupportedCountry(country)) return null;
  const number = value.replace(/[\s().-]/g, "").replace(/^00/, "+");
  if (!/^\+?\d{1,17}$/.test(number)) return null;
  const phone = parsePhoneNumberFromString(number, country);
  if (!phone?.isPossible() || phone.number.length > 16) return null;
  if (phone.countryCallingCode === "91" && !/^[1-9]\d{9}$/.test(phone.nationalNumber)) return null;
  return phone;
}

export function validateEnquiry(input: unknown) {
  if (!input || typeof input !== "object") return null;

  const { name, phone, country, email, consent, source, interest, apartment, tracking } = input as EnquiryInput;
  const fullName = typeof name === "string" ? name.trim() : "";
  const mobile = parseMobile(phone, country);
  const emailAddress = typeof email === "string" ? email.trim() : "";

  if (
    !fullName || fullName.length > 120 || !mobile ||
    consent !== true ||
    (emailAddress && (emailAddress.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress)))
  ) {
    return null;
  }

  const attribution: Partial<Record<(typeof trackingKeys)[number], string>> = {};
  if (tracking && typeof tracking === "object") {
    for (const key of trackingKeys) {
      const value = (tracking as Record<string, unknown>)[key];
      if (typeof value === "string" && value.trim()) attribution[key] = value.trim().slice(0, 255);
    }
  }

  return {
    name: fullName,
    phone: mobile.number,
    email: emailAddress,
    consent: true,
    source: source === "popup" ? "popup" : "cinematic-landing",
    interest: interest === "brochure" || interest === "pricing" ? interest : "general",
    apartment: interest === "pricing" && typeof apartment === "string" && /^[234] ?BHK$/.test(apartment)
      ? apartment.replace(" ", "") : undefined,
    tracking: attribution,
  };
}
