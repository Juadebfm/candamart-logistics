# Cadna Mart Logistics development checklist

Work through the five frontend phases in order. Start with the first unchecked item. If an item needs a business or architecture decision, record the question beside it and continue with independent work. Backend API integration is deferred until its contract is ready.

Mark an item `[x]` once it is complete and verified. Add a short dated note beneath it describing what changed and how it was verified. Leave partial work unchecked. The initial code review identified the work below.

## 1. Resolve TypeScript errors and logic defects

- [x] 1.1 Fix the Chart.js type imports in [OperationsOverview](src/pages/OperationsOverview.tsx) and [AnalyticsOverview](src/pages/AnalyticsOverview.tsx).
  - 2026-12-21 — Marked `ChartData` and `ChartOptions` as type-only imports. Running `tsc --project tsconfig.app.json --noEmit` confirmed all three TS1484 errors were resolved.
- [x] 1.2 Correct the JSX attributes in [AccountSetup](src/pages/AccountSetup.tsx) and [LogisticsOverview](src/pages/LogisticsOverview.tsx).
  - 2026-12-21 — Corrected `readOnly` and `className`. The application type check no longer reports either JSX attribute error.
- [x] 1.3 Resolve the missing route capacity property in [PickupScheduling](src/pages/PickupScheduling.tsx) and the invalid vehicle status comparison in [DriverAndVehicleAssignment](src/pages/DriverAndVehicleAssignment.tsx).
  - 2026-12-21 — Displayed route weight and volume and applied the existing Eligible filter criteria during review. TypeScript now reports only unused declarations.
- [x] 1.4 Resolve unused declarations and confirm the application passes TypeScript checking.
  - 2026-12-21 — Removed unused declarations and redundant props. `tsc --project tsconfig.app.json --noEmit` passed with zero errors.
- [x] 1.5 Compare volume with volume capacity in [ConsolidatedShipmentBuilder](src/pages/ConsolidatedShipmentBuilder.tsx). Verify that the utilization display and plan checks agree.
  - 2026-12-21 — The check and utilization display now use cubic metres. Traced the default orders through both calculations — 1.3 m³ of 10 m³ gives 13% and Within limit.
- [x] 1.6 Prevent confirmation of unsuitable assignments and overloaded vehicles in [DriverAndVehicleAssignment](src/pages/DriverAndVehicleAssignment.tsx) and [CapacityPlanning](src/pages/CapacityPlanning.tsx).
  - 2026-12-21 — Verified in source that both confirmation buttons and handlers enforce eligibility or capacity. Changing resources clears confirmation, and the capacity summary flags overloads.
- [x] 1.7 Make Today, previous week and next week display the correct dates in [PickupScheduling](src/pages/PickupScheduling.tsx).
  - 2026-12-21 — Replaced fixed calendar columns with a Monday to Sunday week and full date keys. Traced date navigation, Lagos Today and record filtering in source. TypeScript passed.
- [x] 1.8 Preserve the assigned route when moving a pickup between days in the weekly calendar.
  - 2026-12-21 — Traced both drop handlers. Week view retains the pickup’s route. Day view passes the selected route explicitly.
- [x] 1.9 Reorder the intended stops when search filters are active in [RoutePlanningWorkspace](src/pages/RoutePlanningWorkspace.tsx). Keep each stop's identity intact when recalculating in [RouteDetails](src/pages/RouteDetails.tsx).
  - 2026-12-21 — Filtered moves now leave hidden stops in position. Verified that reordering preserves IDs so recalculation still targets Maryland. TypeScript passed.
- [x] 1.10 Keep scheduled maintenance separate from passed inspections in [VehicleDetails](src/pages/VehicleDetails.tsx).
  - 2026-12-21 — Checked the schedule handler and history display. New maintenance entries are Scheduled, and existing Passed and Completed records keep their original status.
- [x] 1.11 Preserve edits and the full product list when opening and clearing the review queue in [WeightCatalogue](src/pages/WeightCatalogue.tsx).
  - 2026-12-21 — The queue now filters current products. Checked that toggling or clearing filters resets pagination without replacing edits, and that TypeScript passes.
- [x] 1.12 Separate requesting approval from granting approval in [DeliveryPlanDetails](src/pages/DeliveryPlanDetails.tsx). Keep notes and status tied to the selected plan.
  - 2026-12-21 — Requests now move only the selected plan to Pending approval. Traced list, detail and note updates by ID, including a plan switch during submission. TypeScript passed.
- [x] 1.13 Make date filters apply to the displayed records in [DispatchBoard](src/pages/DispatchBoard.tsx), [OrdersShipments](src/pages/OrdersShipments.tsx) and [PickupOverview](src/pages/PickupOverview.tsx).
  - 2026-12-21 — Added illustrative dates and checked the filters against the sample records. Dispatch and pickup rows respect the Lagos calendar week. Shipment ranges include both endpoints. TypeScript passed.
- [x] 1.14 Match the read and unread confirmation messages to the new state in [NotificationDetails](src/pages/NotificationDetails.tsx).
  - 2026-12-21 — Checked both toggle directions. The message and read state use the same new value. The final application type check passed with zero errors.

## 2. Establish shared layouts, navigation and components

- [x] 2.1 Replace the page index in [App.tsx](src/App.tsx) with the agreed application navigation and entry route.
  - 2026-12-22 — The user selected Login for `/`. Replaced the 62-link page index with a compact router-based menu using the Design System sidebar groups; the Login demo's Dashboard action now opens Operations Overview. Confirmed all 17 primary links match routes in source; TypeScript and the production build passed. Live layout checking was skipped at the user's request.
- [x] 2.2a Share the sidebar across operational pages and connect its navigation to the router.
  - 2026-12-22 — Selected the Design System groups because they cover the operational, configuration, service and insight routes already present. Migrated 48 operational sidebars to one router-based component. Confirmed all 17 primary links match routes; TypeScript and the production build passed.
- [x] 2.2b Share the header and account menu across operational pages.
  - 2026-12-22 — The application header now supplies one account menu across operational routes. Migrated 47 page headers to a shared header component while retaining their page-specific actions, and removed 11 duplicate account controls. Checked the remaining operational header source for account menus; TypeScript and the production build passed.
- [x] 2.3 Consolidate repeated form controls, tables, filters, dialogs, status badges and notifications.
  - 2026-12-22 — Added shared input, select, textarea, table, badge, notification region and native dialog components; migrated repeated controls across the page set. Source search found no remaining raw input, select, textarea, table or dialog tags in pages. TypeScript and the production build passed.
- [x] 2.4a Centralize theme styles and remove conflicting page overrides.
  - 2026-12-22 — Moved shared tokens, colors, opacity variants and animations into [index.css](src/index.css) and [tailwind.config.js](tailwind.config.js). Source search found no page-injected styles or root overrides. TypeScript and the production build passed.
- [x] 2.4b Check layout and keyboard navigation across screen sizes.
  - 2026-12-22 — With the user's approval, checked Login, Operations Overview, Orders & Shipments and Weight Catalogue at 390, 768 and 1280 px in one focused browser pass: no page-wide overflow or runtime errors. Fixed a clipped mobile page toolbar and rechecked its screenshot. Keyboard Enter/Escape opened and closed the menu; the Create Dispatch dialog kept focus, closed on Escape and restored focus. This is representative coverage of the shared layout, not a pass over every route.

## 3. Define logistics rules and data relationships

- [x] 3.1 Confirm how orders, shipments, delivery plans, pickups, routes, dispatches and returns relate to one another.
  - 2026-12-23 — Agreed the [domain contract](docs/logistics-domain.md): one order per shipment, cross-order grouping in plans, and typed links through pickup, route, dispatch, return and exception. Corrected mixed exception references in the prototype. TypeScript check passed.
- [x] 3.2 Agree on allowed status changes, approval steps and who can perform each action.
  - 2026-12-23 — Agreed lifecycle and recovery transitions, separate approvers, actor roles, revision invalidation and audit/idempotency requirements in the [domain contract](docs/logistics-domain.md). Existing local shortcut handlers remain demo-only.
- [x] 3.3 Confirm weight verification, vehicle capacity, driver eligibility, scheduling and service zone rules.
  - 2026-12-23 — Agreed verified-weight/override gate, selected-vehicle kg and m³ fit, driver/vehicle availability, Lagos scheduling windows and conditional-zone approval in the [domain contract](docs/logistics-domain.md). Sample capacities and eligibility badges are explicitly non-authoritative.
- [x] 3.4 Confirm how pricing, discounts, subsidies, operating costs and margins are calculated.
  - 2026-12-23 — Agreed versioned tariff, calculation order, payer splits, kobo rounding and estimated/recorded margin in the [domain contract](docs/logistics-domain.md). Corrected subsidy add-back in the quote sample. The financial report now leaves monetary amounts unavailable where source records have no linked charges or costs. TypeScript and build passed.
- [x] 3.5 Document the intended identifiers, units, dates and time zones used across prototype screens.
  - 2026-12-23 — Documented typed IDs/display references, numeric units, integer NGN kobo, UTC event timestamps and Lagos schedule fields in the [domain contract](docs/logistics-domain.md).

## 4. Reconcile frontend pricing and reports

- [x] 4.1 Use shared illustrative zone and pricing-rule data in [DeliveryQuoteSimulator](src/pages/DeliveryQuoteSimulator.tsx). Apply the agreed treatment of stops, service level, vehicle type and handling requirements.
  - 2026-12-23 — Moved the existing zone/rule samples to [sampleCommercial](src/sampleCommercial.ts) for the zone, pricing and quote screens. The quote checks zone status, supported service and vehicle, rule match, stop count and handling flags; incomplete rules show a clear reason. TypeScript and build passed.
- [x] 4.2 Reconcile each illustrative quote and margin result in [DeliveryQuoteSimulator](src/pages/DeliveryQuoteSimulator.tsx) against the [domain calculation](docs/logistics-domain.md).
  - 2026-12-23 — Replaced independent display formulas with one [quote engine](src/quoteEngine.ts) using chargeable kg, component rounding in kobo, minimum before discounts, capped payer amounts and margin from the entered cost estimate. Five quote regression cases passed with `npm run test:quote`; TypeScript passed.
- [x] 4.3 Derive prototype dashboard metrics, analytics and client-side downloadable reports from the same filtered sample records.
  - 2026-12-23 — Extracted the existing [shipment fixtures](src/sampleShipments.ts) and added shared [filter, summary and CSV functions](src/reporting.ts). The operations and logistics overviews and all three analytics routes now use the [same filtered report](src/components/SharedSampleReport.tsx) for report cards, breakdowns, rows and CSV exports. The logistics quick-lookup table uses the same source fixtures; other operational demo widgets remain separate and are labelled as such. Financial amounts are unavailable because these shipment records have no linked charges or costs. TypeScript, production build, eight targeted quote/report tests and `git diff --check` passed. Live layout checking was skipped at the user's request.

## 5. Validate frontend readiness

- [x] 5.1 Verify type checking, linting and the production build. Document the commands in [README.md](README.md).
  - 2026-12-23 — Configured ESLint's TypeScript parser and corrected the conditional hooks in Logistics Settings. Added `npm run typecheck` and documented the commands in [README.md](README.md). TypeScript, lint and production build pass without errors or lint warnings. The initial bundle warning found here was resolved by the route splitting in 5.3.
- [x] 5.2 Cover frontend capacity, pricing, scheduling and local status-change logic with regression tests.
  - 2026-12-23 — Added shared load-fit, pickup rescheduling and plan approval functions used by the existing screens. Consolidated plan confirmation now blocks an empty or overloaded load. `npm test` passed all 12 cases across capacity, pricing, scheduling, local approval status and reporting; TypeScript and lint passed.
- [x] 5.3 Review responsive layouts, accessibility, initial loading performance and remaining demo controls.
  - 2026-12-23 — Completed the source-level [readiness review](docs/frontend-readiness.md). Made overview headers wrap at narrow widths, labelled their searches and notification buttons, fixed the Login input/button label structure, removed dead footer links and changed the document title. Lazy routes reduced the initial JS asset from 1,618.54 kB to 325.99 kB (373.44 to 102.63 kB gzip) in the production build. TypeScript, lint, 12 tests and build passed. Live layout, touch and full accessibility checks remain release issues because the user asked to skip the live pass.
- [x] 5.4 Document frontend setup, build, preview, hosting and rollback steps. Record outstanding UI release issues.
  - 2026-12-23 — Replaced the template [README](README.md) with local setup, verification, preview, static hosting and rollback instructions. Recorded remaining demo and validation issues in the [readiness review](docs/frontend-readiness.md). The local Vite preview returned HTTP 200 for `/`, `/operations-overview` and `/analytics-overview`; the built HTML uses root-relative assets. No production host or release pipeline is configured, so provider-specific deployment and rollback were documented but not executed.
