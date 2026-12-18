import type { validateEnquiry } from "../../enquiry";

type Enquiry = NonNullable<ReturnType<typeof validateEnquiry>>;

export function salesforceConfig() {
  const endpoint = process.env.CRM_ENDPOINT?.trim();
  const project = process.env.CRM_PROJECT_ID?.trim();
  if (!endpoint || !project || !URL.canParse(endpoint)) return null;

  const url = new URL(endpoint);
  const keys = url.searchParams.getAll("APIKey");
  if (url.protocol !== "https:" || keys.length !== 1 || !keys[0].trim() || keys[0] === "REPLACE_ME") return null;

  return {
    endpoint: url,
    project,
    campaign: process.env.CRM_CAMPAIGN_ID?.trim() || undefined,
    company: process.env.CRM_COMPANY?.trim() || undefined,
  };
}

export function leadPayload(enquiry: Enquiry, config: NonNullable<ReturnType<typeof salesforceConfig>>) {
  const { name, phone, email, source, interest, apartment, tracking } = enquiry;
  const parts = name.split(/\s+/);
  const lastName = parts[parts.length - 1];
  return {
    FirstName: parts.slice(0, -1).join(" ") || undefined,
    LastName: lastName,
    Company: config.company,
    Email: email || undefined,
    MobilePhone: phone,
    Project_Interested__c: config.project,
    LeadSource: phone.startsWith("+91") ? "Domestic-Digital" : "NRI-Digital",
    Secondary_Source__c: "Aggregators",
    Tertiary_Source__c: "Chennai Properties",
    UnitType: "Residential",
    Preferred_Apartment_Type__c: apartment,
    Message_website__c: `${interest} enquiry (${source})`,
    Campaign__c: config.campaign,
    utm_campaign__c: tracking.utm_campaign,
    utm_content__c: tracking.utm_content,
    utm_medium__c: tracking.utm_medium,
    utm_source__c: tracking.utm_source,
    utm_term__c: tracking.utm_term,
    GCLID__c: tracking.gclid,
  };
}

// Apex can report a rejected lead inside an HTTP 200 response.
export async function leadAccepted(response: Response): Promise<boolean> {
  if (!response.ok || response.headers.get("content-type")?.includes("text/html")) return false;
  const text = (await response.text()).trim();
  if (!text) return true;

  let result;
  try {
    result = JSON.parse(text);
  } catch {
    return /^success\b/i.test(text);
  }
  if (typeof result === "string") return /^success\b/i.test(result);
  if (typeof result === "boolean") return result;
  if (Array.isArray(result)) result = result.length === 1 ? result[0] : null;
  if (!result || typeof result !== "object") return false;
  if (result.error || result.errorCode || result.errors?.length) return false;
  const status = String(result.status ?? result.Status ?? result.statusCode ?? "").trim();
  if (/^(?:error|fail(?:ed|ure)?|rejected|[45]\d\d)$/i.test(status)) return false;
  const success = result.success ?? result.Success ?? result.isSuccess;
  if (success !== undefined) return String(success).toLowerCase() === "true";
  return (
    /^(?:success|created|2\d\d)$/i.test(status) ||
    Boolean(result.id || result.leadId || result.LeadId) ||
    /^success\b/i.test(result.message ?? result.Message ?? "")
  );
}
