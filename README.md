# TechPay Shop India QA automation

This package follows the `TechPay_India_QA_2026` framework from the
14 December 2026 project discussion. It uses the live India storefront and
the GitHub QA baseline at `16fd78fc86b94902071e215008de1d7be8c8608c`.

## Setup and execution

Use Node.js 22 or newer. Install Chromium once, then run any suite or the
entire project.

```powershell
npm ci
npx playwright install chromium
npm run check
npm test
npm run test:smoke -- --headed
npm run test:voice
npm run test:accessibility
npm run report
```

`TECHPAY_BASE_URL` selects an origin hosting the India app under `/in/`.
`PLAYWRIGHT_CHROMIUM_EXECUTABLE` selects an installed Chromium binary.
`PLAYWRIGHT_PROXY_SERVER` is optional for managed networks. The config reads
environment variables from the shell. The example file contains no credentials.
`npm run audit:dom` captures structural DOM attributes and a rendered ARIA
snapshot in a fresh guest browser session under `artifacts/dom/`.

## Framework

| Directory | Purpose |
|---|---|
| `config/` | Environment settings, confirmed locator contracts, and preserved 63-scenario plan |
| `pages/` | Case-sensitive Page Objects for the catalog, filters, product, guest cart, sign-in, checkout gate and AISA |
| `fixtures/` | Shared live storefront readiness and guest isolation via Playwright contexts |
| `helpers/` | Integer-paise parsing and price reconciliation |
| `scripts/` | Syntax check and rendered DOM/ARIA audit |
| `tests/` | Separate smoke, functional, E2E, regression, UI, accessibility, voice and unit suites |
| `docs/` | Coverage reconciliation, defect register, live execution results and manual checklist |

## Scope

- The suite covers the public storefront and ends purchase journeys at the
  guest authentication gate. It adds and removes only its own test cart items
  in isolated guest browser contexts.
- The suite includes no real order, payment or account submission. The OTP test
  verifies that an empty phone number is rejected. The prior authenticated
  discount and payment scenarios remain in the coverage plan with their blockers.
- AISA tests cover the launcher, titled iframe, video visibility, end session
  and host close actions. The browser reported no microphone. Live speech,
  consent changes and first-visit contact submission need approved QA test data
  and a microphone-capable session.
- The older Recommendation AI and chat-based assistant are excluded. AISA's
  current end-session button is named “End chat” in the deployed UI.
- The accessibility suite reports browser-verified violations as failures.
  Automated rules cover only part of WCAG 2.2 AA. Refer to the manual checklist
  for keyboard and assistive-technology procedures that require human review.
