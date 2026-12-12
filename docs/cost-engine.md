# Manual cost estimator (Day 2)
Requires Node.js 22 or newer. No paid APIs, credentials, or dependencies are needed.

```sh
npm test
npm run estimate -- --models
npm run estimate -- mistral-large-4-0 10000000 2000000 0.4 mistral-small-2603 0.4
```

The example estimates $11.20/month without optimization and $6.288/month if 40% is routed to Small 4 and 40% of the remaining Large 4 input tokens are billed at the cached-read rate. Annual estimates are 12× monthly at unchanged usage. The CLI rounds only for display.

The baseline assumes all traffic uses the primary model at standard rates. The scenario assumes equivalent average input and output workloads across the routed fraction. Cache-read input prices apply only to the primary bucket and never to output. Cache creation fees, taxes, context-tier changes, batch rates, and external overheads are not modeled. The quote does not guarantee a real cache hit rate or that a cheaper model is suitable for the workload.

The initial catalog covers seven models across two providers. Rates were checked on 2026-12-12 against [OpenAI](https://developers.openai.com/api/docs/pricing) and [Mistral](https://docs.mistral.ai/inference/pricing). They can change. Full catalog, batch rates, web UI, provider integrations, storage, email, deployment, and customer interviews are not complete.

AI assistance disclosure: ChatGPT drafted and tested this increment. No candidate work hours or customer findings are inferred.
