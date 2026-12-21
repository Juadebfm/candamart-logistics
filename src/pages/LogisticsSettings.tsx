import { Modal } from '../components/ui';
import { Input } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';

// --- TYPES & INTERFACES ---

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

interface HeaderProps {
  onViewAuditLog: () => void;
  onSaveChanges: () => void;
  isSaving: boolean;
}

interface AlertBannerProps {
  isVisible: boolean;
  onClose?: () => void;
}

interface SettingsCardProps {
  icon: string;
  title: string;
  description: string;
  metrics: { label: string; value: string | number; isStatus?: boolean }[];
  buttonText: string;
  onConfigure: () => void;
  accentIcon?: boolean;
}

interface ReleaseControlCardProps {
  pendingCount: number;
  onReview: () => void;
}

interface ConfigurationModalProps {
  isOpen: boolean;
  category: string | null;
  onClose: () => void;
  serviceLevels: typeof initialServiceLevels;
  planningSettings: typeof initialPlanningSettings;
  capacityRules: typeof initialCapacityRules;
  specialHandlingRules: typeof initialSpecialHandlingRules;
  onSaveServiceLevels: (data: typeof initialServiceLevels) => void;
  onSavePlanningSettings: (data: typeof initialPlanningSettings) => void;
  onSaveCapacityRules: (data: typeof initialCapacityRules) => void;
  onSaveSpecialHandlingRules: (data: typeof initialSpecialHandlingRules) => void;
}

// --- INITIAL STATES ---

const initialServiceLevels = {
  standardDelivery: '1–2 business days',
  operatingHours: '08:00–18:00 WAT',
  defaultPickupWindow: '2 hours',
};

const initialPlanningSettings = {
  maxPickupStops: 6,
  consolidationWindow: 90,
  trafficDataRefresh: 15,
};

const initialCapacityRules = {
  payloadTolerance: 0,
  weightRecheckLimit: 30,
  dimensionalFitRequired: true,
};

const initialSpecialHandlingRules = {
  fragileEvidenceRequired: true,
  heavyLiftAssistLimit: 50,
  hazardousCargoRestricted: true,
};

const initialMapProviderConfig = {
  providerStatus: 'Connected',
  apiCredentialMasked: '••••••••••72F9',
  staleLocationAlertMinutes: 15,
};

// --- SUB-COMPONENTS ---

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const navItems = [
    { name: 'Notifications', icon: 'lucide:bell' },
    { name: 'Logistics settings', icon: 'lucide:settings' },
    { name: 'Notification preferences', icon: 'lucide:mail' },
    { name: 'Integrations & audit', icon: 'lucide:layers' },
    { name: 'Roles & permissions', icon: 'lucide:shield' },
  ];

  return (
    <aside className="w-64 shrink-0 border-r border-border bg-card p-4 flex flex-col min-h-screen">
      <div className="flex items-center gap-3 px-2 mb-7">
        <div className="h-10 w-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-heading font-bold">
          C
        </div>
        <div>
          <p className="font-heading font-bold text-foreground">CADNA MART</p>
          <p className="text-xs text-muted-foreground">Logistics Portal</p>
        </div>
      </div>
      <nav className="space-y-1 text-sm">
        {navItems.map((item) => {
          const isActive = activeTab === item.name;
          return (
            <button
              key={item.name}
              onClick={() => onTabChange(item.name)}
              className={`w-full min-h-11 rounded-lg px-3 flex items-center gap-3 font-medium transition-colors text-left ${
                isActive
                  ? 'bg-secondary text-secondary-foreground font-semibold'
                  : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
              }`}
            >
              <Icon icon={item.icon} className="w-4 h-4" />
              {item.name}
            </button>
          );
        })}
      </nav>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({ onViewAuditLog, onSaveChanges, isSaving }) => {
  return (
    <header className="flex items-start justify-between mb-7">
      <div>
        <p className="text-sm text-muted-foreground">Configuration / Logistics</p>
        <h1 className="mt-1 text-2xl font-heading font-bold text-foreground">Logistics Settings</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Controlled operating defaults for Lagos delivery planning, pickup execution and handling safeguards.
        </p>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onViewAuditLog}
          className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold text-foreground hover:bg-muted/50 transition-colors"
        >
          View audit log
        </button>
        <button
          onClick={onSaveChanges}
          disabled={isSaving}
          className="min-h-11 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2 disabled:opacity-50"
        >
          {isSaving && <Icon icon="lucide:loader-2" className="animate-spin w-4 h-4" />}
          {isSaving ? 'Saving...' : 'Save changes'}
        </button>
      </div>
    </header>
  );
};

const AlertBanner: React.FC<AlertBannerProps> = ({ isVisible }) => {
  if (!isVisible) return null;
  return (
    <div className="rounded-xl bg-accent p-4 flex gap-3 mb-6 border border-pink-200">
      <Icon icon="lucide:shield-alert" className="text-destructive text-xl shrink-0 mt-0.5" />
      <p className="text-sm text-accent-foreground">
        <span className="font-semibold">Sensitive changes are staged.</span> Saving creates a configuration draft; operational release requires an authorized Logistics Manager approval and a recorded audit reason.
      </p>
    </div>
  );
};

const SettingsCard: React.FC<SettingsCardProps> = ({
  icon,
  title,
  description,
  metrics,
  buttonText,
  onConfigure,
  accentIcon = false,
}) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
      <div>
        <div
          className={`h-10 w-10 rounded-lg flex items-center justify-center ${
            accentIcon ? 'bg-accent text-destructive' : 'bg-secondary text-primary'
          }`}
        >
          <Icon icon={icon} className="w-5 h-5" />
        </div>
        <h2 className="mt-4 text-lg font-heading font-semibold text-foreground">{title}</h2>
        <p className="mt-2 text-sm text-muted-foreground min-h-[40px]">{description}</p>
        <div className="mt-5 space-y-3 text-sm border-t border-border/50 pt-4">
          {metrics.map((metric, idx) => (
            <div key={idx} className="flex justify-between items-center">
              <span className="text-muted-foreground">{metric.label}</span>
              <span
                className={`font-semibold ${
                  metric.isStatus ? 'text-tertiary font-bold' : 'text-foreground'
                }`}
              >
                {metric.value}
              </span>
            </div>
          ))}
        </div>
      </div>
      <button
        onClick={onConfigure}
        className="mt-5 min-h-11 w-full rounded-lg border border-border text-sm font-semibold text-foreground hover:bg-muted/50 transition-colors"
      >
        {buttonText}
      </button>
    </div>
  );
};

const ReleaseControlCard: React.FC<ReleaseControlCardProps> = ({ pendingCount, onReview }) => {
  return (
    <div className="rounded-xl bg-primary text-primary-foreground p-5 flex flex-col justify-between shadow-lg">
      <div>
        <p className="text-xs font-semibold opacity-80 tracking-wider">RELEASE CONTROL</p>
        <h2 className="mt-3 text-xl font-heading font-bold">Pending drafts: {pendingCount}</h2>
        <p className="mt-2 text-sm opacity-90 leading-relaxed">
          A pickup-window change and vehicle capacity-rule update are awaiting approval.
        </p>
      </div>
      <button
        onClick={onReview}
        className="mt-5 min-h-11 rounded-lg bg-white text-primary hover:bg-opacity-90 transition-all flex items-center justify-center text-sm font-semibold shadow-sm"
      >
        Review audit trail
      </button>
    </div>
  );
};

const ConfigurationModal: React.FC<ConfigurationModalProps> = ({
  isOpen,
  category,
  onClose,
  serviceLevels,
  planningSettings,
  capacityRules,
  specialHandlingRules,
  onSaveServiceLevels,
  onSavePlanningSettings,
  onSaveCapacityRules,
  onSaveSpecialHandlingRules,
}) => {
  if (!isOpen || !category) return null;

  // Local form states
  const [slStandard, setSlStandard] = useState(serviceLevels.standardDelivery);
  const [slHours, setSlHours] = useState(serviceLevels.operatingHours);
  const [slPickup, setSlPickup] = useState(serviceLevels.defaultPickupWindow);

  const [psMaxStops, setPsMaxStops] = useState(planningSettings.maxPickupStops);
  const [psConsolidation, setPsConsolidation] = useState(planningSettings.consolidationWindow);
  const [psTraffic, setPsTraffic] = useState(planningSettings.trafficDataRefresh);

  const [crTolerance, setCrTolerance] = useState(capacityRules.payloadTolerance);
  const [crRecheck, setCrRecheck] = useState(capacityRules.weightRecheckLimit);
  const [crDimFit, setCrDimFit] = useState(capacityRules.dimensionalFitRequired);

  const [shFragile, setShFragile] = useState(specialHandlingRules.fragileEvidenceRequired);
  const [shHeavy, setShHeavy] = useState(specialHandlingRules.heavyLiftAssistLimit);
  const [shHazardous, setShHazardous] = useState(specialHandlingRules.hazardousCargoRestricted);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (category === 'service-levels') {
      onSaveServiceLevels({
        standardDelivery: slStandard,
        operatingHours: slHours,
        defaultPickupWindow: slPickup,
      });
    } else if (category === 'planning') {
      onSavePlanningSettings({
        maxPickupStops: Number(psMaxStops),
        consolidationWindow: Number(psConsolidation),
        trafficDataRefresh: Number(psTraffic),
      });
    } else if (category === 'capacity') {
      onSaveCapacityRules({
        payloadTolerance: Number(crTolerance),
        weightRecheckLimit: Number(crRecheck),
        dimensionalFitRequired: crDimFit,
      });
    } else if (category === 'handling') {
      onSaveSpecialHandlingRules({
        fragileEvidenceRequired: shFragile,
        heavyLiftAssistLimit: Number(shHeavy),
        hazardousCargoRestricted: shHazardous,
      });
    }
    onClose();
  };

  const renderFormContent = () => {
    switch (category) {
      case 'service-levels':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Standard Delivery</label>
              <Input
                type="text"
                value={slStandard}
                onChange={(e) => setSlStandard(e.target.value)}
                className="w-full rounded-lg border border-border p-2.5 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Operating Hours</label>
              <Input
                type="text"
                value={slHours}
                onChange={(e) => setSlHours(e.target.value)}
                className="w-full rounded-lg border border-border p-2.5 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Default Pickup Window</label>
              <Input
                type="text"
                value={slPickup}
                onChange={(e) => setSlPickup(e.target.value)}
                className="w-full rounded-lg border border-border p-2.5 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
              />
            </div>
          </div>
        );
      case 'planning':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Max Pickup Stops per Route</label>
              <Input
                type="number"
                value={psMaxStops}
                onChange={(e) => setPsMaxStops(Number(e.target.value))}
                className="w-full rounded-lg border border-border p-2.5 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Consolidation Window (minutes)</label>
              <Input
                type="number"
                value={psConsolidation}
                onChange={(e) => setPsConsolidation(Number(e.target.value))}
                className="w-full rounded-lg border border-border p-2.5 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Traffic Data Refresh (minutes)</label>
              <Input
                type="number"
                value={psTraffic}
                onChange={(e) => setPsTraffic(Number(e.target.value))}
                className="w-full rounded-lg border border-border p-2.5 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
              />
            </div>
          </div>
        );
      case 'capacity':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Payload Tolerance (kg)</label>
              <Input
                type="number"
                value={crTolerance}
                onChange={(e) => setCrTolerance(Number(e.target.value))}
                className="w-full rounded-lg border border-border p-2.5 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Weight Re-check Limit (kg)</label>
              <Input
                type="number"
                value={crRecheck}
                onChange={(e) => setCrRecheck(Number(e.target.value))}
                className="w-full rounded-lg border border-border p-2.5 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
              />
            </div>
            <div className="flex items-center gap-3 pt-2">
              <Input
                type="checkbox"
                id="dimFit"
                checked={crDimFit}
                onChange={(e) => setCrDimFit(e.target.checked)}
                className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
              />
              <label htmlFor="dimFit" className="text-sm font-medium text-foreground">
                Dimensional Fit Required
              </label>
            </div>
          </div>
        );
      case 'handling':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Input
                type="checkbox"
                id="fragile"
                checked={shFragile}
                onChange={(e) => setShFragile(e.target.checked)}
                className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
              />
              <label htmlFor="fragile" className="text-sm font-medium text-foreground">
                Fragile Photo Evidence Required
              </label>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Heavy-item Lift Assist Limit (kg)</label>
              <Input
                type="number"
                value={shHeavy}
                onChange={(e) => setShHeavy(Number(e.target.value))}
                className="w-full rounded-lg border border-border p-2.5 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
              />
            </div>
            <div className="flex items-center gap-3 pt-2">
              <Input
                type="checkbox"
                id="hazardous"
                checked={shHazardous}
                onChange={(e) => setShHazardous(e.target.checked)}
                className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
              />
              <label htmlFor="hazardous" className="text-sm font-medium text-foreground">
                Hazardous Cargo Restricted
              </label>
            </div>
          </div>
        );
      case 'audit-log':
        return (
          <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1">
            <p className="text-sm text-muted-foreground mb-2">Recent configuration changes and draft history:</p>
            <div className="border border-border rounded-lg divide-y divide-border text-sm">
              <div className="p-3 bg-muted/30">
                <div className="flex justify-between font-semibold text-foreground">
                  <span>Standard Delivery Window Update</span>
                  <span className="text-amber-600 bg-amber-50 px-2 py-0.5 rounded text-xs">Pending Approval</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">Changed from "2-3 days" to "1-2 business days" by Adebayo O.</p>
                <p className="text-xs text-muted-foreground mt-0.5">Staged 10 mins ago</p>
              </div>
              <div className="p-3">
                <div className="flex justify-between font-semibold text-foreground">
                  <span>Consolidation Window Extended</span>
                  <span className="text-tertiary bg-green-50 px-2 py-0.5 rounded text-xs">Approved</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">Changed from "60 mins" to "90 mins" by Chioma N.</p>
                <p className="text-xs text-muted-foreground mt-0.5">Released yesterday</p>
              </div>
              <div className="p-3">
                <div className="flex justify-between font-semibold text-foreground">
                  <span>Map Provider Credentials Rotated</span>
                  <span className="text-tertiary bg-green-50 px-2 py-0.5 rounded text-xs">Approved</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">Updated API key ending in 72F9 by System Admin.</p>
                <p className="text-xs text-muted-foreground mt-0.5">Released 3 days ago</p>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const getTitle = () => {
    switch (category) {
      case 'service-levels':
        return 'Configure Service Levels & Hours';
      case 'planning':
        return 'Configure Planning & Consolidation';
      case 'capacity':
        return 'Configure Capacity & Weight Rules';
      case 'handling':
        return 'Configure Special Handling Rules';
      case 'audit-log':
        return 'Audit Log & Draft History';
      default:
        return 'Configuration';
    }
  };

  return (
    <Modal onClose={onClose} label="Logistics Settings">
      <div className="bg-card rounded-xl border border-border w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        <div className="p-5 border-b border-border flex justify-between items-center">
          <h3 className="text-lg font-heading font-bold text-foreground">{getTitle()}</h3>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors p-1 rounded-lg hover:bg-muted"
          >
            <Icon icon="lucide:x" className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleFormSubmit}>
          <div className="p-5">{renderFormContent()}</div>
          <div className="p-5 border-t border-border bg-muted/20 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-10 px-4 rounded-lg border border-border text-sm font-semibold text-foreground hover:bg-muted/50 transition-colors"
            >
              {category === 'audit-log' ? 'Close' : 'Cancel'}
            </button>
            {category !== 'audit-log' && (
              <button
                type="submit"
                className="min-h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Stage Changes
              </button>
            )}
          </div>
        </form>
      </div>
    </Modal>
  );
};

// --- MAIN COMPONENT ---

const LogisticsSettings: React.FC = () => {
  // State variables
  const [activeTab, setActiveTab] = useState<string>('Logistics settings');
  const [isDraftStaged, setIsDraftStaged] = useState<boolean>(true);
  const [pendingDraftsCount, setPendingDraftsCount] = useState<number>(2);
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState<boolean>(false);

  // Configuration states
  const [serviceLevels, setServiceLevels] = useState(initialServiceLevels);
  const [planningSettings, setPlanningSettings] = useState(initialPlanningSettings);
  const [capacityRules, setCapacityRules] = useState(initialCapacityRules);
  const [specialHandlingRules, setSpecialHandlingRules] = useState(initialSpecialHandlingRules);
  const [mapProviderConfig] = useState(initialMapProviderConfig);

  // Event Handlers
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  const handleSaveChanges = () => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      setIsDraftStaged(false);
      setPendingDraftsCount((prev) => prev + 1);
      alert('Configuration draft successfully created and submitted for Logistics Manager approval.');
    }, 1200);
  };

  const handleViewAuditLog = () => {
    setActiveModal('audit-log');
  };

  const openConfigurationModal = (category: string) => {
    setActiveModal(category);
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  // Modal Save Handlers
  const handleSaveServiceLevels = (data: typeof initialServiceLevels) => {
    setServiceLevels(data);
    setIsDraftStaged(true);
  };

  const handleSavePlanningSettings = (data: typeof initialPlanningSettings) => {
    setPlanningSettings(data);
    setIsDraftStaged(true);
  };

  const handleSaveCapacityRules = (data: typeof initialCapacityRules) => {
    setCapacityRules(data);
    setIsDraftStaged(true);
  };

  const handleSaveSpecialHandlingRules = (data: typeof initialSpecialHandlingRules) => {
    setSpecialHandlingRules(data);
    setIsDraftStaged(true);
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative">
      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar activeTab={activeTab} onTabChange={handleTabChange} />

        {/* Main Content */}
        <main className="flex-1 p-7 max-w-[1550px]">
          {/* Header */}
          <Header
            onViewAuditLog={handleViewAuditLog}
            onSaveChanges={handleSaveChanges}
            isSaving={isSaving}
          />

          {/* Alert Banner */}
          <AlertBanner isVisible={isDraftStaged} />

          {/* Settings Grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
            {/* Card 1: Service Levels */}
            <SettingsCard
              icon="lucide:calendar"
              title="Service levels & hours"
              description="Scheduled service cut-offs, operating hours and default customer delivery windows."
              metrics={[
                { label: 'Standard delivery', value: serviceLevels.standardDelivery },
                { label: 'Operating hours', value: serviceLevels.operatingHours },
                { label: 'Default pickup window', value: serviceLevels.defaultPickupWindow },
              ]}
              buttonText="Configure service levels"
              onConfigure={() => openConfigurationModal('service-levels')}
            />

            {/* Card 2: Planning & Consolidation */}
            <SettingsCard
              icon="lucide:route"
              title="Planning & consolidation"
              description="Route planning estimates, stop sequencing and consolidation eligibility preferences."
              metrics={[
                { label: 'Max pickup stops', value: `${planningSettings.maxPickupStops} per route` },
                { label: 'Consolidation window', value: `${planningSettings.consolidationWindow} minutes` },
                { label: 'Traffic data refresh', value: `${planningSettings.trafficDataRefresh} minutes` },
              ]}
              buttonText="Configure planning"
              onConfigure={() => openConfigurationModal('planning')}
            />

            {/* Card 3: Capacity & Weight Rules */}
            <SettingsCard
              icon="lucide:scale"
              title="Capacity & weight rules"
              description="Payload tolerances, dimensional-fit review and weight verification thresholds."
              metrics={[
                { label: 'Payload tolerance', value: `${capacityRules.payloadTolerance} kg` },
                { label: 'Weight re-check', value: `Above ${capacityRules.weightRecheckLimit} kg` },
                { label: 'Dimensional fit', value: capacityRules.dimensionalFitRequired ? 'Required' : 'Optional' },
              ]}
              buttonText="Configure capacity"
              onConfigure={() => openConfigurationModal('capacity')}
            />

            {/* Card 4: Special Handling Rules */}
            <SettingsCard
              icon="lucide:circle-alert"
              title="Special handling rules"
              description="Controls for fragile, heavy, hazardous and temperature-sensitive cargo handling."
              metrics={[
                { label: 'Fragile evidence', value: specialHandlingRules.fragileEvidenceRequired ? 'Photo required' : 'Not required' },
                { label: 'Heavy-item lift assist', value: `Above ${specialHandlingRules.heavyLiftAssistLimit} kg` },
                { label: 'Hazardous cargo', value: specialHandlingRules.hazardousCargoRestricted ? 'Restricted' : 'Allowed' },
              ]}
              buttonText="Configure handling"
              onConfigure={() => openConfigurationModal('handling')}
              accentIcon={true}
            />

            {/* Card 5: Map Provider Configuration */}
            <SettingsCard
              icon="lucide:map"
              title="Map provider configuration"
              description="Routing provider, zone geocoding and stale-traffic notification thresholds."
              metrics={[
                { label: 'Provider status', value: mapProviderConfig.providerStatus, isStatus: true },
                { label: 'API credential', value: mapProviderConfig.apiCredentialMasked },
                { label: 'Stale location alert', value: `After ${mapProviderConfig.staleLocationAlertMinutes} min` },
              ]}
              buttonText="Manage integration"
              onConfigure={() => alert('Map provider integration settings are managed via the Integrations panel.')}
            />

            {/* Card 6: Release Control Card */}
            <ReleaseControlCard
              pendingCount={pendingDraftsCount}
              onReview={handleViewAuditLog}
            />
          </section>
        </main>
      </div>

      {/* Configuration Modal */}
      <ConfigurationModal
        isOpen={activeModal !== null}
        category={activeModal}
        onClose={closeModal}
        serviceLevels={serviceLevels}
        planningSettings={planningSettings}
        capacityRules={capacityRules}
        specialHandlingRules={specialHandlingRules}
        onSaveServiceLevels={handleSaveServiceLevels}
        onSavePlanningSettings={handleSavePlanningSettings}
        onSaveCapacityRules={handleSaveCapacityRules}
        onSaveSpecialHandlingRules={handleSaveSpecialHandlingRules}
      />
    </div>
  );
};

export default LogisticsSettings;