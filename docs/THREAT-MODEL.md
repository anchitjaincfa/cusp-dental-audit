# Threat model

## Scope

The public Cusp demo cannot receive invoices, patient data, practice data, credentials, or free-form content. Data minimization is the primary control.

## Assets

Source and deployment integrity, deterministic calculation accuracy, safety labels, account control, and visitor trust.

## Main threats and controls

- Accidental sensitive-data collection: no file, paste, camera, free-text, submission, persistence, analytics, or API path.
- Misleading compliance claims: fictional vendors, explicit simulated labels, no certification language, repeated disclaimer.
- Unsafe advice: critical categories are enforced as review-only in the domain layer; no automatic cancel/purchase action.
- Calculation errors: integer cents, pure rules, one counted action per subscription, bounded savings, reconciliation tests.
- Supply chain: minimal dependencies, lockfile, dependency review, secret scanning, CI build.
- XSS/tracking: no external/user HTML, React escaping, restrictive headers, no analytics or storage.
- Deployment takeover: private repository, least privilege, reviewed changes, Vercel logs and rollback.

## Release invariants

The build has no visitor file/free-text path, API/storage/analytics/model SDK, real vendor data, floating-point currency source of truth, counted savings for critical systems, or missing fictional/advice disclaimer.

Adding uploads, authentication, persistence, AI, analytics, or a database materially changes this threat model and requires an independent review.