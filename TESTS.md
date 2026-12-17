# Automated tests

Run `npm test` with Node 22 or later.

- `test/cost.test.mjs`: standard monthly/yearly estimates; cache-only calculation; full model switch; partial routing; combined cache and routing without double counting; zero baseline; invalid token counts; invalid fractions and unknown models; missing cache rate; CLI success and failure.
- `test/intake.test.mjs`: valid inferred fields; invalid fraction; unknown model; no API call without budget reservation; invalid JSON fallback.

15 test cases are present. CI is configured to run them, but the latest result must be verified separately. Syntax checks are not full lint or static type checking. Database, email and deployed browser integration tests are still missing.
