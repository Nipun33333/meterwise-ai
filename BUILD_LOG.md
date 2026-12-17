# Build log

## Day 1 — 2026-12-11
**Hours worked:** Not yet recorded by candidate.
**Shipped today:** AI-assisted initial architecture and repository setup.
**Learned:** Cost levers must not double-count; intake and calculations should be separate.
**Stuck on:** Implementation, provider pricing verification, backend credentials and real customer interviews remain pending.
**Tomorrow:** Implement and test the deterministic cost engine.

## Day 2 — 2026-12-12
**Candidate hours:** Not reported; no estimate recorded.
**Shipped:** AI-assisted deterministic cost engine, seven sourced Standard-tier models across OpenAI and Mistral, and a runnable Node CLI. It estimates monthly/yearly costs with eligible cached reads or explicitly weighted alternative-model routing.
**Verification:** Ten locally executed tests passed, including CLI output and invalid inputs. No live API requests or paid credits were used.
**Learned:** Apply cache only to input kept on the primary model. The combined fixture estimates $6.288/month vs. an $11.20 baseline; individual savings cannot simply be added.
**Still pending:** Full provider catalog, batch rates, web UI, AI workload intake, report storage and sharing, deployment, and real customer interviews.
**Next:** Extend verified rates and connect a manual dashboard to the existing engine.

## Day 3 — 2026-12-13
**Hours worked:** Candidate hours not reported.
**Shipped today:** AI-assisted Gemini server adapter, structured schema, inference markers, manual fallback, prompt documentation and five intake test cases.
**Learned:** Unknown models must be rejected rather than silently substituted; budget reservation must fail closed before an API call.
**Stuck on:** Durable budget reservation, Gemini credentials/model selection, full pricing catalog and web UI. New tests not yet executed; no live API call verified.
**Tomorrow:** Integrate durable budget limits, report storage and web interface.

## Day 4 — 2026-12-14
**Hours worked:** Candidate hours not reported.
**Shipped today:** AI-assisted Supabase migration for reports, leads and atomic usage counters; server-only REST storage adapter and per-IP intake reservation with a global daily budget ceiling.
**Learned:** Atomic database reservations prevent concurrent requests from exceeding a configured budget; the reservation amount must conservatively cover the selected model's maximum billable usage.
**Stuck on:** Migration not applied; credentials, trusted IP extraction, verified worst-case request cost, report sanitization, endpoint wiring, email, OG previews and live deployment remain pending. New code not executed or integration-tested.
**Tomorrow:** Wire and test endpoints, finish pricing and UI, configure deployment and CI.

## Day 5 — 2026-12-15
**Hours worked:** Not reported.
**Shipped today:** No new commit verified for this date in the available run record.
**Learned:** Repository inspection alone does not establish test or deployment readiness.
**Stuck on:** CI, UI and deployment verification.
**Tomorrow:** Continue implementation and documentation.

## Day 6 — 2026-12-16
**Hours worked:** Candidate hours not reported.
**Shipped today:** AI-assisted landing copy, metrics plan and explicitly incomplete customer interview worksheet.
**Learned:** Separate hypothetical funnel thresholds and mocked social proof from measured outcomes.
**Stuck on:** Real interviews, remaining deliverables, UI, CI, provider coverage and live deployment; no tests executed in this run.
**Tomorrow:** Verify submission readiness and report missing requirements without fabricating evidence.

## Deadline review — 2026-12-17
**Hours worked:** Candidate hours not reported.
**Shipped today:** AI-assisted GitHub Actions workflow, test inventory and honest prototype README.
**Learned:** Existing 15 test cases and two-provider catalog are not proof of a complete MVP; syntax checking is not type checking.
**Stuck on:** Live deployment, full provider coverage, UI, endpoint wiring, remaining documentation and three real customer interviews. No verified deployment or green CI result at time of writing.
**Tomorrow:** Outside assignment window; continue as portfolio work if desired.
