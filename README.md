# MeterWise AI

An experimental LLM cost calculator for engineers reviewing API spending. The current implementation is a Node CLI and separate AI intake and storage modules, not a complete deployed web application.

## Quick start

Requires Node 22 or newer. Run `npm test`, `npm run estimate -- --models`, or `npm run estimate -- mistral-large-4-0 10000000 2000000 .4 mistral-small-2603 .4`.

## Decisions

1. Deterministic arithmetic instead of LLM-generated prices for reproducibility.
2. Explicit routing fractions rather than unsupported quality guarantees.
3. Reject missing cache rates rather than treating them as free.
4. Fail closed when an AI budget reservation is unavailable.
5. Separate public report storage from private lead data in the proposed backend.

## Submission status

No verified live URL, screenshots or demo video. Catalog covers only two providers. Web UI, endpoint integration, verified pricing and task tiers, real interviews and remaining documentation are incomplete. Do not represent this prototype as a finished MVP.

AI assistance was used for implementation and documentation; candidate hours and personal reflections are not inferred.
