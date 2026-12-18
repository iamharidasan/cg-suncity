import assert from "node:assert/strict";
import test from "node:test";
import { validateEnquiry } from "../app/enquiry.ts";
import { leadAccepted, leadPayload, salesforceConfig } from "../app/api/enquire/salesforce.ts";

const input = { name: "Sample User", phone: "98765 43210", consent: true };
const config = { project: "Test Project", campaign: "Test Campaign" };

test("pricing leads use fixed sources and only the approved tracking fields", () => {
  const enquiry = validateEnquiry({
    ...input, email: "sample@example.org", source: "popup", interest: "pricing", apartment: "3 BHK",
    tracking: {
      utm_campaign: "Summer", utm_medium: "cpc", utm_source: "search", utm_content: "a",
      utm_term: "apartment", gclid: "abc+123", LeadSource: "override", Campaign__c: "override",
    },
  });
  assert.deepEqual(JSON.parse(JSON.stringify(leadPayload(enquiry, config))), {
    FirstName: "Sample", LastName: "User", MobilePhone: "+919876543210", Email: "sample@example.org",
    Project_Interested__c: "Test Project", Campaign__c: "Test Campaign", UnitType: "Residential",
    LeadSource: "Domestic-Digital", Secondary_Source__c: "Aggregators", Tertiary_Source__c: "Chennai Properties",
    Message_website__c: "pricing enquiry (popup)", Preferred_Apartment_Type__c: "3BHK",
    utm_campaign__c: "Summer", utm_medium__c: "cpc", utm_source__c: "search",
    utm_content__c: "a", utm_term__c: "apartment", GCLID__c: "abc+123",
  });
});

test("country codes survive client and server validation", () => {
  for (const phone of ["09876543210", "919876543210", "+91 98765 43210", "00919876543210"]) {
    const enquiry = validateEnquiry(validateEnquiry({ ...input, phone }));
    assert.equal(enquiry.phone, "+919876543210");
  }
  const enquiry = validateEnquiry(validateEnquiry({
    ...input, name: "Sample", phone: "+65 8123 4567", interest: "brochure", apartment: "4BHK",
  }));
  const lead = leadPayload(enquiry, { project: "Test Project" });
  assert.equal(lead.LeadSource, "NRI-Digital");
  assert.equal(lead.MobilePhone, "+6581234567");
  assert.equal(lead.LastName, "Sample");
  assert.equal(lead.FirstName, undefined);
  assert.equal(lead.Campaign__c, undefined);
  assert.equal(lead.Preferred_Apartment_Type__c, undefined);
  assert.equal(lead.utm_campaign__c, undefined);
});

test("national numbers use the selected country and keep one calling code in Salesforce", () => {
  for (const [country, phone, expected] of [
    ["IN", "98765 43210", "+919876543210"],
    ["AE", "050 123 4567", "+971501234567"],
    ["GB", "020 7946 0018", "+442079460018"],
    ["SG", "8123 4567", "+6581234567"],
    ["US", "202 555 0123", "+12025550123"],
    ["GB", "+44 20 7946 0018", "+442079460018"],
    ["IN", "0065 8123 4567", "+6581234567"],
  ]) {
    const client = validateEnquiry({ ...input, country, phone });
    const lead = leadPayload(validateEnquiry(client), config);
    assert.equal(lead.MobilePhone, expected);
    assert.equal(lead.LeadSource, expected.startsWith("+91") ? "Domestic-Digital" : "NRI-Digital");
  }
  assert.equal(validateEnquiry({ ...input, country: "XX" }), null);
  assert.equal(validateEnquiry({ ...input, country: "IN", phone: "987654321" }), null);
  assert.equal(validateEnquiry({ ...input, country: "SG", phone: "123" }), null);
});

test("invalid enquiries are rejected before CRM delivery", () => {
  for (const invalid of [{ consent: false }, { phone: "123" }, { name: " " }, { email: "invalid" }]) {
    assert.equal(validateEnquiry({ ...input, ...invalid }), null);
  }
});

test("configuration requires a project and a single key on the server URL", () => {
  process.env.CRM_PROJECT_ID = "Test Project";
  const url = "https://example.org/LeadGen";
  for (const endpoint of ["", "bad", url, url + "?APIKey=", url + "?APIKey=a&APIKey=b"]) {
    process.env.CRM_ENDPOINT = endpoint;
    assert.equal(salesforceConfig(), null);
  }
  process.env.CRM_ENDPOINT = url + "?APIKey=mock%2Bvalue";
  assert.equal(salesforceConfig().endpoint.href, process.env.CRM_ENDPOINT);
  process.env.CRM_PROJECT_ID = " ";
  assert.equal(salesforceConfig(), null);
});

test("delivery distinguishes Apex rejection from success even on HTTP 200", async () => {
  for (const response of [
    Response.json({ success: false }), Response.json({ status: "Failed" }),
    Response.json([{ errorCode: "INVALID_FIELD" }]), Response.json({ success: true }, { status: 403 }),
    new Response("<html>Sign in</html>"), Response.json({}),
  ]) {
    assert.equal(await leadAccepted(response), false);
  }
  for (const response of [
    Response.json({ success: true }), Response.json({ LeadId: "test" }), new Response("Success"),
    new Response(null, { status: 204 }),
  ]) {
    assert.equal(await leadAccepted(response), true);
  }
});
