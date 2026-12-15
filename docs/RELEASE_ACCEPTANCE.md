# Release sign-off conditions (do not mark PASS prematurely)

| Area | Minimum acceptance |
|---|---|
| Live reachability | Browser successfully loads target URL in approved QA network. |
| DOM/ARIA | Current live HTML, ARIA snapshot, and unique locators captured per page. |
| Cart | Correct store/product, quantity and cart totals asserted. |
| Price and GST | Correct display whether GST is inclusive or exclusive; exact integer-paise reconciliation after discount and charges; no double tax. |
| Discount | Rejection/validation of invalid, negative and over-total discounts, consistent payable. |
| Payment | Option visibility and amount reconciliation at boundary; **never initiate real payment**. |
| Voice AI | Verified current controls, microphone permissions and safely authorized sessions; obsolete chat tests removed. |
| Accessibility | Automated WCAG scan + targeted human screen reader/reflow inspection. |
| Reporting | Playwright JSON and HTML evidence; classify blocked gating separately from product failure; no false passes. |

## In-app change mapping
Compare the December deployed release SHA (not provided) to its predecessor in the **application source repository**. The October public GitHub repository is a QA test repository only. GitHub comparison of QA commits is useful for test maintenance, not evidence of release features.
