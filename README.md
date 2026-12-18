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

The embedded form and enquiry dialog submit through `POST /api/enquire`. Copy `.env.example` to `.env.local` for local setup and set both server-side variables in each staging or production environment:

- `CRM_ENDPOINT`: the approved CRM intake URL for that environment.
- `CRM_PROJECT_ID`: the exact Suncity Phase 3 identifier or project key accepted by that CRM. It is sent in the existing `project` field.

If either setting is missing or blank, the route returns `503` and the form shows an error instead of confirming delivery. The endpoint receives a JSON POST with name, phone, email, consent, source, interest, project and timestamp. A CRM `2xx` response opens the confirmation page; before launch, confirm that a marked staging enquiry is actually visible under the correct project in the destination CRM.

The brochure button opens the same enquiry dialog, with the brochure interest recorded for the configured CRM.

The images, brand fonts, logos and walkthrough film used by this implementation are served locally from `public/media`. The source for those assets is the reference website.
