# Registration Submission Pipeline

The legacy CRM-backed submission pipeline has been retired. The Join page and its existing form, validation, and success/error states remain unchanged.

## Current behavior

- The frontend submits to the complete endpoint URL configured via `VITE_API_URL` when present.
- If no endpoint is configured, the form SHALL display an unavailable message without transmitting applicant data or reporting a successful submission.
- Registration APIs will be implemented separately in the `sports-engine` backend. This repository contains no serverless registration API.
- No legacy CRM authentication, duplicate search, record creation, or email workflow remains in the runtime.

## Replacement backend contract

The replacement endpoint must accept the registration fields submitted by the existing Join page, validate data on the server, securely persist applications, and respond with a non-2xx status and JSON `error` on failure. A successful response must only be returned after the application is accepted. The existing frontend optionally displays a registration ID from the response property `registrationId`. The replacement should provide duplicate detection and notifications where required.

See the archived submission-pipeline change for historical context only.
