# Architecture

## Current runtime

```text
fictional seed data -> pure deterministic rules -> React view model -> browser UI/print
```

The Next.js App Router application is static-capable and deployed on Vercel. Interactive state is ephemeral React state only.

## Excluded services

No API routes, server actions accepting data, authentication, database, object storage, file parser, OCR, AI SDK, analytics, telemetry, cookies, localStorage, sessionStorage, IndexedDB, or free-text controls.

## Domain rules

Amounts are non-negative integer cents. Billing normalization has an explicit rounding policy. One counted action per subscription prevents double counting. Report totals are sums of counted line items. Critical or simulated-PHI categories are always review-only and contribute zero counted savings.

Presentation components render policy output; they do not recalculate or override it.

## Verification

CI runs type checking, unit tests, a production build, dependency review, and secret scanning. Tests cover integer invariants, cadence conversion, double-count prevention, critical-category policy, total reconciliation, and required simulated/disclaimer labels.

## Future architecture

A real product would be a separate trust boundary with tenant-scoped authorization and RLS, private signed storage, an isolated validation/OCR worker, strict schema extraction, a versioned evidence catalog, short raw-document retention, deletion receipts, metadata-only audit logs, and contractually appropriate providers. It requires a new threat model before implementation.