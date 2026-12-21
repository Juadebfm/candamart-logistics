import { NotificationRegion } from '../components/ui';
import { Select, Input, Badge } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';

// --- TYPES & INTERFACES ---
interface SidebarProps {
  activeTab: string;
  onNavigate: (tab: string) => void;
}

interface HeaderProps {
  onReset: () => void;
  onSave: () => void;
  isSaving: boolean;
}

interface RouteInputsFormProps {
  pickupLocation: string;
  destination: string;
  stops: string;
  serviceLevel: string;
  packedWeight: string;
  dimensions: string;
  vehicleType: string;
  roadDistance: string;
  onChange: (field: string, value: string) => void;
}

interface RecommendationCardProps {
  operatingCost: number;
  customerFee: number;
  subsidy: number;
  savings: number;
}

interface ComparisonSectionProps {
  individualTotal: number;
  consolidatedTotal: number;
  roadDistance: number;
  chargeableWeight: number;
}

interface PricingBreakdownProps {
  volumetricWeight: number;
  chargeableWeight: number;
  sellerContribution: number;
  estimatedMargin: number;
}

// --- HELPER SUB-COMPONENTS ---

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onNavigate }) => {
  const navItems = [
    { name: 'Zone Management', icon: 'lucide:map' },
    { name: 'Pricing Rules', icon: 'lucide:credit-card' },
    { name: 'Pricing Rule Editor', icon: 'lucide:pencil' },
    { name: 'Quote simulator', icon: 'lucide:calculator' },
  ];

  return (
    <aside className="w-64 shrink-0 border-r border-border bg-card p-4 flex flex-col h-screen sticky top-0">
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
        {navItems.map((item) => {
          const isActive = activeTab === item.name;
          return (
            <button
              key={item.name}
              onClick={() => onNavigate(item.name)}
              className={`w-full min-h-11 rounded-lg px-3 flex items-center gap-3 font-semibold transition-colors text-left ${
                isActive
                  ? 'bg-secondary text-secondary-foreground'
                  : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
              }`}
            >
              <Icon icon={item.icon} className="w-5 h-5" />
              {item.name}
            </button>
          );
        })}
      </nav>
      <div className="mt-auto rounded-xl bg-accent p-4">
        <p className="text-xs font-semibold text-accent-foreground">ESTIMATE NOTICE</p>
        <p className="mt-1 text-xs text-accent-foreground/80">
          Quotes below are dynamic, illustrative scenarios based on your inputs—not approved tariffs.
        </p>
      </div>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({ onReset, onSave, isSaving }) => {
  return (
    <header className="h-20 border-b border-border bg-card px-7 flex items-center justify-between">
      <div>
        <p className="text-xs text-muted-foreground">Configuration / Delivery pricing / Test scenario</p>
        <h1 className="mt-1 text-2xl font-heading font-bold text-foreground">Delivery Quote Simulator</h1>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onReset}
          className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold text-foreground hover:bg-muted/50 transition-colors"
        >
          Reset
        </button>
        <button
          onClick={onSave}
          disabled={isSaving}
          className="min-h-11 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2 disabled:opacity-50"
        >
          {isSaving && <Icon icon="lucide:loader-2" className="animate-spin w-4 h-4" />}
          {isSaving ? 'Saving...' : 'Save illustrative scenario'}
        </button>
      </div>
    </header>
  );
};

const AlertBanner: React.FC = () => {
  return (
    <div className="rounded-xl bg-accent p-4 flex gap-3 border border-accent/30">
      <Icon icon="lucide:circle-alert" className="text-destructive text-xl shrink-0 mt-0.5" />
      <div>
        <p className="text-sm font-semibold text-accent-foreground">Illustrative, unapproved commercial scenario</p>
        <p className="mt-1 text-sm text-accent-foreground/80">
          This prototype displays transparent sample calculations in Nigerian naira. Operational and commercial approval are required before any pricing rule can be activated.
        </p>
      </div>
    </div>
  );
};

const RouteInputsForm: React.FC<RouteInputsFormProps> = ({
  pickupLocation,
  destination,
  stops,
  serviceLevel,
  packedWeight,
  dimensions,
  vehicleType,
  roadDistance,
  onChange,
}) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-heading font-semibold text-foreground">Shipment &amp; route inputs</h2>
      <div className="grid grid-cols-2 gap-4 mt-5">
        <label className="text-sm font-semibold text-foreground">
          Seller pickup locations
          <Select
            value={pickupLocation}
            onChange={(e) => onChange('pickupLocation', e.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="Ikeja, Maryland, Gbagada">Ikeja, Maryland, Gbagada</option>
            <option value="Yaba, Surulere">Yaba, Surulere</option>
            <option value="Victoria Island, Ikoyi">Victoria Island, Ikoyi</option>
          </Select>
        </label>

        <label className="text-sm font-semibold text-foreground">
          Customer destination
          <Select
            value={destination}
            onChange={(e) => onChange('destination', e.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="Lekki Phase 1">Lekki Phase 1</option>
            <option value="Ajah">Ajah</option>
            <option value="Ikeja GRA">Ikeja GRA</option>
          </Select>
        </label>

        <label className="text-sm font-semibold text-foreground">
          Number of stops
          <Input
            type="text"
            value={stops}
            onChange={(e) => onChange('stops', e.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>

        <label className="text-sm font-semibold text-foreground">
          Service level
          <Select
            value={serviceLevel}
            onChange={(e) => onChange('serviceLevel', e.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="Scheduled consolidated">Scheduled consolidated</option>
            <option value="Express direct">Express direct</option>
          </Select>
        </label>

        <label className="text-sm font-semibold text-foreground">
          Packed weight
          <Input
            type="text"
            value={packedWeight}
            onChange={(e) => onChange('packedWeight', e.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>

        <label className="text-sm font-semibold text-foreground">
          Package dimensions
          <Input
            type="text"
            value={dimensions}
            onChange={(e) => onChange('dimensions', e.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>

        <label className="text-sm font-semibold text-foreground">
          Vehicle type
          <Select
            value={vehicleType}
            onChange={(e) => onChange('vehicleType', e.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="1.5T panel van">1.5T panel van</option>
            <option value="3T truck">3T truck</option>
            <option value="Motorcycle">Motorcycle</option>
          </Select>
        </label>

        <label className="text-sm font-semibold text-foreground">
          Est. road distance
          <Input
            type="text"
            value={roadDistance}
            onChange={(e) => onChange('roadDistance', e.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>
      </div>
    </div>
  );
};

const HandlingRequirements: React.FC = () => {
  const [requirements, setRequirements] = useState([
    { name: 'Battery upright restraint', active: true },
    { name: 'Brake-disc tie-downs', active: true },
    { name: 'Bumper dimension review', active: false },
  ]);

  const toggleRequirement = (index: number) => {
    setRequirements((prev) =>
      prev.map((req, i) => (i === index ? { ...req, active: !req.active } : req))
    );
  };

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-heading font-semibold text-foreground">Handling requirements</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {requirements.map((req, index) => (
          <button
            key={req.name}
            onClick={() => toggleRequirement(index)}
            className={`rounded-full px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              req.active
                ? 'bg-secondary text-secondary-foreground border border-primary/20'
                : 'bg-accent text-accent-foreground border border-transparent'
            }`}
          >
            {req.name}
          </button>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted-foreground">
        Inputs are representative only. Capacity and cargo-fit controls must be checked separately before assignment.
      </p>
    </div>
  );
};

const DraftRuleCard: React.FC = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-heading font-semibold text-foreground">Applicable draft rule</h2>
      <div className="mt-4 flex items-center justify-between">
        <div>
          <p className="font-semibold text-foreground">PR-LEK-011 · v3</p>
          <p className="text-xs text-muted-foreground">Lekki van scheduled · effective date proposed 01 Dec 2025</p>
        </div>
        <Badge className="rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-accent-foreground">
          Unapproved
        </Badge>
      </div>
    </div>
  );
};

const RecommendationCard: React.FC<RecommendationCardProps> = ({
  operatingCost,
  customerFee,
  subsidy,
  savings,
}) => {
  const formatNaira = (num: number) => '₦' + Math.round(num).toLocaleString('en-US');

  return (
    <div className="rounded-xl bg-primary text-primary-foreground p-6 shadow-theme">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-xs font-semibold opacity-80 tracking-wider">SCENARIO RECOMMENDATION</p>
          <h2 className="mt-1 text-xl font-heading font-bold">Consolidated delivery may reduce customer cost</h2>
          <p className="mt-2 text-sm opacity-80">
            Estimate assumes eligible pickups, route availability, a compatible 1.5T van, and approved commercial terms.
          </p>
        </div>
        <Badge className="rounded-full bg-card text-primary px-3 py-1.5 h-fit text-xs font-semibold shrink-0">
          Dynamic estimate
        </Badge>
      </div>
      <div className="grid grid-cols-4 gap-4 mt-6 border-t border-primary-foreground/20 pt-4">
        <div>
          <p className="text-xs opacity-80">Operating cost</p>
          <p className="mt-1 text-xl font-heading font-bold">{formatNaira(operatingCost)}</p>
        </div>
        <div>
          <p className="text-xs opacity-80">Customer fee</p>
          <p className="mt-1 text-xl font-heading font-bold">{formatNaira(customerFee)}</p>
        </div>
        <div>
          <p className="text-xs opacity-80">Platform subsidy</p>
          <p className="mt-1 text-xl font-heading font-bold">{formatNaira(subsidy)}</p>
        </div>
        <div>
          <p className="text-xs opacity-80">Est. customer saving</p>
          <p className="mt-1 text-xl font-heading font-bold text-accent-foreground bg-accent px-2 py-0.5 rounded w-fit">
            {formatNaira(savings)}
          </p>
        </div>
      </div>
    </div>
  );
};

const ComparisonSection: React.FC<ComparisonSectionProps> = ({
  individualTotal,
  consolidatedTotal,
  roadDistance,
  chargeableWeight,
}) => {
  const formatNaira = (num: number) => '₦' + Math.round(num).toLocaleString('en-US');

  // Dynamic breakdown calculations
  const indPickupBase = 11100;
  const indDistanceComp = roadDistance * 227;
  const indHandlingComp = chargeableWeight * 12.7;

  const consVanBase = 12992;
  const consAddPickups = 1600;
  const consWeightHandling = chargeableWeight * 30.3;
  const consDiscount = -700;
  const consSubsidy = -2000;

  return (
    <div className="grid grid-cols-2 gap-5">
      {/* Individual Delivery */}
      <div className="rounded-xl border border-border bg-card p-5 flex flex-col justify-between">
        <div>
          <p className="text-xs font-semibold text-muted-foreground tracking-wider">INDIVIDUAL DELIVERY</p>
          <h2 className="mt-2 text-2xl font-heading font-bold text-foreground">{formatNaira(individualTotal)}</h2>
          <p className="mt-1 text-sm text-muted-foreground">Illustrative aggregate customer delivery cost</p>
          <div className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between text-foreground">
              <span className="text-muted-foreground">3 pickup route bases</span>
              <span>{formatNaira(indPickupBase)}</span>
            </div>
            <div className="flex justify-between text-foreground">
              <span className="text-muted-foreground">Distance components</span>
              <span>{formatNaira(indDistanceComp)}</span>
            </div>
            <div className="flex justify-between text-foreground">
              <span className="text-muted-foreground">Handling components</span>
              <span>{formatNaira(indHandlingComp)}</span>
            </div>
          </div>
        </div>
        <div className="flex justify-between font-semibold border-t border-border pt-3 mt-5 text-foreground">
          <span>Estimated total</span>
          <span>{formatNaira(individualTotal)}</span>
        </div>
      </div>

      {/* Consolidated Delivery */}
      <div className="rounded-xl border-2 border-primary bg-secondary p-5 flex flex-col justify-between">
        <div>
          <p className="text-xs font-semibold text-primary tracking-wider">CONSOLIDATED DELIVERY</p>
          <h2 className="mt-2 text-2xl font-heading font-bold text-secondary-foreground">{formatNaira(consolidatedTotal)}</h2>
          <p className="mt-1 text-sm text-muted-foreground">Illustrative customer fee after assumed subsidy</p>
          <div className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between text-secondary-foreground">
              <span className="text-muted-foreground">Van base + distance</span>
              <span>{formatNaira(consVanBase)}</span>
            </div>
            <div className="flex justify-between text-secondary-foreground">
              <span className="text-muted-foreground">Additional pickups</span>
              <span>{formatNaira(consAddPickups)}</span>
            </div>
            <div className="flex justify-between text-secondary-foreground">
              <span className="text-muted-foreground">Weight + handling</span>
              <span>{formatNaira(consWeightHandling)}</span>
            </div>
            <div className="flex justify-between text-secondary-foreground">
              <span className="text-muted-foreground">Consolidation discount</span>
              <span className="text-tertiary font-medium">{formatNaira(consDiscount)}</span>
            </div>
            <div className="flex justify-between text-secondary-foreground">
              <span className="text-muted-foreground">Platform subsidy</span>
              <span className="text-tertiary font-medium">{formatNaira(consSubsidy)}</span>
            </div>
          </div>
        </div>
        <div className="flex justify-between font-semibold border-t border-border pt-3 mt-5 text-secondary-foreground">
          <span>Estimated customer fee</span>
          <span>{formatNaira(consolidatedTotal)}</span>
        </div>
      </div>
    </div>
  );
};

const PricingBreakdown: React.FC<PricingBreakdownProps> = ({
  volumetricWeight,
  chargeableWeight,
  sellerContribution,
  estimatedMargin,
}) => {
  const formatNaira = (num: number) => {
    const prefix = num < 0 ? '-' : '';
    return `${prefix}₦${Math.abs(Math.round(num)).toLocaleString('en-US')}`;
  };

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Transparent pricing breakdown</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Chargeable weight is the higher of actual packed weight and illustrative volumetric weight.
          </p>
        </div>
        <Badge className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
          estimatedMargin < 0 ? 'bg-destructive/10 text-destructive' : 'bg-tertiary/10 text-tertiary'
        }`}>
          Est. margin: {formatNaira(estimatedMargin)}
        </Badge>
      </div>
      <div className="grid grid-cols-4 gap-4 mt-5 text-sm">
        <div className="rounded-lg bg-muted p-3">
          <p className="text-xs text-muted-foreground">Volumetric wt.</p>
          <p className="mt-1 font-heading font-bold text-foreground">{volumetricWeight.toFixed(1)} kg</p>
        </div>
        <div className="rounded-lg bg-muted p-3">
          <p className="text-xs text-muted-foreground">Chargeable wt.</p>
          <p className="mt-1 font-heading font-bold text-foreground">{chargeableWeight.toFixed(1)} kg</p>
        </div>
        <div className="rounded-lg bg-muted p-3">
          <p className="text-xs text-muted-foreground">Seller contribution</p>
          <p className="mt-1 font-heading font-bold text-foreground">{formatNaira(sellerContribution)}</p>
        </div>
        <div className="rounded-lg bg-muted p-3">
          <p className="text-xs text-muted-foreground">Estimated margin</p>
          <p className={`mt-1 font-heading font-bold ${estimatedMargin < 0 ? 'text-destructive' : 'text-tertiary'}`}>
            {formatNaira(estimatedMargin)}
          </p>
        </div>
      </div>
    </div>
  );
};

const WorkflowBanner: React.FC<{ onReview: () => void }> = ({ onReview }) => {
  return (
    <div className="rounded-xl bg-accent p-5 flex justify-between items-center border border-accent/30">
      <div>
        <p className="font-semibold text-accent-foreground">Approval workflow required before activation</p>
        <p className="mt-1 text-sm text-accent-foreground/80">
          Submit PR-LEK-011 v3 to commercial approvers after validating zone, vehicle fit, route assumptions, and subsidies.
        </p>
      </div>
      <button
        onClick={onReview}
        className="min-h-11 rounded-lg bg-primary text-primary-foreground px-4 flex items-center text-sm font-semibold hover:bg-primary/90 transition-colors shrink-0"
      >
        Review rule
      </button>
    </div>
  );
};

// --- MAIN COMPONENT ---

const DeliveryQuoteSimulator: React.FC = () => {
  // State variables
  const [pickupLocation, setPickupLocation] = useState('Ikeja, Maryland, Gbagada');
  const [destination, setDestination] = useState('Lekki Phase 1');
  const [stops, setStops] = useState('4 · 3 pickups + delivery');
  const [serviceLevel, setServiceLevel] = useState('Scheduled consolidated');
  const [packedWeight, setPackedWeight] = useState('136.0 kg · illustrative');
  const [dimensions, setDimensions] = useState('1.04 m³ · illustrative');
  const [vehicleType, setVehicleType] = useState('1.5T panel van');
  const [roadDistance, setRoadDistance] = useState('38.6 km · estimate');
  const [activeTab, setActiveTab] = useState('Quote simulator');
  const [isSaving, setIsSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Helper to parse numeric values from string inputs
  const parseNumber = (val: string): number => {
    const clean = val.replace(/[^0-9.]/g, '');
    const parsed = parseFloat(clean);
    return isNaN(parsed) ? 0 : parsed;
  };

  // Dynamic calculations based on state
  const parsedWeight = parseNumber(packedWeight) || 136.0;
  const parsedDimensions = parseNumber(dimensions) || 1.04;
  const parsedDistance = parseNumber(roadDistance) || 38.6;

  // Volumetric weight = dimensions * 200
  const volumetricWeight = parsedDimensions * 200;
  // Chargeable weight is the higher of actual packed weight and volumetric weight
  const chargeableWeight = Math.max(parsedWeight, volumetricWeight);

  // Individual Delivery Cost Calculation
  const indPickupBase = 11100;
  const indDistanceComp = parsedDistance * 227;
  const indHandlingComp = chargeableWeight * 12.7;
  const individualTotal = indPickupBase + indDistanceComp + indHandlingComp;

  // Consolidated Delivery Cost Calculation
  const consVanBase = 12992;
  const consAddPickups = 1600;
  const consWeightHandling = chargeableWeight * 30.3;
  const consDiscount = -700;
  const consSubsidy = -2000;
  const consolidatedTotal = consVanBase + consAddPickups + consWeightHandling + consDiscount + consSubsidy;

  // Recommendation metrics
  const operatingCost = consVanBase + consAddPickups + consWeightHandling + consDiscount + 500; // Operating cost is consolidated before subsidy + small margin
  const customerFee = consolidatedTotal;
  const subsidy = Math.abs(consSubsidy);
  const savings = Math.max(0, individualTotal - consolidatedTotal);

  // Margin calculation
  const sellerContribution = 0;
  const estimatedMargin = customerFee + subsidy - operatingCost;

  // Event Handlers
  const handleInputChange = (field: string, value: string) => {
    switch (field) {
      case 'pickupLocation':
        setPickupLocation(value);
        break;
      case 'destination':
        setDestination(value);
        break;
      case 'stops':
        setStops(value);
        break;
      case 'serviceLevel':
        setServiceLevel(value);
        break;
      case 'packedWeight':
        setPackedWeight(value);
        break;
      case 'dimensions':
        setDimensions(value);
        break;
      case 'vehicleType':
        setVehicleType(value);
        break;
      case 'roadDistance':
        setRoadDistance(value);
        break;
      default:
        break;
    }
  };

  const handleReset = () => {
    setPickupLocation('Ikeja, Maryland, Gbagada');
    setDestination('Lekki Phase 1');
    setStops('4 · 3 pickups + delivery');
    setServiceLevel('Scheduled consolidated');
    setPackedWeight('136.0 kg · illustrative');
    setDimensions('1.04 m³ · illustrative');
    setVehicleType('1.5T panel van');
    setRoadDistance('38.6 km · estimate');
    showToast('Inputs reset to illustrative defaults');
  };

  const handleSaveScenario = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      showToast('Illustrative scenario saved successfully!');
    }, 1200);
  };

  const handleNavigation = (tab: string) => {
    setActiveTab(tab);
  };

  const handleReviewRule = () => {
    setActiveTab('Pricing Rule Editor');
    showToast('Navigated to Pricing Rule Editor');
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative text-foreground">
      {/* Toast Notification */}
      {toastMessage && (
        <NotificationRegion className="fixed bottom-5 right-5 z-50 bg-primary text-primary-foreground px-4 py-3 rounded-xl shadow-lg flex items-center gap-2 animate-bounce">
          <Icon icon="lucide:info" className="w-5 h-5" />
          <span className="text-sm font-semibold">{toastMessage}</span>
        </NotificationRegion>
      )}

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar activeTab={activeTab} onNavigate={handleNavigation} />

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col min-h-screen">
          {/* Header */}
          <Header onReset={handleReset} onSave={handleSaveScenario} isSaving={isSaving} />

          {/* Main Body */}
          <div className="p-7 max-w-[1600px] w-full mx-auto space-y-6 flex-1">
            {activeTab === 'Quote simulator' ? (
              <>
                {/* Alert Banner */}
                <AlertBanner />

                {/* Two-Column Layout */}
                <div className="grid grid-cols-12 gap-6">
                  {/* Left Column: Inputs & Rules */}
                  <section className="col-span-12 lg:col-span-5 space-y-5">
                    <RouteInputsForm
                      pickupLocation={pickupLocation}
                      destination={destination}
                      stops={stops}
                      serviceLevel={serviceLevel}
                      packedWeight={packedWeight}
                      dimensions={dimensions}
                      vehicleType={vehicleType}
                      roadDistance={roadDistance}
                      onChange={handleInputChange}
                    />
                    <HandlingRequirements />
                    <DraftRuleCard />
                  </section>

                  {/* Right Column: Recommendations & Pricing */}
                  <section className="col-span-12 lg:col-span-7 space-y-5">
                    <RecommendationCard
                      operatingCost={operatingCost}
                      customerFee={customerFee}
                      subsidy={subsidy}
                      savings={savings}
                    />
                    <ComparisonSection
                      individualTotal={individualTotal}
                      consolidatedTotal={consolidatedTotal}
                      roadDistance={parsedDistance}
                      chargeableWeight={chargeableWeight}
                    />
                    <PricingBreakdown
                      volumetricWeight={volumetricWeight}
                      chargeableWeight={chargeableWeight}
                      sellerContribution={sellerContribution}
                      estimatedMargin={estimatedMargin}
                    />
                    <WorkflowBanner onReview={handleReviewRule} />
                  </section>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center bg-card rounded-xl border border-border p-10">
                <Icon icon="lucide:construction" className="w-16 h-16 text-primary mb-4" />
                <h2 className="text-2xl font-heading font-bold text-foreground">{activeTab}</h2>
                <p className="text-muted-foreground mt-2 max-w-md">
                  This section is currently under construction. Use the sidebar to navigate back to the fully functional "Quote simulator".
                </p>
                <button
                  onClick={() => setActiveTab('Quote simulator')}
                  className="mt-6 min-h-11 rounded-lg bg-primary text-primary-foreground px-6 text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  Back to Quote Simulator
                </button>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DeliveryQuoteSimulator;