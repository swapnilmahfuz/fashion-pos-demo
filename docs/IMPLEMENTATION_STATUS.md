# QAHAF Advanced Fashion POS implementation status

Updated 29 November 2026. Phase 8 is complete for the browser-only demo. Operational records reset on refresh.

## Product variation UX correction

Add and Edit Product provide searchable size and color pickers with removable chips. Suggestions prioritize exact matches, then prefixes and partial matches. Empty search ranks options using saved selections and catalog usage, with the managed order breaking ties. The pickers accept custom text and support arrows, Enter, Escape and Backspace. Custom options used by a variant become shared when the product is saved.

Owners manage the shared Sizes and Colors lists under Products & Inventory → Variation Settings. Managers can add options through the product editor. Rename and deactivation leave existing variant labels, SKU aliases, barcodes, stock and historical records intact. Former option names stay reserved and match their current option for duplicate checks. Inactive options remain identifiable on existing product chips. New combinations use active options.

The variant generator validates the selected size × color combinations against existing variants. It retains existing variant identities and the existing per-variant editing workflow. The demo keeps the option catalog and usage history for the current session.

## Phase 8 delivery

| Area | Completed behavior |
| --- | --- |
| Contacts | Customer creation, editing, deactivation, consent history, credit terms, birthdays, branch-scoped histories and validated CSV preview. The Owner can share selected customer records across branches. Supplier edits preserve the original purchase documents and their balances. Supplier history shows returns, settlements and refunds. |
| Checkout and groups | Customer IDs associate purchases and returns across phone edits. Previously unassigned session invoices can be linked by matching known phone and authorized branch. Walk-in sales remain available. Group members and billing snapshots feed the Customer Groups Report. |
| Marketing | Individual and bulk SMS simulation, eligible audience filters, templates, drafts, recipient CSV and history. Recipient eligibility is rechecked from current consent and status. Birthday and individual WhatsApp links open drafts. |
| Settings | Nine contextual tabs connect configuration to fiscal-year reporting, branch details, catalog defaults, thresholds, VAT, discounts, credit, receipt references and layouts, barcode print defaults, payment accounts and Manager preview assignment. The audit records sensitive setting edits. |

New invoices save customer and receipt details at posting. Editing a contact, group or setting leaves the original amounts, customer ID, invoice reference, stock movements and account postings intact. An explicit phone match or customer selection is needed for a new invoice to link to a record. Earlier sample customers carry placeholder phone numbers. CSV import starts with both communication permissions off so consent can be recorded explicitly.

The strongest eligible promotion or group discount applies to a unit. Promotional offers win equal discounts. A manual item discount overrides both, and any permitted invoice discount applies to the remaining subtotal. A group price cap supplies an alternative unit benefit. Exchanges retain the original group attribution for reports. Replacement items follow the existing exchange pricing rules. Historical group activity keeps its recorded group label after a rename.

SMS cost estimates use locally configured per-segment rates and GSM-7 or Unicode counting. Provider balances are unavailable in this version. SMS simulations are recorded as **Not sent** and WhatsApp delivery remains manual. Receipt and barcode previews exercise browser printing. Physical printer and scanner acceptance remain deployment tasks.

The walkthrough reconciles a discounted ৳1,700 sale and ৳850 return with two branches, a ৳100 settled expense and a linked supplier receipt. Expected results include ৳350 operating profit, ৳150 cash, ৳2,600 supplier due and five units at ৳400 each across both branches. [Client demo guide](CLIENT_DEMO_GUIDE.md)

**Phase 9 dependencies.** Client sign-off and production technical design remain pending. The design phase will need agreed hosting capabilities, database and migration requirements, authenticated branch permissions, financial concurrency and recovery rules, backup procedures, approved messaging providers and hardware acceptance.

## Phase 7 delivery

Reports & Analytics groups 21 reports in one workspace. Owners can report across either branch or Combined. Managers have five assigned-branch operational reports: Items, Stock Alert, Stock Adjustment, Product Purchase and Due Collection. The existing POS, purchases, transfers, expenses and accounts screens retain their operational permissions.

Dates use the Dhaka business day, inclusive bounds and a Monday-start week. Tables show 30 rows per page. Search and column sorting operate on the entire matching dataset. Search replaces workspace-wide summaries with matching row totals. The chart, printable table, Excel workbook, CSV and downloadable PDF use the same filtered model. The ExcelJS 4.4.0 and pdfmake 0.2.20 browser bundles load locally on first export. Monetary Excel cells are numeric BDT values. CSV includes currency metadata and guards formula-like text. PDF includes embedded Latin and Bengali fonts.

### Financial definitions and data limits

- Gross sales are outbound units at original marked prices. Remove outbound item and allocated invoice discounts, included VAT on those sales and VAT-exclusive returns to arrive at net sales. Exclusive VAT is recorded separately. The Discount report also shows signed reversals of original discounts.
- Gross profit is net sales less signed original COGS. Net operating profit deducts recognized branch expenses and write-off or lost-stock basis, adds recoveries and explicitly classified other income, and includes signed stock-count adjustments and supplier credit less returned carrying cost. Expense reversals retain their posting dates. Purchases and settlements appear separately.
- Six breakdowns use the same sale-line snapshots. Returns post on their own dates and retain their original document links when available. Customer identity uses the invoice phone or seeded customer ID, with a separate unidentified walk-in group. Weekday counts include sales and return documents. Product and category gross profit exclude non-product postings. Daily operating profit includes days with only expenses or adjustments.
- Allocated contribution deducts the assigned branch’s overhead using signed product net revenue. Cumulative rounding assigns whole paisa and category totals aggregate the product allocations. When branch net sales are zero or negative, overhead remains unallocated. Margin percentages require positive denominators. Combined margins use combined sales and profit.
- Dues, inventory and account balances use the selected end date. Opening inventory precedes the first day of the range. Pre-session stock is reconstructed from the seeded opening and sale snapshots; dates before the available history have no valuation. The seed has no posted historic transit or defect lots. Selling value and potential margin project end-date sellable units at current catalog prices and demo VAT settings. Product attributes, availability flags and alert thresholds reflect current configuration.
- Historical sales and expenses are labeled sample illustrations. Use the linked-only switch for session P&L activity. Cash, statutory-style tax fields, receivables and supplier payables require linked evidence. A linked-only sales selection still shows the actual inventory baseline. Tax Report is demonstrative. Sales Representative and Customer Groups initially render explicit empty states. Phase 8 populates the groups report when Owner adds groups.
- Transaction, settlement and stock references support drill-down. Account turnover includes both transfer legs. Consolidated external cash flow excludes internal transfers and balance corrections. Timing markers distinguish payments made on entry from later settlements. Seeded transfers without posted cost remain historical illustrations.

**Independent reconciliation fixture.** A discounted, VAT-inclusive sale, partial return with a VAT-exclusive replacement and a second branch’s exempt sale produce ৳200 net sales and ৳90 COGS. Gross profit is ৳110 across all six breakdowns. Expenses of ৳20, other income and recoveries of ৳12, a ৳30 write-off and signed adjustments of ৳90 yield ৳162 operating profit. Browser tests read the actual XLSX and downloaded PDF and compare them with the visible figures.

**Phase 8 handoff.** Customer groups require managed assignments. Richer contact records, consent-aware marketing and settings remain pending. No representative role was added. Operational changes still reset on refresh.

## Phase 6 delivery

| Workflow | Demo behavior |
| --- | --- |
| Accounts | Separate branch Cash Boxes default at checkout. The Owner can add custom accounts without an application count limit, rename them, edit their type, and deactivate or reactivate them. Stable IDs preserve balances and statement history. The audit records opening values and later changes. |
| Transactions | Deposits and withdrawals require a classification. Same-branch and interbranch transfers post two signed legs under one reference. Owner corrections and reversals require a reason. Owners can reverse manual movements and eligible settlements. Commerce returns and stock dispositions retain their source workflows. |
| Expenses | Each expense belongs to one branch. The register supports date, category and branch filters, search, sorting, CSV, receipt download, category creation/archiving and payment status. Corrections reverse the original expense and its outstanding cash postings before recording a linked replacement. |
| Receivables and payables | Customer and supplier tabs show invoices, credits, paid amounts, dues and settlement history. Collections and supplier refunds credit the selected branch account. Supplier payments debit it. Managers can settle invoices within their assigned branch. |
| Statements and cash flow | Owner overview shows cash, dues, unpaid expenses, operating expenses and inventory value. Account statements reconcile opening, inflows, outflows and closing. Operational cash flow separates operating, investing, financing, corrections and net internal transfers. Search filters statement detail. Account and date selections apply to balances and CSV. |

**Accounting policies.** The ledger stores integer paisa. Expense recognition uses the expense date. Cash settlements use their posting date. An unpaid or partially paid expense creates a payable for the outstanding amount. Linked repair spending and stock recovery proceeds inherit their stock references. Sales, customer collections, supplier credits and settlements use separate records. Exchange credit is a noncash offset. Manual deposits affect profit only under the explicit *Other income* classification. Opening balances are initial funding for the selected accounts. Negative balances are permitted and displayed as demo overdrafts. Historical samples without financial links stay outside cash and payable balances.

**Acceptance case.** For a ৳2,000 sale, taking ৳1,000 into Cash Box and ৳500 into bKash Personal leaves ৳500 due. Collecting the remainder into City Bank settles the invoice. Account receipts total ৳2,000 and revenue is recognized once. A ৳1,000 transfer between Cash Box and City Bank preserves total funds and adds zero consolidated external flow.

**Verification.** Run `npm ci` and `npm test`. Phase 6 tests cover the acceptance case, refunds and exchange credits, record reversal, interbranch conservation, account scope, purchase and expense settlements, repairs, receipts, CSV and layouts at 1440, 1024, 390 and 360 pixels. Browser roles and attachments last only for the session.

**Phase 7 dependencies.** The reporting phase can consume the dated account postings, invoice references, accrued expenses, reversals and stock cost snapshots. Full P&L drilldowns, the master report inventory, comparative analytics and expanded export/print formats remain pending.

## Phase 5 delivery

| Workflow | Posting and reconciliation |
| --- | --- |
| Stock Transfers | The source branch drafts, edits, cancels or dispatches a multi-variant challan. Dispatch removes sellable quantity and records the source carrying cost in transit. The destination can receive in parts or report a shortage. The Owner can restore missing units to source or approve a loss. Each movement has its own reference. |
| Damage & Defects | Manual damage reports and defective customer returns enter a branch quarantine register. Repair status preserves carrying value. Restoration returns eligible units to sellable stock. Owner write-off recognizes the remaining disposed basis once. Repair expenses and recoveries appear separately. |
| Stock Adjustments | Branch counts record previous and corrected units, signed carrying value, reason, notes and actor. Posting rejects stale counts and repeated confirmations. Corrections require the Owner. |
| Dead Stock | Each branch has an Owner-set inactivity threshold. The dashboard summarizes units by branch. The inventory tab supports search, branch filtering, sorting and CSV. An unsold variant ages from actual availability. A stockout resets the availability clock. |
| Stock Report | Sellable, quarantine and source-owned transit reconcile to combined carrying value. Receipt blends transferred cost into the destination balance. Marked selling value and potential margin use sellable units. |

**Transfer example.** With 20 shirts in New Market and none in Dakbangla, dispatching five leaves 15 sellable and five in transit. Receiving all five leaves 15 in New Market and five in Dakbangla. Both stages preserve total carrying value, sales, purchases and profit.

**Demo policies.** Amounts are posted in integer paisa. Transfer shipping is an informational amount on the challan. A transfer discrepancy remains in transit until resolved. Seeded transfer examples lack cost postings and appear in a separate historical register. For pre-session stock, the earliest documented sample sales day anchors the opening balance. Stock age measures uninterrupted availability, rather than the age of individual garments.

**Phase 6 dependencies.** The next phase can consume branch repair expenses, recoveries, settlement references and signed inventory adjustments. Fund accounts, cash statements, expense payables, deposits and withdrawals, and cash-flow reconciliation remain pending. Physical printer acceptance, durable storage and authenticated roles remain outside this session demo.

Run `npm test` for the regression suite. `tests/phase5.test.cjs` covers stock conservation, partial receipts, destination averaging, discrepancies, duplicate prevention, defective returns, repair, count adjustments, scanner rejection and responsive challans at 1440, 1024, 390 and 360 pixels.

The following delivery notes describe each earlier phase at the time it shipped.

## Phase 4 delivery

POS & Sales provides barcode checkout, multiple held carts per branch, item quantity/discount editing, offers, receipt settings and searchable sales history. Resuming a held cart saves the current populated cart as a separate hold. Checkout rechecks available stock and uses the purchase ledger’s current branch carrying value. A confirmation identifier prevents a second posting.

Active offers are evaluated in Dhaka time. The largest eligible unit discount wins, with creation order resolving ties. A manual unit discount overrides the automatic offer. The invoice discount applies to the remaining subtotal and is allocated to lines using cumulative rounding in paisa. VAT is calculated after discounts. Inclusive prices have VAT extracted, exclusive prices add VAT and exempt variants use zero. The Owner can set the demo rate, initially 0%, and the return-policy footer. Each invoice captures the prices, discounts, VAT, cost and policy used at sale.

Checkout defaults to full Cash Box payment. Named accounts, split tenders and partial payment are supported. An outstanding balance requires a customer phone. Later collections reduce the due on the selected invoice and appear in the branch payment records. History includes invoice and customer filters, custom dates, scoped CSV and reprinting at 58 mm, 80 mm or A4. Older seeded sales and refunds are available as a historical summary. Their original refund links were absent from the Phase 3 data. Interactive returns and exchanges apply to invoices created by the new checkout.

Each return references its original invoice, quantities, reason and disposition. Cumulative proportional reversal uses the original net sales, VAT and COGS snapshots. Resellable items restore branch inventory value. Defective items retain quantity and cost separately from sellable stock. A credit first reduces any unpaid balance. Remaining credit funds the linked replacement invoice or is refunded to the selected account. The replacement uses its current selling price, eligible campaign, VAT and branch carrying cost. Internal exchange offsets are excluded from actual payment receipts.

Automated coverage includes scanner and stock limits, holds, offers and discount allocation, all three VAT modes, split/partial tenders, collections, duplicate confirmation, partial/full returns, defect isolation, exchanges, invoice/CSV history, receipt formats and desktop/mobile layouts. Phase 1–3 regression tests remain in the suite.

**Phase 5 dependencies.** Defective-return records capture branch, variant, quantity, original cost and source return. Quarantine administration, repairs, recovery, write-offs, dead-stock ageing and expanded transfer reconciliation await Phase 5 approval. Account administration and statements remain Phase 6. Browser roles, money movements and operational data are session simulations. Physical printer feed and auto-cut require hardware acceptance.

## Phase 3 delivery

Purchases now handles supplier management, multi-line invoices, drafts, posting, date/search filtering, details, printing and scoped CSV. Save & Receive Stock opens the same invoice with the selected variants. The supplier invoice number is required for posting and unique per supplier. The purchase reference guards repeat confirmation. Legacy sample receipt summaries remain visible as historical examples outside the new ledger.

Stock value is tracked in integer paisa per variant and branch. Each session starts at the Phase 2 on-hand quantities and carrying costs. Line discounts reduce the line base. Invoice discounts, nonrecoverable tax and landing charges are allocated in proportion to discounted line amounts (by quantity when all amounts are zero). Cumulative rounding assigns the invoice total exactly. Sales consume a proportional share of the current branch value and retain the resulting COGS snapshot. Transfers carry their dispatch basis. The inventory history shows signed quantities and values.

Supplier payments and refunds are linked cash movements. Outstanding balances reflect the original invoice less credited returns and net payments. Returns use proportional original landed value for supplier credit, remove current carrying value and recognize the difference separately in operating profit. Purchase payments and receipts do not enter operating expenses. Opening CSV batches validate all rows before posting. Each branch/variant can receive one imported opening balance per session, separately identified from supplier receipts.

Tests cover the 10 × ৳300 plus 10 × ৳400 example, checkout at ৳350, return variance, balances, duplicate posting/imports, branch isolation, and purchase form and print media at all four required widths. Run `npm test`. Changes reset on refresh. Full account administration belongs to Phase 6. Statutory tax rules and physical printer acceptance remain pending.

Phase 4 can use the branch cost snapshots for invoice history and linked sales returns. Sales tax, promotions, split tenders and exchanges await Phase 4 approval.

## Historical Phase 0–2 audit (at Phase 2 close)

The following findings and phase matrix describe the previous release. The Phase 3 delivery above supersedes its purchasing and costing entries.

## Audit scope and baseline

This document records the Phase 0 baseline and Phase 1–2 delivery against the complete uploaded **QAHAF_POS_MASTER_PHASED_INSTRUCTIONS.txt**, planning baseline 1.0 dated 24 November 2026. The source file contains 21,655 bytes and has SHA-256 `2c86b4b5e3b29f6e694abeca2eb6be17341e2ac86f60c2b5142e7a1ca64835e7`.

The audit baseline covers V1.2, including inherited V1.1 functionality and the neutral palette. Phase 1 builds on the Phase 0 documentation commit `5c83a4218010d70e394f1c804241d103e418e5ad`. The inspected application commit is `3bbf38f42a2d0a23b1bf78424ff885e047c9377e`. The repository is [swapnilmahfuz/fashion-pos-demo](https://github.com/swapnilmahfuz/fashion-pos-demo). The live application is [QAHAF Fashion POS](https://swapnilmahfuz.github.io/fashion-pos-demo/).

Phase 0 documented the baseline. Phase 1 updated branding configuration, the shell, grouped navigation, branch context, browser-role controls, dialog accessibility and existing export scope. The established sample quantities, sales and expense calculations are preserved. Product save and receiving behavior now follow Phase 2 rules. Phase 2 builds on Phase 1 commit `dbc69b1cea72b9f6e38f143395bb75b9a93c6e71`. Supplier-linked stock posting and later business workflows require further authorization.

## Phase 1 delivery

- Shared `config.js` defines branding, branches, Manager assignment, currency/timezone context and navigation. `style.css` holds design tokens.
- The sidebar groups Dashboard, Monthly Overview, POS & Sales, Products & Inventory, Purchases, Stock Transfers, Expenses, Contacts, Reports, Marketing and Settings. Its original Inventory/Products/Categories tabs were expanded into the Phase 2 catalog tabs and taxonomy screen.
- Damage & Dead Stock and Funds & Accounts are passive planned labels for Phases 5 and 6. Financial navigation is filtered for Manager.
- The persistent top header shows browser role simulation and branch scope. Each page title displays the active branch.
- Owner retains Combined and both branches. Manager is assigned to New Market through configuration. Product availability follows the selected scope. Receiving preparations require a specific target branch.
- Monthly financial analytics, financial dashboard columns, inventory aggregate cost and report exports are Owner-preview-only. Operational buying-cost fields remain available where needed for existing product/receiving workflows. Role simulation uses public sample data.
- Role/branch changes ask before clearing a populated cart, then reset its checkout fields. Navigation between operational screens preserves the cart.
- Dialogs have accessible names, branch context, focus trapping/restoration, background inertness, Escape/overlay handling and dirty-form discard confirmation. Edited forms also request browser unload confirmation.
- Owner expense and contact CSVs now contain the selected branch/month rows. Existing sales and financial exports retain their scoped sample calculations.
- Reproducible browser tests are tracked in `tests/phase1.test.cjs`, with a pinned development dependency and lockfile. Run instructions are in README.

The Phase 1 product Save/receiving behavior was superseded by the Phase 2 catalog-only and preparation rules below. Purchase accounting, weighted-average costing, VAT calculations, funds/dues, returns and stock classes remain assigned to later phases.

## Phase 2 delivery

- `catalog.js` adds a dedicated product/catalog layer while retaining the existing shell, sample data, POS, expenses and transfer workflows. Existing product/label handlers were moved out of `v11.js` to avoid conflicting implementations.
- Add Product and Edit Product share a responsive, accessible modal. Required name/category, optional subcategory, description, pattern/design, up to six photos, sizes/colors, default and per-variant buying/selling prices and inclusive-by-default VAT metadata are supported. New combinations can be added to an existing style. Unsaved draft confirmation remains active.
- Auto SKU suggestions use stable category codes and sequential product identifiers. New automatic suggestions follow category/size/color changes and receive a unique suffix if abbreviations collide. Manual entries and existing variant SKUs are preserved unless explicitly regenerated. Manual SKU entry is checked company-wide, case-insensitively, including historical aliases and removed identities. Existing variant IDs, barcodes, stock and transaction snapshots survive edits. Every new variant receives a unique numeric Code 128 identity.
- **Save Product** and **Save & Add Another** create catalog entries with zero stock and no stock movement or purchase. **Save & Receive Stock**, inventory preparations and the existing Purchases action capture intended quantities for a selected branch. Preparations are visible under Purchases. They do not post quantities, purchases, supplier balances or payments.
- All Products, Stock Report and Low Stock share name/SKU/barcode search and category filters. Rows show variants, per-unit prices, availability, quantity and Owner-only aggregate buying/selling values. Size/color matrices show the selected stock scope. The low-stock threshold is centralized at 5 units. Dead Stock and Defective Stock tabs explicitly identify Phase 5 calculations as upcoming.
- Owner can activate/deactivate variants and safely remove unused variants. Removal requires zero stock and no sales, movement, transfer or cart references. Removed identities remain reserved. Historical variants can be deactivated. Inactive and unavailable variants cannot be scanned into POS.
- Bulk category, buying-price suggestion, selling-price, status, availability and safe-deletion actions validate the entire selection and require a change preview before applying. Shared category changes require all variants of each selected style. Buying-price edits preserve existing sample carrying costs and historical sale costs.
- Availability is independently managed per branch. Removing availability is blocked while stock, an in-transit transfer or a current branch cart needs it. Availability never transfers or creates stock. Manager creation/availability/preparations/imports stay within the assigned branch. Shared product definitions and SKUs remain company-wide.
- Categories and subcategories support create/edit/archive, with category reordering and stable codes. Both roles retain inline category/subcategory creation during product entry. The dedicated management screen is Owner-controlled. Historical report labels are captured on sale lines.
- CSV catalog import supports quoted commas, quotes and multiline descriptions, automatic or explicit unique SKU/barcode identities, active taxonomy, price/VAT and branch validation. Preview makes no changes. Any row error blocks the complete import. A second validation before commit protects the staged preview. Imports create new zero-stock variants only. Existing identities are edited through the product form. Stock columns are rejected and opening-stock imports remain Phase 3.
- Catalog and stock CSV exports follow active filters and branch scope. Catalog definitions are shared. Manager exports contain operational unit prices and scoped quantities, with aggregate stock values restricted to Owner.
- Individual, row reprint, detail and selected-variant Code 128 labels preserve identities. Preview supports 1–100 total labels, configurable width 40–100 mm and minimum height 25–100 mm, plus optional selling price. Labels include QAHAF, product, size/color, SKU, branch and barcode. Physical scanning/printer acceptance is still pending.

### Phase 3 handoff and limits

Receiving drafts are session-only preparation records. Full supplier invoices, receipt lines, actual purchase costs, supplier dues/payments/returns, cost-bearing opening imports and branch-specific moving weighted-average costing are **pending Phase 3**. The existing sample carrying cost remains unchanged when a catalog buying-price suggestion is edited. No financially unlinked stock or purchase is created by Phase 2.

VAT modes remain catalog metadata. Dead-stock ageing and defective/quarantine quantities remain Phase 5. All operational changes and uploaded photos reset on refresh. Owner/Manager is browser-only simulation with public sample data.

### Status definitions

- **Completed** means the described behavior works within the browser-only sample demo and was inspected or exercised.
- **Partial** means useful existing behavior covers some requirements, with the remaining work stated explicitly.
- **Pending** means the required workflow or deliverable is absent.
- A working demonstration component does not establish production readiness or completion of its entire master phase.

## Architecture and execution model

| Area | Current implementation and evidence |
| --- | --- |
| Entry point | `index.html` loads shared `config.js`, `app.js`, the bundled JsBarcode library, `v11.js`, `catalog.js` and `shell.js`. Styles load from `style.css`. |
| Original shell | `app.js` contains navigation, state, sample products, POS/cart, common modal helpers and original screen implementations. |
| Active enhancements | `v11.js` adds V1.1/V1.2 functionality by replacing several global functions. The filename continues to cover the inherited sales/report implementation. `catalog.js` supplies Phase 2 catalog, taxonomy, availability, CSV and label behavior. |
| Rendering | Direct DOM rendering with HTML strings and event handlers. Navigation is in-memory, with grouped module entries and contextual product tabs. Owner Monthly Overview and Reports reuse the established monthly report calculations. Marketing reuses the offer-copy action. |
| Product identity | Stable numeric variant `id` and product `groupId`; company-wide SKUs, historical SKU aliases and immutable generated barcodes. Quantities are `b1` and `b2`. |
| Operational data | Mutable JavaScript arrays for products, sales/refunds, expenses, purchases, transfers and stock movements. Each browser session starts from generated sample data. |
| Persistence | Owner branch preference uses localStorage, including migration from the earlier preference key. Operational changes, uploaded images, edited SKUs and transactions reset on refresh. |
| Reporting | `rowsFor()`, `figures()`, `expenseAmount()` and `inventoryValue()` supply active reports. A rolling 90-day sample sales dataset is generated using the Dhaka date. |
| Styling | Charcoal, cream, cocoa, sand and taupe tokens; responsive sidebar/top header; scrollable tables, large product modal and print styles. Fonts are loaded from Google Fonts with fallbacks. |
| Barcode dependency | JsBarcode 3.12.1 is bundled locally with its MIT license. Code 128 generation runs in the browser. |
| Backend and deployment | Static GitHub Pages. The repository contains no PHP/API implementation, database, server authentication, payment integration, service worker or durable transaction store. |
| Test packaging | A native Node test runner plus pinned Playwright dependency is tracked in `package.json`, `package-lock.json` and `tests/browser.cjs`, `tests/phase1.test.cjs` and `tests/phase2.test.cjs`. No custom Actions workflow is introduced. |

The global-function replacement approach makes load order significant. Some older implementations and placeholder copy remain in `app.js` while active behavior comes from `v11.js` and `catalog.js`. Source searches alone can therefore overstate functionality. Identity, branch names and shell configuration now come from `config.js`. Existing business implementations remain in the original scripts.

### Reproducible sample baseline

A fresh browser on the audit date contained 9 product styles, 22 variants, 9 categories, 4 sample customers and 746 sale/refund records. Current available stock totaled 334 units, with a catalog-cost valuation of BDT 307,510. The selected November sample expense total was BDT 144,000, comprising New Market BDT 82,000 and Dakbangla BDT 62,000.

These values describe invented data generated by the application. The date distribution changes as the rolling dataset advances. Stock valuation uses the current catalog cost rather than receipt-derived average cost.

## Phase-by-phase requirements checklist

| Master phase | Status | Completed components already present | Partial or pending requirements |
| --- | --- | --- | --- |
| **0 — Baseline / audit / safety** | **Completed audit** | Full specification read, repository and live assets inspected, architecture mapped, existing harnesses run, four viewport sizes checked, deployment/authentication inspected, findings documented here. | This documentation is the sole repository change. Publication evidence for its commit is reported in the phase completion response and GitHub Pages run history. |
| **1 — Branding, design system, shell and navigation** | **Completed demo scope** | Central identity/design tokens, grouped navigation, product tabs, four viewport sizes, persistent header scope and title badges, assigned Manager operations, Owner-only financial routes/exports, accessible dialogs and repository tests. | Production authorization, account-management UI and a comprehensive independent accessibility audit remain later-phase work. |
| **2 — Product master, categories, variants, SKU and barcode** | **Completed for Phase 2 demo scope** | Catalog-only save, multi-variant create/edit, images/attributes, taxonomy, SKU aliases, immutable barcode IDs, branch availability, status, safe deletion, validated bulk preview, CSV preview/import/export, matrices and configurable individual/bulk labels. | Receiving preparations intentionally stop before stock posting. Supplier receipt linkage and opening-stock import belong to Phase 3. Dead/defective calculations belong to Phase 5. Physical label acceptance and durable backend remain later work. |
| **3 — Supplier purchases, receiving and cost basis** | **Pending; existing illustrative records retained** | Read-only aggregate sample receipts and Phase 2 receiving preparation records. No new stock or purchase is posted by product save, CSV import or preparation. | Multi-product supplier invoices, actual per-line costs, discounts/VAT/landing costs, supplier master, unique invoice checks, payments/dues, returns, cost-bearing opening imports and branch-specific moving weighted-average cost. |
| **4 — Fast POS, invoices, discounts and returns** | **Partial** | Barcode plus Enter, repeated scans, scanner focus protection, stock limits, search, cart quantities, invoice flat/percentage discount, allocated line discount rounding, single payment-method selection, stock reduction, sample receipt and browser printing. | Tax calculation, line discounts, campaigns/priority rules, Cash Box/custom accounts, split tender, credit/dues, customer linkage, invoice history/reprint, linked returns/exchanges, defective disposition, audit simulation and explicit thermal/A4 templates. Optional holds/imports are absent. |
| **5 — Transfers, dead stock, defects and adjustments** | **Completed for the demo** | Multi-variant transfers, challans, partial receipt and discrepancy resolution, quarantine, repair, write-off, stock counts, ageing and branch valuation. | Historical sample transfer records lack source cost snapshots. See Phase 5 delivery above. |
| **6 — Expenses, funds, cash flow and dues** | **Completed for the demo** | Custom branch accounts, classified movements, source-linked settlements, operational statements and cash flow, expense payables and audited corrections. | Durable postings, bank reconciliation and server-enforced controls remain future work. |
| **7 — Financial analytics, reports and exports** | **Completed for demo** | 21 report entries, six reconciled P&L tabs, comparative branch scope, date filters, drill-downs and four download/print options. | Representative attribution and customer groups lack source records. See Phase 7 delivery. |
| **8 — Contacts, marketing, settings and demo hardening** | **Completed for demo** | Contacts and stable invoice linkage, supplier history, groups, consented birthdays and marketing, SMS simulation, connected settings, client journey and guide. | Session-only changes. Provider delivery, authentication, durable records and hardware acceptance depend on later phases. |
| **9 — Client sign-off and production technical design** | **Pending** | README mentions a possible PHP/Laravel, MySQL/MariaDB and Vue direction. | Written sign-off, confirmed cPanel capabilities and approved schemas, security, ledger, hosting, backup, provider and rollout design. The README direction is preliminary. |
| **10 — Production backend foundations** | **Pending** | No production backend components are implemented. | Approved PHP 8.2+/database foundation, secure sessions, Owner/Manager authorization, APIs, migrations, audit and backups. |
| **11 — Production operations and accounting** | **Pending** | Browser simulations provide interaction examples. | Atomic receiving/sales/returns/funds, average-cost accounting, server calculations, idempotency, concurrency and staging reconciliation/security tests. |
| **12 — Go live and stabilization** | **Pending** | The public sample demo is deployed. | Approved opening-data migration, cPanel/DNS/SSL rollout, hardware acceptance, training, monitoring, backups and operational sign-off. |
| **13 — Public e-commerce** | **Pending** | No public shopping or online ordering workflow exists. | Separate approval followed by catalog, stock reservations, checkout/payment/delivery rules, fulfilment, refunds and POS reconciliation. |

## Business and finance policy comparison

| Master requirement | Current finding | Status / relevant phase |
| --- | --- | --- |
| Exactly Owner and Manager | Two preview profiles exist. Manager assignment is configured as New Market; Owner selects Combined or either branch. Account creation/assignment is absent. | Partial, 1 / 8 / 10 |
| Branch context on every surface | Header scope is persistent and active lists/aggregations generally follow it. Product/category definitions are shared company data. Page titles now display their branch scope. | Completed demo rule, 1 |
| Owner-only financial/security defaults | Manager financial routes, analytic columns and report exports are guarded in the UI. The header explicitly identifies the publicly switchable role simulation. Production authorization remains pending. | Completed demo rule, 1; backend pending, 10 |
| Branch-only expense ownership | Every active sample expense has branch 1 or 2. Combined equals the two branches added together. No overhead split is applied. | Completed demo rule, retain in 6 / 7 |
| Catalog-only Save; linked Save & Receive | Save actions create zero-stock catalog variants. Save & Receive and existing receiving actions prepare branch-specific intended quantities only. | Completed Phase 2 hook; receipt linkage pending Phase 3 |
| Supplier quantities and costs tied to purchases | Receiving rows contain `id`, `supplier`, `branch`, `items` and `total`. They lack variant lines, invoice references, payment state and cost snapshots. Stock movements contain a variant but no receipt ID. | Gap, 3 |
| Per-variant, per-branch moving-average cost | Existing `product.cost` remains the sample carrying cost for both branches. Editable `buyingPrice` suggests future receipt cost and does not revalue stock or rewrite sale snapshots. | Pending, 3 / 5 |
| Sales/discount/expense treatment | Sale lines capture price, cost, SKU/barcode and discount. Net revenue and gross profit reverse seeded refunds; invoice discount is allocated once. Operating profit equals sample gross profit less branch expenses. Receiving totals are excluded from this P&L calculation. | Partial working baseline, 4 / 7 |
| VAT separation | Inclusive, Exclusive and Exempt are catalog metadata. There are no configurable rates, tax-line calculations or separate tax-inclusive/exclusive invoice amounts. Reports explicitly assume net-of-VAT sample prices. | Pending financial behavior, 4 / 7 / 8 |
| Buying value, selling value and potential profit | Owner stock rows show current quantity × sample carrying cost and quantity × marked selling price. VAT separation, potential-profit reporting, defective and historical valuation remain later work. | Completed current stock values, 2; advanced reports pending, 5 / 7 |
| Return/exchange snapshots | Seeded negative refund records exist, with no original-invoice link or executable return/exchange/disposition workflow. Their presence does not verify a return engine. | Partial data illustration, 4 / 5 |
| Funds/payables/receivables | Payment-method names label sales. Actual receipts/outflows, balances, supplier/customer dues, internal fund transfers and Cash Box accounts are absent. | Pending, 3 / 4 / 6 |
| Stock classes | Available branch quantities and a transfer list exist. No explicit defective, written-off or cost-valued in-transit ledger exists. | Partial, 5 |
| Allocation of branch overhead to products | Expense summation works. A period/revenue-based allocated-contribution report is absent. An older illustrative contribution panel in `app.js` is replaced by the active monthly screen. | Pending, 7 |
| Currency, timezone and rounding | BDT formatting and Asia/Dhaka default date/hour work. Report and checkout rounding use JavaScript numbers with a two-decimal helper and invoice remainder allocation. | Completed demo convention; production decimal storage remains pending |
| Audit, reversals and locked periods | No general mutation audit trail, transaction lock, financial closure or completed-document reversal framework exists. | Pending, 3–11 |
| Durable security and integrity | All state and authorization checks run in the browser. There is no server enforcement, transaction isolation, persistent accounting or multi-user protection. | Pending, 9–12 |

These gaps are recorded for later phases. This audit preserves the branch expense correction and current financial behavior.

## Required report inventory

| Group | Delivered reports |
| --- | --- |
| Profit & Sales | Profit/Loss, Product Sell, Sales Representative, Register, Purchase & Sale, Trending Products |
| Purchases & Payments | Product Purchase, Due Payment, Due Collection, Sell Payment, Purchase Payment |
| Expenses & Discounts | Expense, Discount |
| Inventory | Items, Stock Adjustment, Stock Alert, Stock |
| Contacts | Customer Groups, Supplier & Customer |
| Compliance & Audit | Tax, Activity Log |

Each report supports CSV, XLSX, PDF and print, including empty results. The six Profit & Loss breakdowns and two intentional empty states are described in Phase 7 delivery.

## Confirmed unfinished interactions and acceptance gaps

1. **Resolved in Phase 2 — unlinked stock creation.** Save creates catalog only. Receiving actions save preparations without quantity movements or new purchase totals. The previous Phase 0 behavior is retained only as historical audit evidence below.
2. **Resolved in Phase 1 — existing expense/contact export scope.** CSVs now contain the visible branch/month expense or contact rows. Advanced report exports remain Phase 7.
3. **Resolved in Phase 1 — financial preview permission.** Manager cannot enter monthly financial analytics or Reports, see their analytic columns or use report exports. This remains browser-only simulation.
4. **Seeded transfer cannot complete receiving.** Seeded in-transit transfer `TR-018` lacks `productId`; the inbound receiving action filters for that field. Newly created transfers passed dispatch/receive tests.
5. **Resolved in Phase 1 — affected dialog drafts.** Escape, overlay, Cancel and guarded dialog navigation ask before discarding edited fields. Keep editing preserves the draft. Focus traps, dialog names, inert background and focus restoration are tested.
6. **Checkout does not link a real customer record.** The optional phone input exists, while newly generated sales use `customerId: null` and clear the typed value. Seeded customer activity does not establish a working customer-assignment flow.
7. **Operational records have different completeness levels.** Seeded purchase totals and transfers are illustrative aggregate rows. Seeded opening quantities, aggregate receipts and transfers cannot be reconciled into supplier balances or a complete cost ledger. Phase 2 does not add further unlinked stock.
8. **Date defaults are session-bound.** The Dhaka date is computed once when the page loads. An open tab does not automatically roll to the next business date at midnight.
9. **Settings are previews.** Role preview buttons work. Manager assignments, company/branch editing, VAT/receipt/printer/account/financial-year/threshold settings and audit controls remain pending.
10. **Marketing is a copy-only interaction.** The offer modal does not select consented recipients, create a WhatsApp share, send SMS or maintain delivery history.

## Tests and usability verification

### Historical Phase 0 tests

Phase 0 reran six workspace harnesses against its original baseline. These are historical results, including the initial-stock behavior superseded in Phase 2. Current reproducible tests are listed below.

| Check | Result | Coverage and limit |
| --- | --- | --- |
| `node --check app.js` and `node --check v11.js` | PASS | Both application scripts parse. |
| `test-v12-regression.cjs` | PASS | All screens, branch persistence, Manager scope, dataset reconciliation, scan errors/repeats/limits, discount checkout, receipt, expense/receiving entries, category actions, labels, CSV and mobile POS. |
| `v12-test-extra.cjs` | PASS | Transfer dispatch/receive, keyboard HID stream outside editable fields, month changes, CSV branch scope and Code 128 start/stop encoding. |
| `v12-test-expenses.cjs` | PASS | Each expense belongs to a branch, amounts retained, Combined summation, CSV totals and Manager isolation. |
| `test-v12.cjs` | PASS | Owner/Manager/mobile creation, inline categories, multiple variants, auto/manual SKU uniqueness, initial stock, image/description, save actions, labels, historical SKU edits, brand/CSV and sticky header. |
| `test-v12-isolation.cjs` | PASS | Same SKU at two branches with independent stock, category rename/reorder stability, duplicate combinations and creation from filtered inventory. |
| `test-palette.cjs` | PASS | Palette tokens, all screen routes, charts, forms, barcode-cart smoke test and responsive rendering. |
| Additional audit probes | PASS as observations | Captured the reproducible gaps above, including Save stock creation, missing receipt fields, export mismatch, Manager financial access and unsaved-draft loss. Their observed behavior fails the corresponding future acceptance requirements. |
| Live assets | PASS | HTTP 200 for the live page, scripts, CSS and barcode library. JavaScript/CSS/library bytes matched the inspected baseline. |
| Phase 0 repository scope | Documentation only | Preserved in its audit commit. Phase 1 changes are listed above. |

### Phase 1 automated results

The original Phase 1 suite contained **11 tests**. These remain in the current suite, with product-save and receiving assertions updated for Phase 2 semantics.

- Four viewport cases cover 1440×1000, 1024×768, 390×844 and 360×800. All working routes and contextual tabs open without page overflow or browser exceptions. The mobile drawer supports keyboard dismissal and restores focus.
- Owner branch/date filters, Combined reconciliation and financial, expense and contact CSVs match their selected scope.
- Manager routes and exports are checked through both visible controls and attempted direct shell calls. Assigned-branch scope is restored. Operational forms and labels remain accessible.
- Dirty drafts, confirmation focus, Tab/Shift+Tab, Escape, overlay dismissal, focus restoration and navigation protection pass.
- Barcode repeat/unknown/quantity-limit behavior, typing in checkout fields, scope-change cart confirmation, discount checkout and receipt print media pass.
- Existing product variations, Manager zero-stock creation, receiving preparation, transfer receipt, expense isolation and barcode print media pass.
- Central configuration checks and text contrast checks pass. Tests use the existing sample finance model and preserve its baseline quantities.

Run `npm ci`, `npx playwright install chromium` and `npm test`. `CHROMIUM_PATH` can select an installed browser. The test server starts automatically under a project subpath. No application build step is required. Physical hardware and production security remain outside these browser checks.

### Phase 2 automated results

`npm test` runs **27 tests** in Chromium through the native Node test runner. The 11 retained regression tests and 16 Phase 2 tests cover:

- Single/multiple variant creation, per-variant prices, automatic/manual SKU collisions, prior aliases, photos, inline taxonomy and all save actions.
- Zero stock, unchanged movements/purchases/ledger after saves, imports and receiving preparations, including invalid target/quantity handling.
- Stable IDs/barcodes, existing carrying cost and historical report snapshots after editing. Mixed availability remains independent when editing a style or adding combinations.
- Atomic bulk validation and change preview, shared-category integrity, safe deletion/reserved identities, category/subcategory edit/archive/reorder.
- Manager creation, availability and CSV import within the assigned branch. Scoped CSV exports and existing branch stock reconciliation are checked.
- CSV preview with no mutation, quoted multiline text, malformed columns/rows, duplicate SKU/barcode/size-color combinations, invalid taxonomy/prices and all-or-nothing import.
- Individual/reprint/bulk labels, optional price, dimensions, quantity limits and print media, plus retained receipt PDF/media checks.
- Product status in POS, zero-stock scan errors, HID-style repeated scans, typing safety, F2 focus, cart limits, discount checkout and receipt printing.
- Catalog tabs, modal drafts and previews at 1440×1000, 1024×768, 390×844 and 360×800, with no page-wide overflow or browser exceptions.

Test commands and CSV conventions are in README. Physical scanners/printers and production integrity remain outside the browser test scope.

### Desktop and mobile

At **1440×1000**, **1024×768**, **390×844** and **360×800**, all twelve navigation entries opened, product entry was usable and no page-wide horizontal overflow or JavaScript page errors occurred. Tables/charts use their internal horizontal scrolling. Separate existing tests exercised mobile product creation and POS barcode entry.

These checks establish the tested demo paths. They do not establish a full accessibility audit, large-dataset performance, every browser/device, persistent data safety or later-phase acceptance. Physical USB scanners, receipt printers and label printers were unavailable. Keyboard simulation, SVG encoding, browser print media and PDF label output were exercised by existing tests. Actual hardware acceptance remains pending.

### Financial regression scope

The harnesses reconciled Combined revenue, profit, discounts, refunds, invoice counts and sold units to the sum of both branches. Expense totals reconciled by branch. Opening quantities plus movements less sample net sold units reconciled to current variant stock. Checkout line rounding matched the invoice total. Repeated barcode scans respected available branch quantity, and checkout updated stock once in the exercised flow.

These tests verify the current simplified sample model. Average-cost calculations, original-invoice returns, VAT, funds, dues and general accounting reconciliation remain unimplemented.

## GitHub Pages and publication

- Repository default working branch is `main`.
- Pages configuration is **Deploy from a branch → main → /(root)**. GitHub API reports `build_type: legacy`.
- GitHub's managed `pages build and deployment` run builds with Jekyll and publishes the static files. No custom `.github/workflows/pages.yml` is tracked.
- The inspected baseline build succeeded for `3bbf38f42a2d0a23b1bf78424ff885e047c9377e`, run `45156494426`.
- GitHub authenticated as `swapnilmahfuz`. The selected ChatGPT/Codex App installation reported contents, actions and workflows write permissions.
- Authorized publishing uses the previously successful command `git -c credential.helper= -c 'credential.helper=!gh auth git-credential' push origin main`. Credential values are kept out of output.
- Phase 0 published its documentation commit. Phase 1 published its shell/configuration at `dbc69b1cea72b9f6e38f143395bb75b9a93c6e71`. Phase 2 uses the same branch-based Pages configuration. The Phase 2 completion response records the final commit, managed build result and live-asset comparison.

## Phase boundary and decisions for subsequent work

Phase 0 established the baseline. Phase 1 completed the app shell. Phase 2 completes the authorized product/catalog scope and the receiving preparation hook. Existing later-phase sample building blocks remain available.

The master document already resolves the important business rules for later implementation. Product Save is now catalog-only. Phase 3 must link receiving to supplier purchases and use per-branch moving weighted averages. Expenses remain wholly branch-owned. VAT separation belongs to the scheduled tax workflow.

Approval to execute Phase 3 is the next required instruction. Tax rates/statutory formats, optional sales-representative applicability and production hosting/providers/sign-off remain business decisions for their scheduled phases.

Phase 3 was subsequently authorized and delivered as documented above.
