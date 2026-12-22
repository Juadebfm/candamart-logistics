# Cadna Mart Logistics development checklist

Work through the eight phases in order. Start with the first unchecked item. If an item needs a business or architecture decision, record the question beside it and continue with independent work.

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
- [ ] 2.4b Check layout and keyboard navigation across screen sizes.
  - 2026-12-22 — The user asked to skip further live layout checks. A pass before the navigation changes found horizontal overflow; the current layout remains unverified.

## 3. Define logistics rules and data relationships

- [ ] 3.1 Confirm how orders, shipments, delivery plans, pickups, routes, dispatches and returns relate to one another.
- [ ] 3.2 Agree on allowed status changes, approval steps and who can perform each action.
- [ ] 3.3 Confirm weight verification, vehicle capacity, driver eligibility, scheduling and service zone rules.
- [ ] 3.4 Confirm how pricing, discounts, subsidies, operating costs and margins are calculated.
- [ ] 3.5 Document the agreed identifiers, units, dates and time zones used across screens and API records.

## 4. Establish authentication and authorization

- [ ] 4.1 Connect invitations, account setup, sign-in and password recovery to the agreed authentication service.
- [ ] 4.2 Replace simulated MFA enrollment, verification and recovery codes with the agreed authentication flow.
- [ ] 4.3 Handle session restoration, expiry, revocation and sign-out consistently.
- [ ] 4.4 Protect routes and enforce permissions on the server for restricted actions, evidence access and exports.

## 5. Connect APIs and persistent data

- [ ] 5.1 Confirm available API contracts and document any missing operations with the backend team or project owner.
- [ ] 5.2 Establish shared request handling for authentication, validation errors, loading, empty results and failures.
- [ ] 5.3 Replace sample records with persisted data. Open detail screens using the selected record's identifier.
- [ ] 5.4 Replace simulated saves and success messages with confirmed results. Verify changes survive navigation and reloads.

## 6. Integrate the order-to-delivery lifecycle

- [ ] 6.1 Carry selected orders and verified product weights into shipment planning.
- [ ] 6.2 Connect strategy comparison, consolidation, plan review and approval.
- [ ] 6.3 Carry approved plans into pickup scheduling, collection and route planning.
- [ ] 6.4 Connect driver and vehicle availability, capacity checks, assignment and dispatch.
- [ ] 6.5 Update shipment status through delivery and retain authorized proof of delivery.
- [ ] 6.6 Connect failed pickups, delivery exceptions, rescheduling and returns to the original records.

## 7. Integrate pricing, tracking, analytics and notifications

- [ ] 7.1 Connect zones and pricing rules to the quote simulator. Apply the agreed treatment of stops, service level, vehicle type and handling requirements.
- [ ] 7.2 Correct the fixed margin result in [DeliveryQuoteSimulator](src/pages/DeliveryQuoteSimulator.tsx) and reconcile sample quotes against the agreed calculation.
- [ ] 7.3 Connect tracking and ETA updates to actual shipment events. Show when location data is stale or unavailable.
- [ ] 7.4 Derive dashboard metrics, analytics and downloadable reports from the same filtered records.
- [ ] 7.5 Connect operational events to notifications, read status, preferences and quiet hours.
- [ ] 7.6 Connect integration health, settings changes and audit history to confirmed service responses.

## 8. Validate workflows and production readiness

- [ ] 8.1 Verify type checking, linting and the production build. Document the commands in [README.md](README.md).
- [ ] 8.2 Cover capacity, pricing, scheduling, permissions and status changes with regression tests.
- [ ] 8.3 Walk through a complete delivery, a failed delivery and a return. Confirm the same records and statuses appear across screens.
- [ ] 8.4 Verify restricted access, expired sessions, failed requests and retries, including attempts to submit the same action twice.
- [ ] 8.5 Review responsive layouts, accessibility, initial loading performance and remaining demo controls.
- [ ] 8.6 Document project setup, required configuration, deployment and rollback steps. Record outstanding release issues.
