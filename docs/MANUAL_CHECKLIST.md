# Manual testing checklist (9 planned scenarios)
Record the build, date, tester, evidence, actual result, status and defect ID in the coverage workbook. Use the earlier scenario IDs below.

- [ ] **IND-MAN-001 Voice naturalness:** speech intelligibility, interruption and latency, clean termination; approved microphone session only.
- [ ] **IND-MAN-002 Voice recognition:** English/Hindi/regional accents and background noise recognition against agreed threshold; do not collect personal voice samples without permission.
- [ ] **IND-MAN-003 UX clarity:** personal information, store selection, search and cart labels; first-time user comprehension.
- [ ] **IND-MAN-004 Keyboard/screen reader:** NVDA/VoiceOver browse and forms; announce errors and navigation sequence.
- [ ] **IND-MAN-005 Zoom and reflow:** 200%–400% zoom, text spacing, clipping, responsive behavior.
- [ ] **IND-MAN-006 Checkout price trust:** visually confirm tax-inclusive display and discount order across screens/invoice; no final order.
- [ ] **IND-MAN-007 Visual hierarchy:** image quality, alignment, spacing, affordances and user-feedback during loading/errors.

- [ ] **IND-MAN-008** Screen reader and keyboard during voice sessions; no accidental call activation.
- [ ] **IND-MAN-009** Shopper comprehension of final GST/discount total and trust signals.

## Prerequisites

- Use a dedicated test account and OTP access for authenticated flows. Use a sandbox for payment and order lifecycle checks.
- Use a microphone-capable session and approved test contact details for AISA. The Cloud Browser reported No microphone found.
- Confirm screen-reader behavior on primary customer journeys using NVDA or VoiceOver. Review focus visibility and reflow manually.
