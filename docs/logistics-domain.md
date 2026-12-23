# Logistics domain contract (Phase 3)

**Decision date:** 2026-12-23. The project owner authorized choosing a coherent contract where prototype screens disagree. This is the product contract for implementation. The repository is a frontend prototype with local samples and no backend schema or API contract. Phase 5 must reconcile these fields and transitions with the backend before treating screen actions as persisted.

## 3.1 Records and relationships

| Record | Required relationship |
| --- | --- |
| Order | Customer purchase containing one or more order items. It may generate several shipments when fulfillment is split. |
| Shipment | Fulfillment and delivery unit for **one order** and one destination. It contains one or more of that order's item quantities. It never combines orders. |
| Delivery plan | Groups shipments, possibly from different orders, for coordinated collection and delivery. The [consolidation builder](../src/pages/ConsolidatedShipmentBuilder.tsx) creates a plan despite its title. A plan has revisions; route and quote proposals refer to a revision. A shipment has at most one active plan; re-planning retains history. |
| Pickup | Collection stop for a seller and window, linked to a plan and one or more shipments with package counts. A shipment may need several pickups when sellers differ. |
| Route | Ordered stops for one plan revision and one vehicle run. A plan can create several routes. Every stop has a stable ID and links to a pickup or delivery shipment. |
| Dispatch | Execution run for one approved route, retaining plan, route, driver and vehicle IDs. A replacement run may follow a closed/cancelled run; both remain in history. |
| Return | Request for specific delivered order-item quantities, linked to original item, shipment, delivery event and proof of delivery where present. Its reverse pickup and route are distinct records. Partial returns leave unrelated items alone. |
| Exception | Typed primary link to a shipment, pickup, route, dispatch or return, with optional related links. A dispatch/pickup/route reference must never be stored as a shipment ID. |

[Orders & Shipments](../src/pages/OrdersShipments.tsx) and [plan details](../src/pages/DeliveryPlanDetails.tsx) already pair each shipment with one order. [Exception Management](../src/pages/ExceptionManagement.tsx) previously mixed reference types under `shipmentId`. Phase 6 will carry all links through actual workflows.

## 3.2 Lifecycle, approvals and actors

Every transition must be server validated and recorded with actor, timestamp, prior state and reason. Repeated action keys must be idempotent. An actor cannot approve their own submitted plan or tariff change. Editing membership, stop order, weight, fit, destination or tariff after approval creates a new revision requiring approval. Delay and exception flags remain separate from the last valid lifecycle state.

| Record | Progression and recovery | Actor |
| --- | --- | --- |
| Plan | Draft → Optimized → Pending approval → Approved → Assigned → Dispatched. Pending approval can return to Draft with rejection reason. Approved can be superseded by a new Draft revision. | Route planner or logistics manager prepares/submits; a different logistics manager approves; dispatch officer or fleet manager assigns; dispatch officer starts dispatch after checks. |
| Shipment | Awaiting planning → Awaiting pickup → Ready for dispatch → In transit → Delivered. Pickup/delivery failure records an exception and may reschedule without pretending completion. Cancellation before dispatch requires a reason. Returns have a separate lifecycle. | Pickup coordinator records collection; dispatch officer starts run; assigned driver supplies delivery outcome; logistics manager or dispatch officer handles recovery. |
| Pickup | Ready → Scheduled → Assigned → Collected. Partial, Failed and Rescheduled are outcome events. A partial pickup leaves quantities open and cannot mark the shipment ready for dispatch. | Pickup coordinator schedules; dispatch officer assigns; driver records collection and evidence. |
| Route | Draft → Optimized → Pending approval → Approved → Dispatched → Completed. Reordering/recalculation after approval requires a new revision. | Route planner prepares; logistics manager approves; dispatch officer dispatches. |
| Dispatch | Ready for assignment → Assigned → Awaiting pickup → Collecting → Out for delivery → Completed. An exception pauses progression until resolution or rescheduling. | Dispatch officer controls run; fleet manager may assign resources; assigned driver records evidence; logistics manager resolves escalations. |
| Return | Authorization pending → Authorized → Pickup scheduled → Pickup completed → Reverse route → At inspection → Seller handover → Closed. Authorization can be Rejected with reason. Pickup failed/rescheduled are events leading back to scheduling. | Logistics manager authorizes; pickup coordinator schedules; driver records outcome; logistics manager closes inspection/handover. |

The [Roles & Permissions](../src/pages/RolesPermissions.tsx) matrix supplies the role list. Its gaps are settled as follows: logistics manager approves plans, routes, returns, weight overrides, active tariff versions and conditional zone exceptions; route planner prepares routes; pickup coordinator verifies routine weights and schedules; fleet manager verifies vehicles and may assign; dispatch officer executes. Read-only analyst cannot mutate. Phase 4 must enforce roles on the server and audit actions. Local shortcuts in the [return register](../src/pages/ReturnsManagement.tsx) and [route detail](../src/pages/RouteDetails.tsx) must become guarded service transitions in Phase 6.

## 3.3 Physical, capacity and scheduling rules

- Product catalog weights are estimates until verified. Chargeable weight is `max(packed physical kg, volumetric kg)`; volumetric kg is package cm³ divided by the active tariff's cm³/kg divisor. The [weight calculator](../src/pages/ShippingWeightCalculator.tsx) 5,000 divisor is a sample default, not a global carrier constant.
- Planning may use estimated weight. Assignment/dispatch requires verified package weight and dimensions, or a logistics manager override with reason and expiry. Rejected or measurement-requested cases do not count as verified. Recheck fit after override.
- Vehicle fit uses that vehicle's current certified payload kg and usable volume m³, minus existing run load. Both total kg and total m³ must fit. The sample 1,000 kg/6 m³ in [Capacity Planning](../src/pages/CapacityPlanning.tsx) and builder capacities are not fleet-wide limits. A safety reserve must come from vehicle configuration; absent configuration, none is invented.
- Driver eligibility requires active status, availability, required licence class, no overlapping assignment and shift coverage. Vehicle eligibility requires active/available status, valid inspection, no conflicting booking and sufficient capacity. The [assignment screen](../src/pages/DriverAndVehicleAssignment.tsx) `success` display flag is not a policy.
- Schedule windows use Lagos local time and must fit seller hours, pickup readiness, driver shift, route time and capacity. Rescheduling preserves record ID and adds an event; it does not drop the route association.
- Only active, serviceable zones are automatic. Conditional zones need logistics manager approval with reason before quote or assignment. A zone under review or not serviceable blocks automatic scheduling. Phase 6/7 must connect the [zone screen](../src/pages/ZoneManagement.tsx) to workflow checks.

## 3.4 Quote and margin contract

Binding quotes need an approved, versioned tariff for zone, service level, vehicle and effective time. The [Pricing Rules](../src/pages/PricingRules.tsx) sample supplies the base components; the [editor](../src/pages/PricingRuleEditor.tsx) adds optional stop fees, discounts, seller contribution and subsidy. Hard-coded simulator coefficients are never production tariffs.

1. `chargeableKg = max(packedKg, packageVolumeCm3 / activeDivisorCm3PerKg)`.
2. `rawCharge = baseFee + distanceKm × perKm + chargeableKg × perKg + pickupStopFees + oversized/handling fees when applicable`.
3. `tariffCharge = max(minimumCharge, rawCharge)`; the minimum applies before discounts.
4. Apply eligible scheduled and consolidation discounts, capped together at the tariff charge: `discountedCharge = tariffCharge - discounts`.
5. Apply approved seller contribution, then approved platform subsidy, each capped at the remaining amount: `customerFee = discountedCharge - sellerContribution - platformSubsidy` (never negative). The platform funds the subsidy. The three payers sum to `discountedCharge`.
6. `estimatedMargin = customerFee + sellerContribution - estimatedOperatingCost`, equivalent to `discountedCharge - platformSubsidy - estimatedOperatingCost`. Recorded margin uses recorded cost for the same completed cohort. Never mix estimated and recorded costs in one margin or add back subsidy.

Store tariff version, fee components, discount/subsidy approvals, payer amounts, cost provenance and quote time. Compute in integer kobo; round each calculated fee component once to the nearest kobo (half up), sum components, then apply caps. Format ₦ only at the UI edge. The [quote simulator](../src/pages/DeliveryQuoteSimulator.tsx) uses this calculation for illustrative quotes. The [financial report](../src/pages/FinancialLogisticsAnalytics.tsx) leaves monetary results unavailable because the current shipment samples have no linked charges or costs.

## 3.5 IDs, units and time

| Field | Contract |
| --- | --- |
| Identity | Every entity has an immutable opaque internal `id` and a unique, typed, human-readable `reference`. Foreign keys use internal IDs. Display references are never inferred from prefix; `#` is presentation only. Current `CM-LAG-2184`, `PLAN-24019`, `PU-LAG-4052`, `RT-LAG-1187`, `DSP-LAG-0412` and `RET-LAG-0316` are examples, not an agreed backend sequence. |
| Quantities | API numeric fields name units: `kg`, `m3`, `cm`, `cm3`, `km`. Keep measured precision; reject negative/non-finite values. Convert package dimensions to cm³ before divisor calculation. |
| Money | API money is integer Nigerian kobo and `currency: "NGN"`; 100 kobo = ₦1. Formatted strings are display only. |
| Instants | Exchange ISO 8601 UTC timestamps with `Z` for events, approvals, quotes and audit records. |
| Schedules | Store Lagos local date `YYYY-MM-DD`, time `HH:mm`, and `Africa/Lagos` zone for promised/scheduled windows; resolve to UTC instants for execution. The [operating-date helper](../src/operatingDate.ts) already uses this zone. Do not use browser local time for Lagos business dates. |
| Samples | Existing 2024/2025/2026 dates and mixed `ORD-`/`CM-` references are disconnected fixtures. They do not prove backend IDs or current records. Phase 5/6 must replace them with linked fixtures or persisted records and explicit display dates. |

This is the agreed **application contract** under the owner's direction to choose. Provider formats, exact tariff amounts, carrier divisors, vehicle configurations and any existing backend IDs remain unknown; Phase 5 must verify and map them before integration.
