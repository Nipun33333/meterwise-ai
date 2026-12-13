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
