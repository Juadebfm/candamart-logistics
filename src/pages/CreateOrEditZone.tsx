import { NotificationRegion } from '../components/ui';
import { Badge, Input, Select, Textarea } from '../components/ui';
import React, { useState, useEffect } from 'react';
import { Icon } from '@iconify/react';

// ==========================================
// TYPES & INTERFACES
// ==========================================

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

interface HeaderProps {
  onCancel: () => void;
  onSaveDraft: () => void;
  isSaving: boolean;
}

interface ZoneIdentityFormProps {
  zoneName: string;
  onZoneNameChange: (val: string) => void;
  activationStatus: string;
  onActivationStatusChange: (val: string) => void;
  coveredLocations: string;
  onCoveredLocationsChange: (val: string) => void;
}

interface ServiceConfigurationFormProps {
  operatingHours: string;
  onOperatingHoursChange: (val: string) => void;
  deliveryWindow: string;
  onDeliveryWindowChange: (val: string) => void;
  serviceLevels: string[];
  onToggleServiceLevel: (level: string) => void;
  supportedVehicles: string[];
  onToggleSupportedVehicle: (vehicle: string) => void;
}

interface RestrictionsPricingFormProps {
  deliveryRestrictions: string;
  onRestrictionsChange: (val: string) => void;
  associatedPricingRule: string;
  onPricingRuleChange: (val: string) => void;
}

interface ValidationCheck {
  id: string;
  text: string;
  isValid: boolean;
  type: 'success' | 'error' | 'warning';
}

interface ReviewSidebarProps {
  onSubmit: () => void;
  isSubmitting: boolean;
  validationChecks: ValidationCheck[];
  allChecksPassed: boolean;
}

interface ToastState {
  message: string;
  type: 'success' | 'error' | 'info';
}

// ==========================================
// SUB-COMPONENTS
// ==========================================

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const menuItems = [
    { name: 'Zone management', icon: 'lucide:map', id: 'Zone management' },
    { name: 'Edit zone', icon: 'lucide:pencil', id: 'Edit zone' },
    { name: 'Pricing rules', icon: 'lucide:credit-card', id: 'Pricing rules' },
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

      <nav className="space-y-1 text-sm flex-1">
        {menuItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full min-h-11 rounded-lg px-3 flex items-center gap-3 transition-colors text-left ${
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

      <div className="mt-auto rounded-xl bg-accent p-4">
        <p className="text-xs font-semibold text-accent-foreground">ACTIVATION GATE</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Draft changes do not alter live delivery coverage.
        </p>
      </div>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({ onCancel, onSaveDraft, isSaving }) => {
  return (
    <header className="h-20 border-b border-border bg-card px-7 flex items-center justify-between">
      <div>
        <p className="text-xs text-muted-foreground">Configuration / Zones / Draft</p>
        <h1 className="mt-1 text-2xl font-heading font-bold text-foreground">Create or Edit Zone</h1>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onCancel}
          className="min-h-11 rounded-lg border border-border px-4 flex items-center text-sm font-semibold text-foreground hover:bg-muted/50 transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={onSaveDraft}
          disabled={isSaving}
          className="min-h-11 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2 disabled:opacity-50"
        >
          {isSaving && <Icon icon="lucide:loader-2" className="animate-spin w-4 h-4" />}
          {isSaving ? 'Saving...' : 'Save draft'}
        </button>
      </div>
    </header>
  );
};

const MapPlaceholder: React.FC = () => {
  return (
    <div className="mt-5 h-64 rounded-xl bg-muted border border-border relative overflow-hidden">
      <div className="absolute inset-6 rounded-xl border-2 border-dashed border-primary/40"></div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center p-4">
          <Icon icon="lucide:map-pin" className="text-3xl text-primary mx-auto" />
          <p className="mt-2 font-semibold text-foreground">Illustrative geographic boundary</p>
          <p className="mt-1 text-sm text-muted-foreground max-w-md">
            Drawn boundary must be reviewed against operational serviceability.
          </p>
        </div>
      </div>
    </div>
  );
};

const ZoneIdentityForm: React.FC<ZoneIdentityFormProps> = ({
  zoneName,
  onZoneNameChange,
  activationStatus,
  onActivationStatusChange,
  coveredLocations,
  onCoveredLocationsChange,
}) => {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex justify-between items-start gap-4">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Zone identity &amp; geographic boundary</h2>
          <p className="mt-1 text-sm text-muted-foreground">Draft a service zone for operational review before activation.</p>
        </div>
        <Badge className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground shrink-0">
          Draft · not active
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
        <label className="text-sm font-semibold text-foreground flex flex-col gap-2">
          Zone name
          <Input
            type="text"
            value={zoneName}
            onChange={(e) => onZoneNameChange(e.target.value)}
            className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter zone name"
          />
        </label>

        <label className="text-sm font-semibold text-foreground flex flex-col gap-2">
          Activation status
          <Select
            value={activationStatus}
            onChange={(e) => onActivationStatusChange(e.target.value)}
            className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="Draft — pending approval">Draft — pending approval</option>
            <option value="Active">Active</option>
            <option value="Suspended">Suspended</option>
          </Select>
        </label>

        <label className="text-sm font-semibold text-foreground flex flex-col gap-2 col-span-1 md:col-span-2">
          Covered locations
          <Textarea
            value={coveredLocations}
            onChange={(e) => onCoveredLocationsChange(e.target.value)}
            rows={3}
            className="w-full rounded-lg border border-input bg-background p-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            placeholder="Describe the geographic locations covered"
          />
        </label>
      </div>

      <MapPlaceholder />
    </div>
  );
};

const ServiceConfigurationForm: React.FC<ServiceConfigurationFormProps> = ({
  operatingHours,
  onOperatingHoursChange,
  deliveryWindow,
  onDeliveryWindowChange,
  serviceLevels,
  onToggleServiceLevel,
  supportedVehicles,
  onToggleSupportedVehicle,
}) => {
  const serviceLevelOptions = ['Scheduled enabled', 'Consolidated enabled', 'Express enabled'];
  const vehicleOptions = ['Car', 'Van', 'Pickup review'];

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h2 className="text-lg font-heading font-semibold text-foreground">Service configuration</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
        <label className="text-sm font-semibold text-foreground flex flex-col gap-2">
          Operating hours
          <Input
            type="text"
            value={operatingHours}
            onChange={(e) => onOperatingHoursChange(e.target.value)}
            className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="e.g. 09:00–17:00, Mon–Sat"
          />
        </label>

        <label className="text-sm font-semibold text-foreground flex flex-col gap-2">
          Estimated delivery window
          <Select
            value={deliveryWindow}
            onChange={(e) => onDeliveryWindowChange(e.target.value)}
            className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="1–2 business days · illustrative">1–2 business days · illustrative</option>
            <option value="Same day delivery">Same day delivery</option>
            <option value="3–5 business days">3–5 business days</option>
          </Select>
        </label>

        <div>
          <p className="text-sm font-semibold text-foreground">Service levels</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {serviceLevelOptions.map((level) => {
              const isSelected = serviceLevels.includes(level);
              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => onToggleServiceLevel(level)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'bg-secondary text-secondary-foreground border border-primary/20'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  {level}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-foreground">Supported vehicles</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {vehicleOptions.map((vehicle) => {
              const isSelected = supportedVehicles.includes(vehicle);
              return (
                <button
                  key={vehicle}
                  type="button"
                  onClick={() => onToggleSupportedVehicle(vehicle)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'bg-secondary text-secondary-foreground border border-primary/20'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  {vehicle}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

const RestrictionsPricingForm: React.FC<RestrictionsPricingFormProps> = ({
  deliveryRestrictions,
  onRestrictionsChange,
  associatedPricingRule,
  onPricingRuleChange,
}) => {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h2 className="text-lg font-heading font-semibold text-foreground">Restrictions &amp; pricing association</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
        <label className="text-sm font-semibold text-foreground flex flex-col gap-2">
          Delivery restrictions
          <Textarea
            value={deliveryRestrictions}
            onChange={(e) => onRestrictionsChange(e.target.value)}
            rows={3}
            className="w-full rounded-lg border border-input bg-background p-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            placeholder="Specify any delivery restrictions"
          />
        </label>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-foreground flex flex-col gap-2">
            Associated pricing rule
            <Select
              value={associatedPricingRule}
              onChange={(e) => onPricingRuleChange(e.target.value)}
              className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="PR-AJAH-004 · draft v2">PR-AJAH-004 · draft v2 (Unapproved)</option>
              <option value="PR-AJAH-004 · Approved v1">PR-AJAH-004 · Approved v1</option>
              <option value="PR-GLOBAL-001 · Approved">PR-GLOBAL-001 · Approved</option>
            </Select>
          </label>
          <p className="text-xs text-muted-foreground">
            {associatedPricingRule.includes('draft')
              ? '⚠️ Linked tariff is illustrative and remains unapproved.'
              : '✅ Linked tariff is approved and ready.'}
          </p>
        </div>
      </div>
    </div>
  );
};

const ReviewSidebar: React.FC<ReviewSidebarProps> = ({
  onSubmit,
  isSubmitting,
  validationChecks,
  allChecksPassed,
}) => {
  return (
    <aside className="space-y-5">
      {/* Review State Card */}
      <div
        className={`rounded-xl p-5 transition-colors duration-300 ${
          allChecksPassed
            ? 'bg-emerald-600 text-white'
            : 'bg-primary text-primary-foreground'
        }`}
      >
        <p className="text-xs font-semibold opacity-80">REVIEW STATE</p>
        <h2 className="mt-2 text-xl font-heading font-bold">
          {allChecksPassed ? 'Ready for activation' : 'Activation blocked'}
        </h2>
        <p className="mt-2 text-sm opacity-80">
          {allChecksPassed
            ? 'All validation checks passed. You can now submit this zone for operational approval.'
            : 'Complete restriction and pricing reviews before submitting this zone for approval.'}
        </p>
        <button
          onClick={onSubmit}
          disabled={isSubmitting}
          className="mt-5 min-h-11 w-full rounded-lg bg-white text-primary hover:bg-opacity-90 transition-all text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {isSubmitting && <Icon icon="lucide:loader-2" className="animate-spin w-4 h-4" />}
          {isSubmitting ? 'Submitting...' : 'Submit for review'}
        </button>
      </div>

      {/* Validation Checks Card */}
      <div className="rounded-xl border border-border bg-card p-5">
        <h2 className="text-lg font-heading font-semibold text-foreground">Validation checks</h2>
        <div className="mt-4 space-y-4 text-sm">
          {validationChecks.map((check) => (
            <div key={check.id} className="flex gap-3 items-start">
              <Icon
                icon={check.isValid ? 'lucide:circle-check' : 'lucide:circle-alert'}
                className={`w-5 h-5 shrink-0 mt-0.5 ${
                  check.isValid ? 'text-emerald-500' : 'text-destructive'
                }`}
              />
              <p className="text-foreground">{check.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Audit Context Card */}
      <div className="rounded-xl border border-border bg-card p-5">
        <h2 className="text-lg font-heading font-semibold text-foreground">Audit context</h2>
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
          Draft prepared by Ada Okafor · illustrative configuration · 18 Nov 2025, 10:42 WAT.
        </p>
      </div>
    </aside>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const CreateOrEditZone: React.FC = () => {
  // State Variables
  const [zoneName, setZoneName] = useState<string>('Ajah & Ibeju-Lekki');
  const [activationStatus, setActivationStatus] = useState<string>('Draft — pending approval');
  const [coveredLocations, setCoveredLocations] = useState<string>(
    'Ajah, Sangotedo, Abraham Adesanya, Awoyaya and Ibeju-Lekki corridor.'
  );
  const [operatingHours, setOperatingHours] = useState<string>('09:00–17:00, Mon–Sat');
  const [deliveryWindow, setDeliveryWindow] = useState<string>('1–2 business days · illustrative');
  const [serviceLevels, setServiceLevels] = useState<string[]>(['Scheduled enabled', 'Consolidated enabled']);
  const [supportedVehicles, setSupportedVehicles] = useState<string[]>(['Car', 'Van']);
  const [deliveryRestrictions, setDeliveryRestrictions] = useState<string>(
    'No motorcycle service beyond Awoyaya. Oversized cargo requires van fit review and scheduled slot.'
  );
  const [associatedPricingRule, setAssociatedPricingRule] = useState<string>('PR-AJAH-004 · draft v2');
  const [activeTab, setActiveTab] = useState<string>('Edit zone');

  // UI Feedback States
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  // Dynamic Validation Logic
  const isLocationsAndHoursSpecified =
    coveredLocations.trim().length > 10 && operatingHours.trim().length > 5;

  const hasHeavyDutyRestrictionIssue =
    supportedVehicles.includes('Van') &&
    (deliveryRestrictions.toLowerCase().includes('oversized') ||
      deliveryRestrictions.toLowerCase().includes('heavy'));

  const isPricingRuleApproved = !associatedPricingRule.toLowerCase().includes('draft');

  const validationChecks: ValidationCheck[] = [
    {
      id: 'locations-hours',
      text: 'Covered locations and hours are specified.',
      isValid: isLocationsAndHoursSpecified,
      type: isLocationsAndHoursSpecified ? 'success' : 'error',
    },
    {
      id: 'vehicle-restrictions',
      text: 'Heavy-duty vehicle restriction needs fleet approval.',
      isValid: !hasHeavyDutyRestrictionIssue,
      type: !hasHeavyDutyRestrictionIssue ? 'success' : 'error',
    },
    {
      id: 'pricing-rule',
      text: `Pricing rule version ${associatedPricingRule.split('·')[0].trim()} is approved for activation.`,
      isValid: isPricingRuleApproved,
      type: isPricingRuleApproved ? 'success' : 'error',
    },
  ];

  const allChecksPassed = validationChecks.every((check) => check.isValid);

  // Event Handlers
  const handleZoneNameChange = (val: string) => setZoneName(val);
  const handleActivationStatusChange = (val: string) => setActivationStatus(val);
  const handleCoveredLocationsChange = (val: string) => setCoveredLocations(val);
  const handleOperatingHoursChange = (val: string) => setOperatingHours(val);
  const handleDeliveryWindowChange = (val: string) => setDeliveryWindow(val);

  const toggleServiceLevel = (level: string) => {
    setServiceLevels((prev) =>
      prev.includes(level) ? prev.filter((item) => item !== level) : [...prev, level]
    );
  };

  const toggleSupportedVehicle = (vehicle: string) => {
    setSupportedVehicles((prev) =>
      prev.includes(vehicle) ? prev.filter((item) => item !== vehicle) : [...prev, vehicle]
    );
  };

  const handleRestrictionsChange = (val: string) => setDeliveryRestrictions(val);
  const handlePricingRuleChange = (val: string) => setAssociatedPricingRule(val);

  const handleSaveDraft = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      showToast('Draft saved successfully!', 'success');
    }, 1200);
  };

  const handleSubmitForReview = () => {
    if (!allChecksPassed) {
      showToast('Cannot submit. Please resolve all validation errors first.', 'error');
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      showToast('Zone configuration submitted for operational review!', 'success');
    }, 1500);
  };

  const handleCancel = () => {
    if (window.confirm('Are you sure you want to discard your changes?')) {
      // Reset to initial values or redirect
      setZoneName('Ajah & Ibeju-Lekki');
      setActivationStatus('Draft — pending approval');
      setCoveredLocations('Ajah, Sangotedo, Abraham Adesanya, Awoyaya and Ibeju-Lekki corridor.');
      setOperatingHours('09:00–17:00, Mon–Sat');
      setDeliveryWindow('1–2 business days · illustrative');
      setServiceLevels(['Scheduled enabled', 'Consolidated enabled']);
      setSupportedVehicles(['Car', 'Van']);
      setDeliveryRestrictions(
        'No motorcycle service beyond Awoyaya. Oversized cargo requires van fit review and scheduled slot.'
      );
      setAssociatedPricingRule('PR-AJAH-004 · draft v2');
      showToast('Changes discarded.', 'info');
    }
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    showToast(`Switched to ${tab} view`, 'info');
  };

  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    setToast({ message, type });
  };

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative text-foreground">
      {/* Toast Notification */}
      {toast && (
        <NotificationRegion className="fixed bottom-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border animate-bounce bg-card border-border">
          <Icon
            icon={
              toast.type === 'success'
                ? 'lucide:circle-check'
                : toast.type === 'error'
                ? 'lucide:circle-alert'
                : 'lucide:info'
            }
            className={`w-5 h-5 ${
              toast.type === 'success'
                ? 'text-emerald-500'
                : toast.type === 'error'
                ? 'text-destructive'
                : 'text-blue-500'
            }`}
          />
          <span className="text-sm font-medium">{toast.message}</span>
          <button onClick={() => setToast(null)} className="text-muted-foreground hover:text-foreground">
            <Icon icon="lucide:x" className="w-4 h-4" />
          </button>
        </NotificationRegion>
      )}

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar activeTab={activeTab} onTabChange={handleTabChange} />

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col">
          {/* Header */}
          <Header onCancel={handleCancel} onSaveDraft={handleSaveDraft} isSaving={isSaving} />

          {/* Form Content */}
          <div className="p-7 max-w-[1500px] w-full mx-auto flex-1">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column - Forms */}
              <section className="lg:col-span-8 space-y-6">
                <ZoneIdentityForm
                  zoneName={zoneName}
                  onZoneNameChange={handleZoneNameChange}
                  activationStatus={activationStatus}
                  onActivationStatusChange={handleActivationStatusChange}
                  coveredLocations={coveredLocations}
                  onCoveredLocationsChange={handleCoveredLocationsChange}
                />

                <ServiceConfigurationForm
                  operatingHours={operatingHours}
                  onOperatingHoursChange={handleOperatingHoursChange}
                  deliveryWindow={deliveryWindow}
                  onDeliveryWindowChange={handleDeliveryWindowChange}
                  serviceLevels={serviceLevels}
                  onToggleServiceLevel={toggleServiceLevel}
                  supportedVehicles={supportedVehicles}
                  onToggleSupportedVehicle={toggleSupportedVehicle}
                />

                <RestrictionsPricingForm
                  deliveryRestrictions={deliveryRestrictions}
                  onRestrictionsChange={handleRestrictionsChange}
                  associatedPricingRule={associatedPricingRule}
                  onPricingRuleChange={handlePricingRuleChange}
                />
              </section>

              {/* Right Column - Review & Validation */}
              <aside className="lg:col-span-4">
                <ReviewSidebar
                  onSubmit={handleSubmitForReview}
                  isSubmitting={isSubmitting}
                  validationChecks={validationChecks}
                  allChecksPassed={allChecksPassed}
                />
              </aside>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CreateOrEditZone;