# Product specification

## Outcome

Within a few minutes, a solo dentist or office manager can understand a fictional software portfolio and see a prioritized, one-page savings plan.

## Demo flow

1. Read the product promise and privacy boundary.
2. Select a fictional practice profile.
3. Load fictional invoice summaries (there is no uploader).
4. Review subscriptions using only bounded numeric and preset controls.
5. Watch a clearly labeled simulated analysis.
6. Inspect Do now, Review, and Keep recommendations.
7. Print a report that repeats its fictional-data notice and disclaimer.

## Invariants

- Every entity and amount is fictional.
- No user-controlled content leaves memory.
- No free text, file input, API, storage, persistence, analytics, or live AI.
- Money is integer cents.
- Exactly one savings-counting action may apply to a subscription.
- Totals reconcile to displayed line items and include stated replacement/exit costs.
- Practice management, imaging, prescribing, backup, security, payments, and anything represented as touching PHI are review-only with zero counted savings.
- The UI says simulated wherever extraction or analysis is represented.
- No vendor is called HIPAA compliant.

## Recommendation fields

Each finding shows action, affected fictional tools, counted monthly savings, confidence, effort, operational risk, reason, assumptions, evidence date, and verification questions.

## Acceptance

Responsive and keyboard usable; reduced-motion safe; no clipped print warnings; deterministic outputs; no secret or data collection path; production build, type checks, tests, and policy checks pass.

## Future boundary

Real invoice ingestion is a separate product phase. It remains absent until tenant authorization, private storage, BAAs and subprocessors, retention/deletion, incident response, prompt-injection controls, and a formal security review are approved.