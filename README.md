# Casagrand Suncity Phase 3 landing page

A Next.js App Router and Tailwind CSS implementation of the Suncity landing page.

## Run locally

Requires Node.js 20.9 or later.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000/`. Run `npm run build` and then `npm start` for a production build.

## Enquiry forms

The embedded form and the general, brochure and pricing popups submit to `POST /api/enquire`. The server sends one JSON POST to Salesforce LeadGen. Copy `.env.example` to `.env.local` and set the same variables on the deployment server. Restart the server after changes. Keep the full URL private and never use a `NEXT_PUBLIC_` prefix.

| Variable | Value |
| --- | --- |
| `CRM_ENDPOINT` | Required full HTTPS LeadGen URL including exactly one `?APIKey=...` with the confirmed, URL-encoded key. |
| `CRM_PROJECT_ID` | Required exact value Salesforce expects for `Project_Interested__c` for Casagrand Suncity Phase 3. |
| `CRM_CAMPAIGN_ID` | Optional Salesforce `Campaign__c` ID. Independent of the URL's `utm_campaign`. |
| `CRM_COMPANY` | Optional `Company` value if required by the CRM. |

### Lead mapping

- Both forms default to India (`+91`). Select a country and enter a national number, or paste an international number starting with `+` or `00`. The server validates the normalized number before sending it to Salesforce. Indian numbers use `Domestic-Digital` and other country codes use `NRI-Digital`. The secondary and tertiary sources are always `Aggregators` and `Chennai Properties`.
- The final word of the name becomes `LastName`, with preceding words in `FirstName`. Email is optional. Consent is required before forwarding.
- `UnitType` is `Residential`. Pricing requests include the selected `2BHK`, `3BHK` or `4BHK`. The form location and enquiry type go into `Message_website__c`. The forms do not collect a budget or locality, so these fields are omitted.
- The page query parameters `utm_campaign`, `utm_content`, `utm_medium`, `utm_source`, `utm_term` and `gclid` populate the matching Salesforce fields when present. Other query parameters cannot override CRM routing.

Invalid submissions return 400 and missing or malformed configuration returns 503. The route returns 502 on timeout, HTTP failure or CRM rejection. Successful submissions open `/thank-you`. Before launch, check one approved staging submission in Salesforce and verify the project, sources and the actual LeadGen response format.

Run `node --test tests/salesforce.test.mjs` with Node 22.18+ or Node 24 for the offline CRM tests. No credentials are required.

The images, brand fonts, logos and walkthrough film used by this implementation are served locally from `public/media`. The source for those assets is the reference website.
