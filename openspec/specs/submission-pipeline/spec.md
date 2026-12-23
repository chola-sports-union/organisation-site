# Registration Submission Pipeline

The legacy CRM-backed submission pipeline has been retired. The Join page and its existing form, validation, and success/error states remain unchanged.

## Current behavior

- The frontend submits to the complete endpoint URL configured via `VITE_API_URL`, or defaults to `/api/v1/registrations`.
- Until a replacement registration backend is connected, the local endpoint SHALL return HTTP 503 with a JSON error for POST requests. It SHALL NOT persist applicant data, log request bodies, or report a successful submission.
- Non-POST requests SHALL receive HTTP 405 with an Allow: POST header.
- No legacy CRM authentication, duplicate search, record creation, or email workflow remains in the runtime.

## Replacement backend contract

The replacement endpoint must accept the registration fields submitted by the existing Join page, validate data on the server, securely persist applications, and respond with a non-2xx status and JSON `error` on failure. A successful response must only be returned after the application is accepted. The existing frontend optionally displays the registration ID from the legacy response property `crmRecordId`; preserve that response property for compatibility or update the client in a separate change. The replacement should provide duplicate detection and notifications where required.

See the archived submission-pipeline change for historical context only.
