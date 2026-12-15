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

The embedded form and enquiry dialog validate submissions through `POST /api/enquire`. Define `CRM_ENDPOINT` in `.env.local` to forward valid submissions to a CRM. The endpoint receives a JSON POST with the name, phone, email, consent, source, interest, project and timestamp. A successful 2xx response opens the enquiry confirmation page. Without a configured endpoint, valid forms show a demo confirmation and submissions are discarded.

The brochure button opens the same enquiry dialog, with the brochure interest recorded for the configured CRM.

The images, brand fonts, logos and walkthrough film used by this implementation are served locally from `public/media`. The source for those assets is the reference website.
