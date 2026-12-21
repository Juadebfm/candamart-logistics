import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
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
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="flex items-center gap-1 px-4 h-12">
        <NavLink to="/design-system-&-application-shell" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Design System & Application Shell</NavLink>
        <NavLink to="/operations-overview" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Operations Overview</NavLink>
        <NavLink to="/logistics-overview" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Logistics Overview</NavLink>
        <NavLink to="/orders-&-shipments" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Orders & Shipments</NavLink>
        <NavLink to="/shipment-record" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Shipment Record</NavLink>
        <NavLink to="/weight-catalogue" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Weight Catalogue</NavLink>
        <NavLink to="/my-account" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>My Account</NavLink>
        <NavLink to="/product-weight-details" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Product Weight Details</NavLink>
        <NavLink to="/session-expired" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Session Expired</NavLink>
        <NavLink to="/shipping-weight-calculator" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Shipping Weight Calculator</NavLink>
        <NavLink to="/access-denied" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Access Denied</NavLink>
        <NavLink to="/weight-verification-queue" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Weight Verification Queue</NavLink>
        <NavLink to="/reset-link-no-longer-valid" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Reset Link No Longer Valid</NavLink>
        <NavLink to="/delivery-planning-workspace" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Delivery Planning Workspace</NavLink>
        <NavLink to="/delivery-strategy-comparison" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Delivery Strategy Comparison</NavLink>
        <NavLink to="/consolidated-shipment-builder" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Consolidated Shipment Builder</NavLink>
        <NavLink to="/delivery-plan-details" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Delivery Plan Details</NavLink>
        <NavLink to="/pickup-overview" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Pickup Overview</NavLink>
        <NavLink to="/pickup-scheduling" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Pickup Scheduling</NavLink>
        <NavLink to="/pickup-details" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Pickup Details</NavLink>
        <NavLink to="/route-planning-workspace" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Route Planning Workspace</NavLink>
        <NavLink to="/route-comparison" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Route Comparison</NavLink>
        <NavLink to="/route-details" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Route Details</NavLink>
        <NavLink to="/dispatch-board" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Dispatch Board</NavLink>
        <NavLink to="/driver-and-vehicle-assignment" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Driver and Vehicle Assignment</NavLink>
        <NavLink to="/dispatch-details" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Dispatch Details</NavLink>
        <NavLink to="/live-tracking-map" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Live Tracking Map</NavLink>
        <NavLink to="/shipment-tracking-details" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Shipment Tracking Details</NavLink>
        <NavLink to="/proof-of-delivery" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Proof of Delivery</NavLink>
        <NavLink to="/driver-directory" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Driver Directory</NavLink>
        <NavLink to="/exception-management" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Exception Management</NavLink>
        <NavLink to="/driver-profile" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Driver Profile</NavLink>
        <NavLink to="/exception-details" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Exception Details</NavLink>
        <NavLink to="/vehicle-directory" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Vehicle Directory</NavLink>
        <NavLink to="/returns-management" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Returns Management</NavLink>
        <NavLink to="/vehicle-details" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Vehicle Details</NavLink>
        <NavLink to="/return-details" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Return Details</NavLink>
        <NavLink to="/capacity-planning" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Capacity Planning</NavLink>
        <NavLink to="/analytics-overview" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Analytics Overview</NavLink>
        <NavLink to="/zone-management" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Zone Management</NavLink>
        <NavLink to="/consolidation-analytics" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Consolidation Analytics</NavLink>
        <NavLink to="/create-or-edit-zone" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Create or Edit Zone</NavLink>
        <NavLink to="/financial-logistics-analytics" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Financial Logistics Analytics</NavLink>
        <NavLink to="/pricing-rules" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Pricing Rules</NavLink>
        <NavLink to="/notification-centre" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Notification Centre</NavLink>
        <NavLink to="/pricing-rule-editor" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Pricing Rule Editor</NavLink>
        <NavLink to="/notification-details" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Notification Details</NavLink>
        <NavLink to="/delivery-quote-simulator" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Delivery Quote Simulator</NavLink>
        <NavLink to="/logistics-settings" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Logistics Settings</NavLink>
        <NavLink to="/notification-preferences" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Notification Preferences</NavLink>
        <NavLink to="/integrations-&-audit-logs" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Integrations & Audit Logs</NavLink>
        <NavLink to="/roles-&-permissions" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Roles & Permissions</NavLink>
        <NavLink to="/login" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Login</NavLink>
        <NavLink to="/accept-invitation" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Accept Invitation</NavLink>
        <NavLink to="/account-setup" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Account Setup</NavLink>
        <NavLink to="/mfa-setup" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>MFA Setup</NavLink>
        <NavLink to="/mfa-verification" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>MFA Verification</NavLink>
        <NavLink to="/recovery-codes" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Recovery Codes</NavLink>
        <NavLink to="/forgot-password" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Forgot Password</NavLink>
        <NavLink to="/check-your-email" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Check Your Email</NavLink>
        <NavLink to="/reset-password" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Reset Password</NavLink>
        <NavLink to="/password-reset-successful" className={({ isActive }) => isActive ? 'px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary' : 'px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground'}>Password Reset Successful</NavLink>
        </div>
      </nav>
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
        <Route path="/" element={<DesignSystemApplicationShell />} />
      </Routes>
    </BrowserRouter>
  );
}
