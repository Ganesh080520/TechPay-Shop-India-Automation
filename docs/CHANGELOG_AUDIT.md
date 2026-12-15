# Framework and live audit changes

| Area | Verified deployment and code change |
|---|---|
| Routing | Start from the India root. The application resolves its own store and hash route. |
| Store | Use the Your store button, Select store textbox and matching option. |
| Catalog | Use named category tiles, product detail controls, page indicators and visible radio labels. |
| Search | Fill Search laptops, printers… and submit with Enter. Check matching product cards and the empty result independently of the count. |
| Filters | Scope checkbox and price controls to named regions. Region names gain a selection count suffix. |
| Comparison | The first Compare opens a dedicated view. Browse products returns to the catalog so a second item can be selected. |
| Product | Use View Details, named gallery tabs and the warranty disclosure. Quantity remains unnamed in the deployed UI and uses its unique icon as a fallback. |
| Cart | Add from product detail, reconcile subtotal and total in integer paise, and remove the item. |
| Guest checkout | Continue Checkout displays the Authentication Required dialog. The executable journey ends there. |
| Auth | Profile Icon opens a Sign Up / Sign In menu item. Empty phone validation is inline. |
| AISA | Use the named launcher, a titled cross-origin voice iframe and rendered controls. Older Recommendation AI and chat assistant suites are retired. |
| Accessibility | The catalog axe scan and header Tab traversal exercise separate accessibility behavior. Keep the output attached to the corresponding failure. |
