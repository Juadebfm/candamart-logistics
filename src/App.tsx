import { lazy, Suspense } from 'react';
import AppNavigation from './components/AppNavigation';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
const DesignSystemApplicationShell = lazy(() => import('./pages/DesignSystemApplicationShell'));
const OperationsOverview = lazy(() => import('./pages/OperationsOverview'));
const LogisticsOverview = lazy(() => import('./pages/LogisticsOverview'));
const OrdersShipments = lazy(() => import('./pages/OrdersShipments'));
const ShipmentRecord = lazy(() => import('./pages/ShipmentRecord'));
const WeightCatalogue = lazy(() => import('./pages/WeightCatalogue'));
const MyAccount = lazy(() => import('./pages/MyAccount'));
const ProductWeightDetails = lazy(() => import('./pages/ProductWeightDetails'));
const SessionExpired = lazy(() => import('./pages/SessionExpired'));
const ShippingWeightCalculator = lazy(() => import('./pages/ShippingWeightCalculator'));
const AccessDenied = lazy(() => import('./pages/AccessDenied'));
const WeightVerificationQueue = lazy(() => import('./pages/WeightVerificationQueue'));
const ResetLinkNoLongerValid = lazy(() => import('./pages/ResetLinkNoLongerValid'));
const DeliveryPlanningWorkspace = lazy(() => import('./pages/DeliveryPlanningWorkspace'));
const DeliveryStrategyComparison = lazy(() => import('./pages/DeliveryStrategyComparison'));
const ConsolidatedShipmentBuilder = lazy(() => import('./pages/ConsolidatedShipmentBuilder'));
const DeliveryPlanDetails = lazy(() => import('./pages/DeliveryPlanDetails'));
const PickupOverview = lazy(() => import('./pages/PickupOverview'));
const PickupScheduling = lazy(() => import('./pages/PickupScheduling'));
const PickupDetails = lazy(() => import('./pages/PickupDetails'));
const RoutePlanningWorkspace = lazy(() => import('./pages/RoutePlanningWorkspace'));
const RouteComparison = lazy(() => import('./pages/RouteComparison'));
const RouteDetails = lazy(() => import('./pages/RouteDetails'));
const DispatchBoard = lazy(() => import('./pages/DispatchBoard'));
const DriverAndVehicleAssignment = lazy(() => import('./pages/DriverAndVehicleAssignment'));
const DispatchDetails = lazy(() => import('./pages/DispatchDetails'));
const LiveTrackingMap = lazy(() => import('./pages/LiveTrackingMap'));
const ShipmentTrackingDetails = lazy(() => import('./pages/ShipmentTrackingDetails'));
const ProofOfDelivery = lazy(() => import('./pages/ProofOfDelivery'));
const DriverDirectory = lazy(() => import('./pages/DriverDirectory'));
const ExceptionManagement = lazy(() => import('./pages/ExceptionManagement'));
const DriverProfile = lazy(() => import('./pages/DriverProfile'));
const ExceptionDetails = lazy(() => import('./pages/ExceptionDetails'));
const VehicleDirectory = lazy(() => import('./pages/VehicleDirectory'));
const ReturnsManagement = lazy(() => import('./pages/ReturnsManagement'));
const VehicleDetails = lazy(() => import('./pages/VehicleDetails'));
const ReturnDetails = lazy(() => import('./pages/ReturnDetails'));
const CapacityPlanning = lazy(() => import('./pages/CapacityPlanning'));
const AnalyticsOverview = lazy(() => import('./pages/AnalyticsOverview'));
const ZoneManagement = lazy(() => import('./pages/ZoneManagement'));
const ConsolidationAnalytics = lazy(() => import('./pages/ConsolidationAnalytics'));
const CreateOrEditZone = lazy(() => import('./pages/CreateOrEditZone'));
const FinancialLogisticsAnalytics = lazy(() => import('./pages/FinancialLogisticsAnalytics'));
const PricingRules = lazy(() => import('./pages/PricingRules'));
const NotificationCentre = lazy(() => import('./pages/NotificationCentre'));
const PricingRuleEditor = lazy(() => import('./pages/PricingRuleEditor'));
const NotificationDetails = lazy(() => import('./pages/NotificationDetails'));
const DeliveryQuoteSimulator = lazy(() => import('./pages/DeliveryQuoteSimulator'));
const LogisticsSettings = lazy(() => import('./pages/LogisticsSettings'));
const NotificationPreferences = lazy(() => import('./pages/NotificationPreferences'));
const IntegrationsAuditLogs = lazy(() => import('./pages/IntegrationsAuditLogs'));
const RolesPermissions = lazy(() => import('./pages/RolesPermissions'));
import Login from './pages/Login';
const AcceptInvitation = lazy(() => import('./pages/AcceptInvitation'));
const AccountSetup = lazy(() => import('./pages/AccountSetup'));
const MFASetup = lazy(() => import('./pages/MFASetup'));
const MFAVerification = lazy(() => import('./pages/MFAVerification'));
const RecoveryCodes = lazy(() => import('./pages/RecoveryCodes'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));
const CheckYourEmail = lazy(() => import('./pages/CheckYourEmail'));
const ResetPassword = lazy(() => import('./pages/ResetPassword'));
const PasswordResetSuccessful = lazy(() => import('./pages/PasswordResetSuccessful'));

export default function App() {
  return (
    <BrowserRouter>
      <AppNavigation />
      <Suspense fallback={<main role="status" className="p-8 text-sm text-muted-foreground">Loading page…</main>}>
      <Routes>
        <Route path="/design-system-&-application-shell" element={<DesignSystemApplicationShell />} />
        <Route path="/operations-overview" element={<OperationsOverview />} />
        <Route path="/logistics-overview" element={<LogisticsOverview />} />
        <Route path="/orders-&-shipments" element={<OrdersShipments />} />
        <Route path="/shipment-record" element={<ShipmentRecord />} />
        <Route path="/weight-catalogue" element={<WeightCatalogue />} />
        <Route path="/my-account" element={<MyAccount />} />
        <Route path="/product-weight-details" element={<ProductWeightDetails />} />
        <Route path="/session-expired" element={<SessionExpired />} />
        <Route path="/shipping-weight-calculator" element={<ShippingWeightCalculator />} />
        <Route path="/access-denied" element={<AccessDenied />} />
        <Route path="/weight-verification-queue" element={<WeightVerificationQueue />} />
        <Route path="/reset-link-no-longer-valid" element={<ResetLinkNoLongerValid />} />
        <Route path="/delivery-planning-workspace" element={<DeliveryPlanningWorkspace />} />
        <Route path="/delivery-strategy-comparison" element={<DeliveryStrategyComparison />} />
        <Route path="/consolidated-shipment-builder" element={<ConsolidatedShipmentBuilder />} />
        <Route path="/delivery-plan-details" element={<DeliveryPlanDetails />} />
        <Route path="/pickup-overview" element={<PickupOverview />} />
        <Route path="/pickup-scheduling" element={<PickupScheduling />} />
        <Route path="/pickup-details" element={<PickupDetails />} />
        <Route path="/route-planning-workspace" element={<RoutePlanningWorkspace />} />
        <Route path="/route-comparison" element={<RouteComparison />} />
        <Route path="/route-details" element={<RouteDetails />} />
        <Route path="/dispatch-board" element={<DispatchBoard />} />
        <Route path="/driver-and-vehicle-assignment" element={<DriverAndVehicleAssignment />} />
        <Route path="/dispatch-details" element={<DispatchDetails />} />
        <Route path="/live-tracking-map" element={<LiveTrackingMap />} />
        <Route path="/shipment-tracking-details" element={<ShipmentTrackingDetails />} />
        <Route path="/proof-of-delivery" element={<ProofOfDelivery />} />
        <Route path="/driver-directory" element={<DriverDirectory />} />
        <Route path="/exception-management" element={<ExceptionManagement />} />
        <Route path="/driver-profile" element={<DriverProfile />} />
        <Route path="/exception-details" element={<ExceptionDetails />} />
        <Route path="/vehicle-directory" element={<VehicleDirectory />} />
        <Route path="/returns-management" element={<ReturnsManagement />} />
        <Route path="/vehicle-details" element={<VehicleDetails />} />
        <Route path="/return-details" element={<ReturnDetails />} />
        <Route path="/capacity-planning" element={<CapacityPlanning />} />
        <Route path="/analytics-overview" element={<AnalyticsOverview />} />
        <Route path="/zone-management" element={<ZoneManagement />} />
        <Route path="/consolidation-analytics" element={<ConsolidationAnalytics />} />
        <Route path="/create-or-edit-zone" element={<CreateOrEditZone />} />
        <Route path="/financial-logistics-analytics" element={<FinancialLogisticsAnalytics />} />
        <Route path="/pricing-rules" element={<PricingRules />} />
        <Route path="/notification-centre" element={<NotificationCentre />} />
        <Route path="/pricing-rule-editor" element={<PricingRuleEditor />} />
        <Route path="/notification-details" element={<NotificationDetails />} />
        <Route path="/delivery-quote-simulator" element={<DeliveryQuoteSimulator />} />
        <Route path="/logistics-settings" element={<LogisticsSettings />} />
        <Route path="/notification-preferences" element={<NotificationPreferences />} />
        <Route path="/integrations-&-audit-logs" element={<IntegrationsAuditLogs />} />
        <Route path="/roles-&-permissions" element={<RolesPermissions />} />
        <Route path="/login" element={<Login />} />
        <Route path="/accept-invitation" element={<AcceptInvitation />} />
        <Route path="/account-setup" element={<AccountSetup />} />
        <Route path="/mfa-setup" element={<MFASetup />} />
        <Route path="/mfa-verification" element={<MFAVerification />} />
        <Route path="/recovery-codes" element={<RecoveryCodes />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/check-your-email" element={<CheckYourEmail />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/password-reset-successful" element={<PasswordResetSuccessful />} />
        <Route path="/" element={<Login />} />
      </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
