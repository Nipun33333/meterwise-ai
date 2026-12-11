# MeterWise AI — proposed architecture

Status: initial design, not yet implemented.

```mermaid
flowchart TD
 A[React workload form] --> B[Deterministic cost engine]
 A --> C[Server intake endpoint]
 C --> D[Gemini structured output]
 D --> E[Schema validation]
 E --> A
 B --> F[Report]
 F --> G[Server report storage]
 G --> H[Public report URL]
 G --> I[Transactional email]
```

Next.js and TypeScript are proposed for shared types, server routes and dynamic report metadata. Supabase is proposed for persistent reports and atomic rate limits. Keep secrets server-side. Intake failures return users to manual entry. A daily budget reservation must precede each AI request. At 10,000 reports/day, use indexed report IDs, cached pricing versions and queued email delivery.

Pricing and task-specific quality tiers must be verified before recommendations ship. Apply model changes before caching and batch discounts; routing is an alternative allocation, not an additional discount on the same requests.
