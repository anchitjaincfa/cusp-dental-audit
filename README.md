# Cusp

Cusp is a privacy-safe product prototype for a software-cost audit built for solo dental practices.

The public demo turns seeded, fictional subscription data into a one-page savings report. It demonstrates the proposed workflow and recommendation logic without collecting, uploading, transmitting, or storing visitor data.

## Included

- Responsive landing page and guided simulated audit
- Fictional subscriptions and vendors
- Deterministic integer-cent savings calculations
- Review-only policy for operationally critical systems
- Evidence, confidence, effort, and verification questions
- Print-friendly report

## Deliberately excluded

There are no accounts, file inputs, free-text fields, API routes, databases, storage services, cookies, browser persistence, analytics, session replay, model calls, or real vendor/compliance assertions. Refreshing restores the seed scenario.

## Commands

```bash
npm install
npm run dev
npm run typecheck
npm test
npm run build
```

See [Product](docs/PRODUCT.md), [Architecture](docs/ARCHITECTURE.md), and [Threat model](docs/THREAT-MODEL.md).

Cusp is a simulated product prototype, not legal, security, financial, procurement, clinical, or HIPAA-compliance advice.