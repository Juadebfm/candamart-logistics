import { Badge, Input, Select } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';

// --- TYPES & INTERFACES ---

interface SidebarProps {
  activeNavigation: string;
  onNavigate: (view: string) => void;
}

interface HeaderProps {
  onSave: () => void;
  onSubmit: () => void;
  isSaving: boolean;
  isSubmitting: boolean;
}

interface RuleIdentityFormProps {
  ruleName: string;
  effectiveDate: string;
  deliveryZone: string;
  vehicleCategory: string;
  onChange: (field: string, value: string) => void;
}

interface PricingCalculationFormProps {
  baseFee: string;
  distanceRate: string;
  minCharge: string;
  weightSurcharge: string;
  volumetricDivisor: string;
  additionalPickup: string;
  onChange: (field: string, value: string) => void;
}

interface AdjustmentsFormProps {
  oversizedSurcharge: string;
  specialHandlingSurcharge: string;
  scheduledDiscount: string;
  consolidationDiscount: string;
  platformSubsidy: string;
  sellerContribution: string;
  onChange: (field: string, value: string) => void;
}

interface ReleaseStateCardProps {
  onTest: () => void;
}

interface ValidationCardProps {
  baseFee: string;
  minCharge: string;
  platformSubsidy: string;
  deliveryZone: string;
  vehicleCategory: string;
}

interface VersionHistoryCardProps {
  versions: Array<{
    version: string;
    status: string;
    author: string;
    date: string;
    description: string;
  }>;
}

interface ToastProps {
  message: string;
  type: 'success' | 'info' | 'error';
  onClose: () => void;
}

// --- HELPER SUB-COMPONENTS ---

const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
  const bgClass =
    type === 'success'
      ? 'bg-emerald-500 text-white'
      : type === 'error'
      ? 'bg-rose-500 text-white'
      : 'bg-blue-500 text-white';

  return (
    <div className={`fixed bottom-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg transition-all duration-300 ${bgClass}`}>
      <Icon
        icon={
          type === 'success'
            ? 'lucide:check-circle'
            : type === 'error'
            ? 'lucide:alert-circle'
            : 'lucide:info'
        }
        className="w-5 h-5"
      />
      <span className="text-sm font-medium">{message}</span>
      <button onClick={onClose} className="ml-2 hover:opacity-80">
        <Icon icon="lucide:x" className="w-4 h-4" />
      </button>
    </div>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ activeNavigation, onNavigate }) => {
  const navItems = [
    { name: 'Zone management', icon: 'lucide:map', key: 'Zone management' },
    { name: 'Pricing rules', icon: 'lucide:credit-card', key: 'Pricing rules' },
    { name: 'Rule editor', icon: 'lucide:pencil', key: 'Rule editor' },
    { name: 'Quote simulator', icon: 'lucide:calculator', key: 'Delivery Quote Simulator' },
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
          const isActive = activeNavigation === item.key;
          return (
            <button
              key={item.key}
              onClick={() => onNavigate(item.key)}
              className={`w-full min-h-10 px-3 flex items-center gap-3 rounded-lg transition-colors text-left ${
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
        <p className="text-xs font-semibold text-accent-foreground">UNAPPROVED DRAFT</p>
        <p className="mt-1 text-xs text-accent-foreground/80">
          This version cannot be used to activate commercial pricing.
        </p>
      </div>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({ onSave, onSubmit, isSaving, isSubmitting }) => {
  return (
    <header className="h-20 border-b border-border bg-card px-7 flex items-center justify-between">
      <div>
        <p className="text-xs text-muted-foreground">Configuration / Pricing rules / PR-LEK-011</p>
        <h1 className="mt-1 text-2xl font-heading font-bold text-foreground">Pricing Rule Editor</h1>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onSave}
          disabled={isSaving || isSubmitting}
          className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold text-foreground hover:bg-muted/50 transition-colors flex items-center gap-2 disabled:opacity-50"
        >
          {isSaving && <Icon icon="lucide:loader-2" className="animate-spin w-4 h-4" />}
          {isSaving ? 'Saving...' : 'Save draft'}
        </button>
        <button
          onClick={onSubmit}
          disabled={isSaving || isSubmitting}
          className="min-h-11 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2 disabled:opacity-50"
        >
          {isSubmitting && <Icon icon="lucide:loader-2" className="animate-spin w-4 h-4" />}
          {isSubmitting ? 'Submitting...' : 'Submit for approval'}
        </button>
      </div>
    </header>
  );
};

const RuleIdentityForm: React.FC<RuleIdentityFormProps> = ({
  ruleName,
  effectiveDate,
  deliveryZone,
  vehicleCategory,
  onChange,
}) => {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Rule identity &amp; effective dates</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            All values are illustrative tariff inputs and will remain inactive until approved.
          </p>
        </div>
        <Badge className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
          Draft v3
        </Badge>
      </div>
      <div className="grid grid-cols-2 gap-5 mt-6">
        <label className="text-sm font-semibold text-foreground">
          Rule name
          <Input
            type="text"
            value={ruleName}
            onChange={(e) => onChange('ruleName', e.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>
        <label className="text-sm font-semibold text-foreground">
          Effective date
          <Input
            type="text"
            value={effectiveDate}
            onChange={(e) => onChange('effectiveDate', e.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>
        <label className="text-sm font-semibold text-foreground">
          Delivery zone
          <Select
            value={deliveryZone}
            onChange={(e) => onChange('deliveryZone', e.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="Lekki & Victoria Island">Lekki &amp; Victoria Island</option>
            <option value="Ikeja & Mainland">Ikeja &amp; Mainland</option>
            <option value="Yaba & Surulere">Yaba &amp; Surulere</option>
          </Select>
        </label>
        <label className="text-sm font-semibold text-foreground">
          Vehicle category
          <Select
            value={vehicleCategory}
            onChange={(e) => onChange('vehicleCategory', e.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="Van">Van</option>
            <option value="Bike">Bike</option>
            <option value="Truck">Truck</option>
          </Select>
        </label>
      </div>
    </div>
  );
};

const PricingCalculationForm: React.FC<PricingCalculationFormProps> = ({
  baseFee,
  distanceRate,
  minCharge,
  weightSurcharge,
  volumetricDivisor,
  additionalPickup,
  onChange,
}) => {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h2 className="text-lg font-heading font-semibold text-foreground">Base, distance &amp; load calculation</h2>
      <div className="grid grid-cols-3 gap-5 mt-5">
        <label className="text-sm font-semibold text-foreground">
          Base fee
          <Input
            type="text"
            value={baseFee}
            onChange={(e) => onChange('baseFee', e.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>
        <label className="text-sm font-semibold text-foreground">
          Distance rate
          <Input
            type="text"
            value={distanceRate}
            onChange={(e) => onChange('distanceRate', e.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>
        <label className="text-sm font-semibold text-foreground">
          Minimum charge
          <Input
            type="text"
            value={minCharge}
            onChange={(e) => onChange('minCharge', e.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>
        <label className="text-sm font-semibold text-foreground">
          Weight surcharge
          <Input
            type="text"
            value={weightSurcharge}
            onChange={(e) => onChange('weightSurcharge', e.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>
        <label className="text-sm font-semibold text-foreground">
          Volumetric divisor
          <Input
            type="text"
            value={volumetricDivisor}
            onChange={(e) => onChange('volumetricDivisor', e.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>
        <label className="text-sm font-semibold text-foreground">
          Additional pickup
          <Input
            type="text"
            value={additionalPickup}
            onChange={(e) => onChange('additionalPickup', e.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>
      </div>
    </div>
  );
};

const AdjustmentsForm: React.FC<AdjustmentsFormProps> = ({
  oversizedSurcharge,
  specialHandlingSurcharge,
  scheduledDiscount,
  consolidationDiscount,
  platformSubsidy,
  sellerContribution,
  onChange,
}) => {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h2 className="text-lg font-heading font-semibold text-foreground">Adjustments &amp; contributions</h2>
      <div className="grid grid-cols-2 gap-5 mt-5">
        <label className="text-sm font-semibold text-foreground">
          Oversized item surcharge
          <Input
            type="text"
            value={oversizedSurcharge}
            onChange={(e) => onChange('oversizedSurcharge', e.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>
        <label className="text-sm font-semibold text-foreground">
          Special handling surcharge
          <Input
            type="text"
            value={specialHandlingSurcharge}
            onChange={(e) => onChange('specialHandlingSurcharge', e.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>
        <label className="text-sm font-semibold text-foreground">
          Scheduled delivery discount
          <Input
            type="text"
            value={scheduledDiscount}
            onChange={(e) => onChange('scheduledDiscount', e.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>
        <label className="text-sm font-semibold text-foreground">
          Consolidation discount
          <Input
            type="text"
            value={consolidationDiscount}
            onChange={(e) => onChange('consolidationDiscount', e.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>
        <label className="text-sm font-semibold text-foreground">
          Platform subsidy
          <Input
            type="text"
            value={platformSubsidy}
            onChange={(e) => onChange('platformSubsidy', e.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>
        <label className="text-sm font-semibold text-foreground">
          Seller contribution
          <Input
            type="text"
            value={sellerContribution}
            onChange={(e) => onChange('sellerContribution', e.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>
      </div>
    </div>
  );
};

const ReleaseStateCard: React.FC<ReleaseStateCardProps> = ({ onTest }) => {
  return (
    <div className="rounded-xl bg-primary text-primary-foreground p-5">
      <p className="text-xs font-semibold opacity-80">RULE RELEASE STATE</p>
      <h2 className="mt-2 text-xl font-heading font-bold">Not eligible for activation</h2>
      <p className="mt-2 text-sm opacity-80">
        Draft v3 requires commercial approval, zone review, and a tested quote scenario.
      </p>
      <button
        onClick={onTest}
        className="mt-5 w-full min-h-11 rounded-lg bg-card text-primary flex justify-center items-center text-sm font-semibold hover:bg-opacity-90 transition-colors"
      >
        Test in quote simulator
      </button>
    </div>
  );
};

const ValidationCard: React.FC<ValidationCardProps> = ({
  baseFee,
  minCharge,
  platformSubsidy,
  deliveryZone,
  vehicleCategory,
}) => {
  // Helper to parse numeric values from currency strings
  const parseNumeric = (val: string) => {
    const cleaned = val.replace(/[^0-9]/g, '');
    return parseInt(cleaned, 10) || 0;
  };

  const baseVal = parseNumeric(baseFee);
  const minVal = parseNumeric(minCharge);

  const isMinFeeValid = minVal >= baseVal;
  const isApplicabilityValid = !!deliveryZone && !!vehicleCategory;
  const isSubsidyWarning =
    platformSubsidy.toLowerCase().includes('required') || platformSubsidy.trim() === '';

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-heading font-semibold text-foreground">Validation</h2>
      <div className="mt-4 space-y-4 text-sm">
        {/* Check 1: Minimum fee vs Base fee */}
        <div className="flex gap-3 items-start">
          <Icon
            icon={isMinFeeValid ? 'lucide:circle-check' : 'lucide:circle-alert'}
            className={`w-5 h-5 shrink-0 ${isMinFeeValid ? 'text-tertiary' : 'text-destructive'}`}
          />
          <div>
            <p className="text-foreground">Minimum fee exceeds configured base fee.</p>
            {!isMinFeeValid && (
              <p className="text-xs text-muted-foreground mt-0.5">
                Current minimum charge ({minCharge}) is less than base fee ({baseFee}).
              </p>
            )}
          </div>
        </div>

        {/* Check 2: Vehicle and zone applicability */}
        <div className="flex gap-3 items-start">
          <Icon
            icon={isApplicabilityValid ? 'lucide:circle-check' : 'lucide:circle-alert'}
            className={`w-5 h-5 shrink-0 ${isApplicabilityValid ? 'text-tertiary' : 'text-destructive'}`}
          />
          <div>
            <p className="text-foreground">Vehicle and zone applicability are defined.</p>
            {!isApplicabilityValid && (
              <p className="text-xs text-muted-foreground mt-0.5">
                Please select both a delivery zone and a vehicle category.
              </p>
            )}
          </div>
        </div>

        {/* Check 3: Platform subsidy */}
        <div className="flex gap-3 items-start">
          <Icon
            icon={isSubsidyWarning ? 'lucide:circle-alert' : 'lucide:circle-check'}
            className={`w-5 h-5 shrink-0 ${isSubsidyWarning ? 'text-destructive' : 'text-tertiary'}`}
          />
          <div>
            <p className="text-foreground">Platform subsidy lacks approver and expiry.</p>
            {isSubsidyWarning && (
              <p className="text-xs text-muted-foreground mt-0.5">
                Subsidy status is currently set to "{platformSubsidy}".
              </p>
            )}
          </div>
        </div>

        {/* Check 4: Effective date activation */}
        <div className="flex gap-3 items-start">
          <Icon icon="lucide:circle-alert" className="w-5 h-5 shrink-0 text-destructive" />
          <div>
            <p className="text-foreground">Effective date cannot be activated before approval.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const VersionHistoryCard: React.FC<VersionHistoryCardProps> = ({ versions }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-heading font-semibold text-foreground">Version history</h2>
      <div className="mt-4 space-y-3 text-sm">
        {versions.map((v, idx) => (
          <div key={idx} className="border-b border-border last:border-0 pb-3 last:pb-0">
            <p className="font-semibold text-foreground">
              {v.version} · <span className="font-normal text-muted-foreground">{v.status}</span>
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {v.author} {v.date ? `· ${v.date}` : ''} {v.description ? `· ${v.description}` : ''}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- MAIN COMPONENT ---

const PricingRuleEditor: React.FC = () => {
  // State variables
  const [ruleName, setRuleName] = useState('Lekki van scheduled');
  const [effectiveDate, setEffectiveDate] = useState('01 Dec 2025');
  const [deliveryZone, setDeliveryZone] = useState('Lekki & Victoria Island');
  const [vehicleCategory, setVehicleCategory] = useState('Van');
  const [baseFee, setBaseFee] = useState('₦4,500');
  const [distanceRate, setDistanceRate] = useState('₦220 / km');
  const [minCharge, setMinCharge] = useState('₦5,000');
  const [weightSurcharge, setWeightSurcharge] = useState('₦85 / chargeable kg');
  const [volumetricDivisor, setVolumetricDivisor] = useState('5,000 cm³/kg');
  const [additionalPickup, setAdditionalPickup] = useState('₦800 / stop');
  const [oversizedSurcharge, setOversizedSurcharge] = useState('₦2,000');
  const [specialHandlingSurcharge, setSpecialHandlingSurcharge] = useState('₦1,250');
  const [scheduledDiscount, setScheduledDiscount] = useState('10% illustrative');
  const [consolidationDiscount, setConsolidationDiscount] = useState('₦700 / eligible extra stop');
  const [platformSubsidy, setPlatformSubsidy] = useState('Approval required');
  const [sellerContribution, setSellerContribution] = useState('Per seller agreement');
  const [activeNavigation, setActiveNavigation] = useState('Rule editor');

  // UI States
  const [isSaving, setIsSaving] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);

  // Version History Data
  const [versions, setVersions] = useState([
    {
      version: 'v3',
      status: 'Draft',
      author: 'Ada Okafor',
      date: '18 Nov 2025',
      description: 'rates revised',
    },
    {
      version: 'v2',
      status: 'Superseded',
      author: 'Chidi Nwosu',
      date: '03 Nov 2025',
      description: 'pending review',
    },
    {
      version: 'v1',
      status: 'Archived',
      author: 'Initial illustrative setup',
      date: '',
      description: '',
    },
  ]);

  // Event Handlers
  const handleInputChange = (field: string, value: string) => {
    switch (field) {
      case 'ruleName':
        setRuleName(value);
        break;
      case 'effectiveDate':
        setEffectiveDate(value);
        break;
      case 'deliveryZone':
        setDeliveryZone(value);
        break;
      case 'vehicleCategory':
        setVehicleCategory(value);
        break;
      case 'baseFee':
        setBaseFee(value);
        break;
      case 'distanceRate':
        setDistanceRate(value);
        break;
      case 'minCharge':
        setMinCharge(value);
        break;
      case 'weightSurcharge':
        setWeightSurcharge(value);
        break;
      case 'volumetricDivisor':
        setVolumetricDivisor(value);
        break;
      case 'additionalPickup':
        setAdditionalPickup(value);
        break;
      case 'oversizedSurcharge':
        setOversizedSurcharge(value);
        break;
      case 'specialHandlingSurcharge':
        setSpecialHandlingSurcharge(value);
        break;
      case 'scheduledDiscount':
        setScheduledDiscount(value);
        break;
      case 'consolidationDiscount':
        setConsolidationDiscount(value);
        break;
      case 'platformSubsidy':
        setPlatformSubsidy(value);
        break;
      case 'sellerContribution':
        setSellerContribution(value);
        break;
      default:
        break;
    }
  };

  const handleSaveDraft = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setToast({ message: 'Draft saved successfully!', type: 'success' });
    }, 1200);
  };

  const handleSubmitApproval = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setToast({
        message: 'Pricing rule submitted for commercial approval.',
        type: 'info',
      });
      // Add a new version to history as a simulation
      setVersions((prev) => [
        {
          version: `v${prev.length + 1}`,
          status: 'Pending Approval',
          author: 'Current User',
          date: 'Today',
          description: 'Submitted for review',
        },
        ...prev,
      ]);
    }, 1500);
  };

  const handleNavigation = (view: string) => {
    setActiveNavigation(view);
    setToast({ message: `Navigated to ${view}`, type: 'info' });
  };

  const handleTestInSimulator = () => {
    setToast({
      message: 'Opening Delivery Quote Simulator with current rule parameters...',
      type: 'success',
    });
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative">
      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar activeNavigation={activeNavigation} onNavigate={handleNavigation} />

        {/* Main Content Area */}
        <main className="flex-1 bg-background">
          {/* Header */}
          <Header
            onSave={handleSaveDraft}
            onSubmit={handleSubmitApproval}
            isSaving={isSaving}
            isSubmitting={isSubmitting}
          />

          {/* Main Form Grid */}
          <div className="p-7 max-w-[1550px]">
            <div className="grid grid-cols-12 gap-6">
              {/* Left Column: Forms */}
              <section className="col-span-8 space-y-6">
                <RuleIdentityForm
                  ruleName={ruleName}
                  effectiveDate={effectiveDate}
                  deliveryZone={deliveryZone}
                  vehicleCategory={vehicleCategory}
                  onChange={handleInputChange}
                />

                <PricingCalculationForm
                  baseFee={baseFee}
                  distanceRate={distanceRate}
                  minCharge={minCharge}
                  weightSurcharge={weightSurcharge}
                  volumetricDivisor={volumetricDivisor}
                  additionalPickup={additionalPickup}
                  onChange={handleInputChange}
                />

                <AdjustmentsForm
                  oversizedSurcharge={oversizedSurcharge}
                  specialHandlingSurcharge={specialHandlingSurcharge}
                  scheduledDiscount={scheduledDiscount}
                  consolidationDiscount={consolidationDiscount}
                  platformSubsidy={platformSubsidy}
                  sellerContribution={sellerContribution}
                  onChange={handleInputChange}
                />
              </section>

              {/* Right Column: Sidebar Cards */}
              <aside className="col-span-4 space-y-5">
                <ReleaseStateCard onTest={handleTestInSimulator} />

                <ValidationCard
                  baseFee={baseFee}
                  minCharge={minCharge}
                  platformSubsidy={platformSubsidy}
                  deliveryZone={deliveryZone}
                  vehicleCategory={vehicleCategory}
                />

                <VersionHistoryCard versions={versions} />
              </aside>
            </div>
          </div>
        </main>
      </div>

      {/* Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default PricingRuleEditor;