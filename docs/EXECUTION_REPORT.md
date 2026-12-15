# TechPay Shop India QA execution report

**Date** 14 December 2026 IST
**Target** https://shop.techpay.ai/in/
**Baseline** GitHub main at `16fd78fc86b94902071e215008de1d7be8c8608c`. The 14 December TechPay - India framework ZIP and 63-case workbook were recovered and reviewed before delivery.

**Automated results** 26 passed, 3 failed, 0 with no completed result. Latest completed outcome per case.

**Earlier coverage plan** 54 automated and 9 manual scenarios out of 63, or 85.7% and 14.3% planned. The workbook reconciles those IDs to the current suite where evidence exists and retains open scenarios. Unit checks are reported separately from storefront execution.

**Price helper unit tests** 4 passed.

## Live browser findings

- Inspected the rendered DOM and accessibility tree via Cloud Browser. Validated the inline store picker, catalog states, positive and empty search, inventory toggle, comparison, product gallery, specifications, cart and OTP entry. The guest checkout boundary displayed Authentication Required. Confirmed warranty expansion, five-star review filtering, price range application/reset, and a two-unit total of ₹78,576 from a ₹39,288 unit price.
- AISA uses a named launcher and the cross-origin `iframe[title="AISA voice assistant"]` with microphone, camera and autoplay delegation. The embedded frame showed Listening, No microphone found, mute, hide video, end session, a time limit and a checked consent checkbox. Also verified video hide/show and end-session transitions. Real speech recognition, replies and microphone permission were unverified.
- A Gadgets Guru empty search showed a positive product count alongside the empty message. The latest Playwright retest reproduced the contradiction after an earlier pass. Product and cart quantity buttons and the guest checkout dialog close control were unnamed in Cloud Browser.
- The Cloud Browser test item was removed. The automated checkout stops before authenticated checkout or payment. GitHub was accessed read-only. The ZIP excludes the tracked PEM file, debug screenshot, credentials, browser artifacts and dependencies.

## Execution environment

The package registry supplied a Chromium binary when the Playwright CDN returned HTTP 403. The runner used the workspace proxy and its CA in an isolated Chromium trust directory. A separate Cloud Browser session supplied rendered interaction evidence.

| ID | Latest Playwright result | Scenario |
|---|---|---|
| IN-01 | Passed | Store shell and policy links |
| IN-02 | Passed | Find and select Gadgets Guru |
| IN-03 | Passed | Laptops category |
| IN-04 | Passed | Desktops category |
| IN-05 | Passed | Printers category |
| IN-06 | Passed | Accessories category |
| IN-07 | Passed | Peripherals category |
| IN-08 | Passed | Apply and clear HP manufacturer |
| IN-09 | Passed | Apply and remove Integrated Graphics |
| IN-10 | Passed | Unknown search shows no matching product cards |
| IN-11 | Passed | Open comparison and add a second product |
| IN-12 | Passed | Gallery, specifications and warranty section |
| IN-13 | Passed | Empty cart denies checkout |
| IN-14 | Passed | Add, view total, reach auth gate, remove item |
| IN-15 | Passed | Keyboard opens and closes voice shell |
| IN-16 | Failed | Axe WCAG A/AA catalog scan |
| IN-17 | Passed | Catalog fits Pixel 7 viewport |
| IN-18 | Passed | Empty phone validation |
| IN-19 | Failed | Zero result count consistency |
| IN-20 | Passed | Victus returns matching catalog cards |
| IN-21 | Passed | In Store selection excludes cloud inventory cards |
| IN-22 | Passed | Switch to Unique World and load laptop catalog |
| IN-23 | Passed | Pagination marks page 2 current |
| IN-24 | Passed | Expand warranty information and verify a duration |
| IN-25 | Passed | Quantity two reconciles subtotal and total in paise |
| IN-26 | Passed | Toggle video and end the embedded session |
| IN-27 | Passed | Apply a minimum price and restore original bounds |
| IN-28 | Failed | Verify category navigation in header Tab sequence |
| IN-29 | Passed | Download a nonempty product specification document |

## Automation fixes and open items

- The package uses the earlier TechPay_India_QA_2026 layout with case-sensitive Page Objects, a shared fixture, settings, locator contracts, a DOM audit script and separate smoke, functional, E2E, regression, UI, accessibility, voice and unit suites. The Git baseline used older search, store, cart, checkout and AI paths. The update replaces them with current controls and removes the obsolete AI specs and production transaction branches. Filter region locators account for the selection count suffix. Comparison returns through Browse products before adding another entry.
- Authenticated OTP, checkout, discounts, financing and order lifecycle need a dedicated account and sandbox. Voice needs a microphone-capable session and approved test contact information where required. Automated accessibility violations and manual review areas are tracked separately. A full WCAG 2.2 AA conformance assessment remains open.
- On one price-filter run a retailer contact dialog opened and intercepted pointer input. The first locator also needed the dynamic Price (1) region name. Store selection and its follow-on interactions now dismiss the named contact prompt when present, with no contact submission.
- The in-store inventory test timed out once when the retailer option detached while running with three workers. The isolated retest passed. The default configuration uses one worker.

## Automated accessibility findings

- `button-name` (critical) affected 4 node(s). Buttons must have discernible text
- `color-contrast` (serious) affected 1 node(s). Elements must meet minimum color contrast ratio thresholds
- `image-alt` (critical) affected 1 node(s). Images must have alternative text
- `label` (critical) affected 2 node(s). Form elements must have labels
- `meta-viewport` (moderate) affected 1 node(s). Zooming and scaling must not be disabled

## Authenticated checkout access

The live phone entry screen was reached. Automatic approval review rejected the secure OTP request because a QA/UAT URL and dedicated test-account status were unconfirmed. No OTP was requested during this audit. Authenticated scenarios remain blocked pending approved test access.

## Windows run and store-picker retest

The supplied Windows baseline run passed 29 of 33 tests. The separate headed smoke run passed. The baseline failures were IN-16 (missing image text alternative and restricted viewport scaling), IN-28 (keyboard traversal skips header categories), IN-19 (positive count on an empty search), and IN-22 (contact form interrupts the store picker).

The patch retries store selection once when a timeout follows dismissal of the contact form. It reopens the picker if needed and re-enters the exact store name before selecting it. The selected store assertion remains in place. The existing accessibility and search assertions are unchanged.

Syntax validation passed. A Chromium fixture reproduced the picker closing and clearing its input when the contact form was dismissed and verified that the operation recovered. The targeted live Chromium retest passed all six executions, with IN-02, IN-22 and IN-27 each run twice. A full Windows suite was not rerun after the patch.
