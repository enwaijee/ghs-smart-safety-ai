# GHS SMART SAFETY AI

A bilingual, installable web-app starter for chemical-safety information workflows. It runs without a build step and keeps its small working dataset in the browser.

## Run locally

Service workers and PWA installation require `localhost` or HTTPS. From this directory run:

```sh
python3 -m http.server 4173
```

Open <http://localhost:4173>. No package installation or API key is required for the local reference interface.

## Implemented in the current build

- Bilingual Arabic / English rendering with RTL and LTR switching.
- Responsive industrial interface plus light and dark themes.
- Top-bar online/offline status, manual encrypted-sync control and PWA install control.
- Browser-native encrypted vault using AES-256-GCM and PBKDF2-SHA-256, with a 310,000-iteration derivation. The passphrase is never stored.
- Local data for chemical entries, SDS metadata, risk actions and report snapshots is held in an encrypted vault instead of plain local records.
- Manual sync sends only the encrypted envelope to an explicitly configured same-origin HTTPS endpoint. There is no default cloud endpoint or API key.
- Strict file checks: maximum 15 MB, PNG/JPEG/WEBP signature validation for images and `%PDF-` signature validation for PDF files.
- Fixed application/report attribution footer containing both team emails and the SDS disclaimer.

## What works in this version

- Arabic RTL / English LTR interface and responsive navigation.
- Offline app shell via a service worker; AES-GCM encrypted browser vault for user-entered chemical names, SDS filenames, risk actions and report snapshots.
- Local image preview and camera-file selection. Images are not uploaded.
- A searchable starter chemical identifier index with PubChem identity links, explicitly marked as demonstration data without hazard classifications.
- A GHS nine-item reference index. Official pictogram artwork is deliberately not simulated; use the supplier label and SDS.
- Compatibility check that explicitly returns “unavailable” in the absence of verified SDS data.
- A user-input 5×5 likelihood/severity indicator, local action list, CSV export and print-to-PDF.
- Local SDS filename indexing (metadata only).

## Not connected / not safety-validated

This starter does **not** perform image recognition, OCR, chemical identity confirmation, SDS PDF parsing, hazard classification or compatibility determination. Uploading an SDS adds only its filename and size to the encrypted local vault; the PDF content is neither parsed nor persisted. Risk scores are arithmetic indicators based only on user-entered values and are not an approved risk assessment.

Do not use the demonstration index as operational safety guidance. Product identity, concentration, GHS classification, first aid, PPE, storage, compatibility and emergency response must be verified against the current supplier SDS and reviewed by a qualified safety professional. The app does not provide medical advice.

## Deployment and integrations

Serve this directory over HTTPS. Before production use, add a secured backend, authentication and authorization, audit logging, durable database, protected SDS object storage, retention policy, and tested backup/restore. Do not put AI credentials in browser code. Add a server-side integration only after choosing an OCR/Vision provider, defining consent and retention rules, validating outputs against SDS sources, and displaying source/provenance and confidence. Add a trusted PDF text-extraction pipeline and test multilingual, scanned and malformed SDS files. Compatibility must use product-specific, reviewed data; a missing or conflicting source should remain “unknown.”

PWA cache contains only the static app shell. Encrypted local records remain browser-local until a same-origin sync endpoint is configured. Clearing browser data removes them. No background sync is configured.

## Project files

- `index.html`, `styles.css`, `app.js`: user interface and local-only interactions
- `manifest.json`, `sw.js`: PWA metadata and static-shell cache
- `assets/logo.svg`: project mark created for this starter; replace with the supplied production logo asset when available
