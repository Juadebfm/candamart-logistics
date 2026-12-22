import AppNavigation from './components/AppNavigation';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import DesignSystemApplicationShell from './pages/DesignSystemApplicationShell';
import OperationsOverview from './pages/OperationsOverview';
import LogisticsOverview from './pages/LogisticsOverview';
import OrdersShipments from './pages/OrdersShipments';
import ShipmentRecord from './pages/ShipmentRecord';
import WeightCatalogue from './pages/WeightCatalogue';
import MyAccount from './pages/MyAccount';
import ProductWeightDetails from './pages/ProductWeightDetails';
import SessionExpired from './pages/SessionExpired';
import ShippingWeightCalculator from './pages/ShippingWeightCalculator';
import AccessDenied from './pages/AccessDenied';
import WeightVerificationQueue from './pages/WeightVerificationQueue';
import ResetLinkNoLongerValid from './pages/ResetLinkNoLongerValid';
import DeliveryPlanningWorkspace from './pages/DeliveryPlanningWorkspace';
import DeliveryStrategyComparison from './pages/DeliveryStrategyComparison';
import ConsolidatedShipmentBuilder from './pages/ConsolidatedShipmentBuilder';
import DeliveryPlanDetails from './pages/DeliveryPlanDetails';
import PickupOverview from './pages/PickupOverview';
import PickupScheduling from './pages/PickupScheduling';
import PickupDetails from './pages/PickupDetails';
import RoutePlanningWorkspace from './pages/RoutePlanningWorkspace';
import RouteComparison from './pages/RouteComparison';
import RouteDetails from './pages/RouteDetails';
import DispatchBoard from './pages/DispatchBoard';
import DriverAndVehicleAssignment from './pages/DriverAndVehicleAssignment';
import DispatchDetails from './pages/DispatchDetails';
import LiveTrackingMap from './pages/LiveTrackingMap';
import ShipmentTrackingDetails from './pages/ShipmentTrackingDetails';
import ProofOfDelivery from './pages/ProofOfDelivery';
import DriverDirectory from './pages/DriverDirectory';
import ExceptionManagement from './pages/ExceptionManagement';
import DriverProfile from './pages/DriverProfile';
import ExceptionDetails from './pages/ExceptionDetails';
import VehicleDirectory from './pages/VehicleDirectory';
import ReturnsManagement from './pages/ReturnsManagement';
import VehicleDetails from './pages/VehicleDetails';
import ReturnDetails from './pages/ReturnDetails';
import CapacityPlanning from './pages/CapacityPlanning';
import AnalyticsOverview from './pages/AnalyticsOverview';
import ZoneManagement from './pages/ZoneManagement';
import ConsolidationAnalytics from './pages/ConsolidationAnalytics';
import CreateOrEditZone from './pages/CreateOrEditZone';
import FinancialLogisticsAnalytics from './pages/FinancialLogisticsAnalytics';
import PricingRules from './pages/PricingRules';
import NotificationCentre from './pages/NotificationCentre';
import PricingRuleEditor from './pages/PricingRuleEditor';
import NotificationDetails from './pages/NotificationDetails';
import DeliveryQuoteSimulator from './pages/DeliveryQuoteSimulator';
import LogisticsSettings from './pages/LogisticsSettings';
import NotificationPreferences from './pages/NotificationPreferences';
import IntegrationsAuditLogs from './pages/IntegrationsAuditLogs';
import RolesPermissions from './pages/RolesPermissions';
import Login from './pages/Login';
import AcceptInvitation from './pages/AcceptInvitation';
import AccountSetup from './pages/AccountSetup';
import MFASetup from './pages/MFASetup';
import MFAVerification from './pages/MFAVerification';
import RecoveryCodes from './pages/RecoveryCodes';
import ForgotPassword from './pages/ForgotPassword';
import CheckYourEmail from './pages/CheckYourEmail';
import ResetPassword from './pages/ResetPassword';
import PasswordResetSuccessful from './pages/PasswordResetSuccessful';

export default function App() {
  return (
    <BrowserRouter>
      <AppNavigation />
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
    </BrowserRouter>
  );
}
