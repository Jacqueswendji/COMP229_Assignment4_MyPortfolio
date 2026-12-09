# Assignment 4 — preparation build (not submission-ready)
Use a separate repository and a new MongoDB Atlas database named PortfolioAssignment4. Do not use DentaCode or business databases. Review the public resume, photos and contact details before publishing. Use synthetic records only: registered users can read records by design.

## Local validation (PowerShell, from MyPortfolio)
1. `npm ci` then `npm ci --prefix client` (Node 22.16 or newer compatible version).
2. `node --test tests/unit.test.js` — capture actual terminal results.
3. Start local MongoDB, then `node --test tests/api.test.js` (creates and drops a uniquely named local test database).
4. `npm run build`.
5. Set local environment variables in PowerShell (do not share credentials): `$env:JWT_SECRET = [guid]::NewGuid().ToString('N') + [guid]::NewGuid().ToString('N')`; `$env:ADMIN_PASSWORD = Read-Host 'Choose a unique local demo administrator password (12+ characters)'`; then `npm start`. Do not screenshot secrets. The server does not automatically load .env files.
6. In another terminal, `npx --yes --package cypress@15.0.0 cypress run --config-file cypress.config.cjs`. Capture result and preserve cypress/videos and cypress/screenshots. AI-assisted authored test; if instructor requires Cypress Studio recording specifically, use Studio and save its generated code too.
7. Run Lighthouse on the built app; save actual results. Image byte savings are measured but not equivalent to Lighthouse performance scores.

## Deployment
Create/use only the individual portfolio repository. Render Node web service: build `npm ci && npm ci --prefix client && npm run build`; start `npm start`; set NODE_ENV=production, MONGODB_URI (new Atlas database), JWT_SECRET and ADMIN_PASSWORD privately. Set health check `/api/health`. Enable auto-deploy on main. Confirm app, signup/signin and authorized CRUD using fake data. Capture baseline homepage. Create branch `cicd-demo`, add a new paragraph to Home.jsx, push, open PR, verify checks, merge, wait for automatic deployment, refresh and capture after screenshot. Do not add the paragraph before baseline capture.

## Submission
Provide actual deployed URL, GitHub URL and Word document with real unit, E2E, performance, deployment and before/after screenshots. Include Cypress recording and code. No final evidence has been fabricated. Existing password hashing is inherited from Assignment 3 and is not production-grade; use demo-only credentials and data.
