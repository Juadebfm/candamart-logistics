import { NotificationRegion, Modal } from '../components/ui';
import { Input, Badge, Table } from '../components/ui';
import React, { useState, useRef } from 'react';
import { Icon } from '@iconify/react';

// ==========================================
// TYPES & INTERFACES
// ==========================================

interface CataloguePart {
  name: string;
  productWeight: number;
  packagingWeight: number;
  length: number;
  width: number;
  height: number;
}

interface SidebarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
}

interface HeaderProps {
  onReset: () => void;
  onSaveScenario: () => void;
}

interface PackageInputsProps {
  productWeight: number;
  packagingWeight: number;
  length: number;
  width: number;
  height: number;
  volumetricDivisor: number;
  isDivisorDropdownOpen: boolean;
  selectedPartName: string;
  onProductWeightChange: (val: number) => void;
  onPackagingWeightChange: (val: number) => void;
  onLengthChange: (val: number) => void;
  onWidthChange: (val: number) => void;
  onHeightChange: (val: number) => void;
  onToggleDivisorDropdown: () => void;
  onDivisorSelect: (val: number) => void;
  onChooseCataloguePart: () => void;
}

interface CalculationResultsProps {
  productWeight: number;
  packagingWeight: number;
  length: number;
  width: number;
  height: number;
  volumetricDivisor: number;
}

// ==========================================
// PRE-DEFINED CATALOGUE PARTS
// ==========================================

const CATALOGUE_PARTS: CataloguePart[] = [
  {
    name: "Toyota Corolla front brake disc",
    productWeight: 6.8,
    packagingWeight: 0.8,
    length: 31,
    width: 31,
    height: 10,
  },
  {
    name: "Heavy Duty Car Battery (12V)",
    productWeight: 18.5,
    packagingWeight: 1.2,
    length: 28,
    width: 18,
    height: 20,
  },
  {
    name: "Alloy Wheel Rim (18-inch)",
    productWeight: 11.0,
    packagingWeight: 1.5,
    length: 48,
    width: 48,
    height: 25,
  },
  {
    name: "Windshield Wiper Set (Pair)",
    productWeight: 0.4,
    packagingWeight: 0.2,
    length: 65,
    width: 5,
    height: 5,
  },
  {
    name: "Engine Block (V6 Bare)",
    productWeight: 85.0,
    packagingWeight: 15.0,
    length: 80,
    width: 60,
    height: 50,
  }
];

// ==========================================
// SUB-COMPONENTS
// ==========================================

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView }) => {
  return (
    <aside className="w-72 shrink-0 border-r border-border bg-card p-4 flex flex-col h-screen sticky top-0">
      <div className="flex items-center gap-3 px-2 mb-8">
        <div className="h-10 w-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-heading font-bold">
          C
        </div>
        <div>
          <p className="font-heading font-bold text-foreground">CADNA MART</p>
          <p className="text-xs text-muted-foreground">Logistics Portal</p>
        </div>
      </div>
      <nav className="space-y-6 text-sm flex-1">
        <div>
          <p className="px-3 mb-2 text-xs font-semibold tracking-wider text-muted-foreground">OPERATIONS</p>
          <button
            onClick={() => setCurrentView('overview')}
            className={`w-full min-h-10 px-3 rounded-lg flex items-center gap-3 transition-colors text-left ${
              currentView === 'overview'
                ? 'bg-secondary text-secondary-foreground font-semibold'
                : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
            }`}
          >
            <Icon icon="lucide:layout-dashboard" className="text-lg" />
            Overview
          </button>
        </div>
        <div>
          <p className="px-3 mb-2 text-xs font-semibold tracking-wider text-muted-foreground">RESOURCES</p>
          <button
            onClick={() => setCurrentView('catalogue')}
            className={`w-full min-h-10 px-3 rounded-lg flex items-center gap-3 transition-colors text-left mb-1 ${
              currentView === 'catalogue'
                ? 'bg-secondary text-secondary-foreground font-semibold'
                : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
            }`}
          >
            <Icon icon="lucide:scale" className="text-lg" />
            Weight &amp; Dimensions
          </button>
          <button
            onClick={() => setCurrentView('calculator')}
            className={`w-full min-h-10 px-3 rounded-lg flex items-center gap-3 transition-colors text-left ${
              currentView === 'calculator'
                ? 'bg-secondary text-secondary-foreground font-semibold'
                : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
            }`}
          >
            <Icon icon="lucide:calculator" className="text-lg" />
            Weight Calculator
          </button>
        </div>
      </nav>
      <div className="border-t border-border pt-4 text-xs text-muted-foreground">
        <p className="px-2">v2.4.1-production</p>
      </div>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({ onReset, onSaveScenario }) => {
  return (
    <header className="h-20 border-b border-border bg-card px-8 flex items-center justify-between">
      <p className="text-sm text-muted-foreground">
        Resources <span className="px-2">/</span>
        <span className="text-foreground font-medium">Shipping Weight Calculator</span>
      </p>
      <div className="flex gap-3">
        <button
          onClick={onReset}
          className="h-11 px-4 rounded-lg border border-border text-sm font-semibold text-foreground hover:bg-muted/50 transition-colors flex items-center gap-2"
        >
          <Icon icon="lucide:rotate-ccw" className="text-base" />
          Reset
        </button>
        <button
          onClick={onSaveScenario}
          className="h-11 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
        >
          <Icon icon="lucide:save" className="text-base" />
          Save illustrative scenario
        </button>
      </div>
    </header>
  );
};

const PackageInputs: React.FC<PackageInputsProps> = ({
  productWeight,
  packagingWeight,
  length,
  width,
  height,
  volumetricDivisor,
  isDivisorDropdownOpen,
  selectedPartName,
  onProductWeightChange,
  onPackagingWeightChange,
  onLengthChange,
  onWidthChange,
  onHeightChange,
  onToggleDivisorDropdown,
  onDivisorSelect,
  onChooseCataloguePart,
}) => {
  const dropdownRef = useRef<HTMLDivElement>(null);

  return (
    <section className="col-span-3 rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Package inputs</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {selectedPartName ? `${selectedPartName} — illustrative scenario` : "Custom configuration"}
          </p>
        </div>
        <button
          onClick={onChooseCataloguePart}
          className="text-sm text-primary font-semibold hover:underline flex items-center gap-1 cursor-pointer"
        >
          <Icon icon="lucide:search" className="text-base" />
          Choose catalogue part
        </button>
      </div>

      <div className="grid grid-cols-2 gap-5 mt-6">
        <label className="text-sm font-semibold text-foreground block">
          Product weight (kg)
          <Input
            type="number"
            step="0.1"
            min="0"
            value={productWeight || ''}
            onChange={(e) => onProductWeightChange(parseFloat(e.target.value) || 0)}
            className="mt-2 w-full h-11 rounded-lg border border-input px-3 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
          />
        </label>
        <label className="text-sm font-semibold text-foreground block">
          Packaging weight (kg)
          <Input
            type="number"
            step="0.1"
            min="0"
            value={packagingWeight || ''}
            onChange={(e) => onPackagingWeightChange(parseFloat(e.target.value) || 0)}
            className="mt-2 w-full h-11 rounded-lg border border-input px-3 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
          />
        </label>
      </div>

      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-lg font-heading font-semibold text-foreground">Package dimensions</h2>
            <p className="mt-1 text-sm text-muted-foreground">Centimetres, measured at outer packaging.</p>
          </div>
          <Badge className="rounded-full bg-muted text-muted-foreground px-3 py-1 text-xs font-semibold h-fit">
            Illustrative
          </Badge>
        </div>
        <div className="grid grid-cols-3 gap-4 mt-5">
          <label className="text-sm font-semibold text-foreground block">
            Length (cm)
            <Input
              type="number"
              min="0"
              value={length || ''}
              onChange={(e) => onLengthChange(parseFloat(e.target.value) || 0)}
              className="mt-2 w-full h-11 rounded-lg border border-input px-3 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
            />
          </label>
          <label className="text-sm font-semibold text-foreground block">
            Width (cm)
            <Input
              type="number"
              min="0"
              value={width || ''}
              onChange={(e) => onWidthChange(parseFloat(e.target.value) || 0)}
              className="mt-2 w-full h-11 rounded-lg border border-input px-3 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
            />
          </label>
          <label className="text-sm font-semibold text-foreground block">
            Height (cm)
            <Input
              type="number"
              min="0"
              value={height || ''}
              onChange={(e) => onHeightChange(parseFloat(e.target.value) || 0)}
              className="mt-2 w-full h-11 rounded-lg border border-input px-3 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
            />
          </label>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-border relative" ref={dropdownRef}>
        <label className="text-sm font-semibold text-foreground block">
          Carrier volumetric divisor
          <button
            type="button"
            onClick={onToggleDivisorDropdown}
            className="mt-2 w-full h-11 rounded-lg border border-input px-3 flex justify-between items-center text-left font-mono text-sm bg-background text-foreground hover:bg-muted/30 transition-colors"
          >
            <span>{volumetricDivisor.toLocaleString()} cm³/kg</span>
            <Icon icon="lucide:chevron-down" className="text-lg text-muted-foreground" />
          </button>
        </label>

        {isDivisorDropdownOpen && (
          <div className="absolute left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-lg z-10 overflow-hidden">
            <ul className="py-1 text-sm font-mono">
              {[4000, 5000, 6000].map((divisor) => (
                <li key={divisor}>
                  <button
                    type="button"
                    onClick={() => onDivisorSelect(divisor)}
                    className="w-full px-4 py-2 text-left hover:bg-secondary hover:text-secondary-foreground transition-colors flex justify-between items-center"
                  >
                    <span>{divisor.toLocaleString()} cm³/kg</span>
                    {volumetricDivisor === divisor && (
                      <Icon icon="lucide:check" className="text-primary" />
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-4 rounded-lg bg-secondary p-4 flex gap-3">
          <Icon icon="lucide:info" className="text-primary text-lg shrink-0 mt-0.5" />
          <p className="text-sm text-secondary-foreground">
            Volumetric divisors vary by carrier and service. Confirm the contracted divisor before releasing a price.
          </p>
        </div>
      </div>
    </section>
  );
};

const CalculationResults: React.FC<CalculationResultsProps> = ({
  productWeight,
  packagingWeight,
  length,
  width,
  height,
  volumetricDivisor,
}) => {
  const actualPackedWeight = parseFloat((productWeight + packagingWeight).toFixed(2));
  const packageVolume = length * width * height;
  const volumetricWeight = parseFloat((packageVolume / volumetricDivisor).toFixed(2));
  const chargeableWeight = Math.max(actualPackedWeight, volumetricWeight);

  // Determine suggested vehicle based on chargeable weight
  let suggestedVehicle = "Motorcycle or consolidated van";
  let vehicleDesc = "Weight is suitable for standard delivery; route and handling rules still apply.";
  let vehicleIcon = "lucide:bike";

  if (chargeableWeight > 10 && chargeableWeight <= 50) {
    suggestedVehicle = "Standard Delivery Van";
    vehicleDesc = "Ideal for medium-sized parcels. Fits standard courier routes.";
    vehicleIcon = "lucide:truck";
  } else if (chargeableWeight > 50 && chargeableWeight <= 200) {
    suggestedVehicle = "L3H2 Large Van / Sprinter";
    vehicleDesc = "Requires heavy-lifting assistance or tail-lift vehicle options.";
    vehicleIcon = "lucide:truck";
  } else if (chargeableWeight > 200) {
    suggestedVehicle = "Rigid Truck / Heavy Freight";
    vehicleDesc = "Palletized shipment required. Special handling and freight rates apply.";
    vehicleIcon = "lucide:container";
  }

  return (
    <section className="col-span-2 space-y-5">
      {/* Chargeable Weight Card */}
      <div className="rounded-xl bg-primary text-primary-foreground p-6 shadow-md relative overflow-hidden">
        <div className="absolute right-0 bottom-0 translate-x-6 translate-y-6 opacity-10">
          <Icon icon="lucide:scale" className="w-40 h-40" />
        </div>
        <p className="text-xs font-semibold opacity-80 tracking-wider">CHARGEABLE WEIGHT</p>
        <p className="mt-2 font-heading text-4xl font-bold">{chargeableWeight.toFixed(1)} kg</p>
        <p className="mt-2 text-sm opacity-80">Higher of actual packed weight and volumetric weight</p>
        <div className="mt-6 pt-5 border-t border-background/20 grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs opacity-80">Actual packed</p>
            <p className="mt-1 text-lg font-bold">{actualPackedWeight.toFixed(1)} kg</p>
          </div>
          <div>
            <p className="text-xs opacity-80">Volumetric</p>
            <p className="mt-1 text-lg font-bold">{volumetricWeight.toFixed(1)} kg</p>
          </div>
        </div>
      </div>

      {/* Suggested Vehicle Card */}
      <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
        <div className="flex gap-3">
          <div className="h-10 w-10 rounded-lg bg-secondary text-primary flex items-center justify-center shrink-0">
            <Icon icon={vehicleIcon} className="text-xl" />
          </div>
          <div>
            <p className="text-xs font-semibold text-muted-foreground">SUGGESTED VEHICLE</p>
            <p className="mt-1 font-heading text-lg font-semibold text-foreground">{suggestedVehicle}</p>
            <p className="mt-1 text-xs text-muted-foreground">{vehicleDesc}</p>
          </div>
        </div>
      </div>

      {/* Calculation Breakdown Card */}
      <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
        <h2 className="text-lg font-heading font-semibold text-foreground">Calculation breakdown</h2>
        <div className="mt-4 space-y-4 text-sm">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Product weight + packaging</span>
            <span className="font-mono font-semibold text-foreground">
              {productWeight} + {packagingWeight} = {actualPackedWeight} kg
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Package volume</span>
            <span className="font-mono font-semibold text-foreground">
              {length} × {width} × {height} = {packageVolume.toLocaleString()} cm³
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Volumetric weight</span>
            <span className="font-mono font-semibold text-foreground">
              {packageVolume.toLocaleString()} ÷ {volumetricDivisor.toLocaleString()} = {volumetricWeight} kg
            </span>
          </div>
          <div className="border-t border-border pt-4 flex justify-between items-center">
            <span className="font-semibold text-foreground">Chargeable weight</span>
            <span className="font-mono font-bold text-primary">
              max({actualPackedWeight}, {volumetricWeight}) = {chargeableWeight} kg
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

const MeasurementIntegrity: React.FC = () => {
  return (
    <section className="mt-6 rounded-xl border border-border bg-card p-6 shadow-sm">
      <h2 className="text-lg font-heading font-semibold text-foreground">Measurement integrity</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-4 text-sm">
        <div className="rounded-lg bg-muted p-4 border border-border/50">
          <div className="flex items-center gap-2">
            <Icon icon="lucide:badge-check" className="text-tertiary text-xl" />
            <p className="font-semibold text-foreground">Physical measurements</p>
          </div>
          <p className="mt-2 text-muted-foreground">
            Use for final pricing after facility verification. Highly reliable and legally binding for freight contracts.
          </p>
        </div>
        <div className="rounded-lg bg-secondary p-4 border border-primary/10">
          <div className="flex items-center gap-2">
            <Icon icon="lucide:file-text" className="text-primary text-xl" />
            <p className="font-semibold text-secondary-foreground">Manufacturer values</p>
          </div>
          <p className="mt-2 text-muted-foreground">
            Validate packaging assumptions before dispatch. Good for pre-quotes but subject to minor variations.
          </p>
        </div>
        <div className="rounded-lg bg-accent p-4 border border-destructive/10">
          <div className="flex items-center gap-2">
            <Icon icon="lucide:circle-alert" className="text-destructive text-xl" />
            <p className="font-semibold text-accent-foreground">Seller and system estimates</p>
          </div>
          <p className="mt-2 text-accent-foreground/80">
            Never represent as physically verified measurements. Always flag as high-risk for pricing adjustments.
          </p>
        </div>
      </div>
    </section>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const ShippingWeightCalculator: React.FC = () => {
  // State variables
  const [productWeight, setProductWeight] = useState<number>(6.8);
  const [packagingWeight, setPackagingWeight] = useState<number>(0.8);
  const [length, setLength] = useState<number>(31);
  const [width, setWidth] = useState<number>(31);
  const [height, setHeight] = useState<number>(10);
  const [volumetricDivisor, setVolumetricDivisor] = useState<number>(5000);
  const [isDivisorDropdownOpen, setIsDivisorDropdownOpen] = useState<boolean>(false);
  const [currentView, setCurrentView] = useState<string>("calculator");
  const [selectedPartName, setSelectedPartName] = useState<string>("Toyota Corolla front brake disc");

  // Modal state for choosing catalogue part
  const [isCatalogueModalOpen, setIsCatalogueModalOpen] = useState<boolean>(false);

  // Notification state for saved scenarios
  const [notification, setNotification] = useState<string | null>(null);

  // Event handlers
  const handleProductWeightChange = (val: number) => setProductWeight(val);
  const handlePackagingWeightChange = (val: number) => setPackagingWeight(val);
  const handleLengthChange = (val: number) => setLength(val);
  const handleWidthChange = (val: number) => setWidth(val);
  const handleHeightChange = (val: number) => setHeight(val);

  const toggleDivisorDropdown = () => {
    setIsDivisorDropdownOpen(!isDivisorDropdownOpen);
  };

  const handleDivisorSelect = (val: number) => {
    setVolumetricDivisor(val);
    setIsDivisorDropdownOpen(false);
  };

  const handleReset = () => {
    setProductWeight(6.8);
    setPackagingWeight(0.8);
    setLength(31);
    setWidth(31);
    setHeight(10);
    setVolumetricDivisor(5000);
    setSelectedPartName("Toyota Corolla front brake disc");
    showNotification("Calculator reset to default illustrative values.");
  };

  const handleSaveScenario = () => {
    const scenario = {
      partName: selectedPartName || "Custom Scenario",
      productWeight,
      packagingWeight,
      length,
      width,
      height,
      volumetricDivisor,
      savedAt: new Date().toLocaleTimeString(),
    };
    localStorage.setItem("saved_shipping_scenario", JSON.stringify(scenario));
    showNotification(`Scenario "${scenario.partName}" saved successfully!`);
  };

  const handleChooseCataloguePart = () => {
    setIsCatalogueModalOpen(true);
  };

  const selectCataloguePart = (part: CataloguePart) => {
    setProductWeight(part.productWeight);
    setPackagingWeight(part.packagingWeight);
    setLength(part.length);
    setWidth(part.width);
    setHeight(part.height);
    setSelectedPartName(part.name);
    setIsCatalogueModalOpen(false);
    showNotification(`Loaded dimensions for: ${part.name}`);
  };

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative text-foreground">
      {/* Notification Toast */}
      {notification && (
        <NotificationRegion className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-lg shadow-xl flex items-center gap-2 animate-bounce">
          <Icon icon="lucide:info" className="text-primary text-lg" />
          <span className="text-sm font-medium">{notification}</span>
        </NotificationRegion>
      )}

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar currentView={currentView} setCurrentView={setCurrentView} />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto">
          {/* Header */}
          <Header onReset={handleReset} onSaveScenario={handleSaveScenario} />

          {currentView === 'calculator' && (
            <div className="p-8 max-w-[1280px] mx-auto">
              {/* Title Section */}
              <div className="mb-7">
                <p className="text-sm font-semibold text-primary">PRICING SUPPORT</p>
                <h1 className="mt-1 text-2xl font-heading font-bold text-foreground">Shipping Weight Calculator</h1>
                <p className="mt-2 text-sm text-muted-foreground">
                  Estimate chargeable weight for delivery planning. Inputs and results below are illustrative; verify physical measurements before final pricing.
                </p>
              </div>

              {/* Main Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                {/* Left Column: Inputs */}
                <PackageInputs
                  productWeight={productWeight}
                  packagingWeight={packagingWeight}
                  length={length}
                  width={width}
                  height={height}
                  volumetricDivisor={volumetricDivisor}
                  isDivisorDropdownOpen={isDivisorDropdownOpen}
                  selectedPartName={selectedPartName}
                  onProductWeightChange={handleProductWeightChange}
                  onPackagingWeightChange={handlePackagingWeightChange}
                  onLengthChange={handleLengthChange}
                  onWidthChange={handleWidthChange}
                  onHeightChange={handleHeightChange}
                  onToggleDivisorDropdown={toggleDivisorDropdown}
                  onDivisorSelect={handleDivisorSelect}
                  onChooseCataloguePart={handleChooseCataloguePart}
                />

                {/* Right Column: Results */}
                <CalculationResults
                  productWeight={productWeight}
                  packagingWeight={packagingWeight}
                  length={length}
                  width={width}
                  height={height}
                  volumetricDivisor={volumetricDivisor}
                />
              </div>

              {/* Footer Section */}
              <MeasurementIntegrity />
            </div>
          )}

          {currentView === 'overview' && (
            <div className="p-8 max-w-[1280px] mx-auto">
              <h1 className="text-2xl font-heading font-bold mb-4">Logistics Overview</h1>
              <p className="text-muted-foreground mb-6">
                Welcome to the Cadna Mart Logistics Portal. Here is a quick summary of your active tools and resources.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border border-border rounded-xl p-6 bg-card shadow-sm">
                  <h2 className="text-lg font-semibold mb-2 flex items-center gap-2">
                    <Icon icon="lucide:calculator" className="text-primary" />
                    Weight Calculator
                  </h2>
                  <p className="text-sm text-muted-foreground mb-4">
                    Quickly calculate actual vs. volumetric shipping weights to optimize carrier selection.
                  </p>
                  <button
                    onClick={() => setCurrentView('calculator')}
                    className="text-sm text-primary font-semibold hover:underline"
                  >
                    Open Calculator &rarr;
                  </button>
                </div>
                <div className="border border-border rounded-xl p-6 bg-card shadow-sm">
                  <h2 className="text-lg font-semibold mb-2 flex items-center gap-2">
                    <Icon icon="lucide:scale" className="text-primary" />
                    Weight &amp; Dimensions Catalogue
                  </h2>
                  <p className="text-sm text-muted-foreground mb-4">
                    Browse pre-defined parts and standard packaging specifications.
                  </p>
                  <button
                    onClick={() => setCurrentView('catalogue')}
                    className="text-sm text-primary font-semibold hover:underline"
                  >
                    View Catalogue &rarr;
                  </button>
                </div>
              </div>
            </div>
          )}

          {currentView === 'catalogue' && (
            <div className="p-8 max-w-[1280px] mx-auto">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h1 className="text-2xl font-heading font-bold">Weight &amp; Dimensions Catalogue</h1>
                  <p className="text-muted-foreground text-sm mt-1">
                    Standardized specifications for common automotive parts.
                  </p>
                </div>
              </div>
              <div className="border border-border rounded-xl overflow-hidden bg-card shadow-sm">
                <Table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-muted text-muted-foreground text-xs font-semibold uppercase tracking-wider border-b border-border">
                      <th className="p-4">Part Name</th>
                      <th className="p-4">Product Wt (kg)</th>
                      <th className="p-4">Pkg Wt (kg)</th>
                      <th className="p-4">Dimensions (L x W x H cm)</th>
                      <th className="p-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-sm">
                    {CATALOGUE_PARTS.map((part, idx) => (
                      <tr key={idx} className="hover:bg-muted/30 transition-colors">
                        <td className="p-4 font-medium text-foreground">{part.name}</td>
                        <td className="p-4 font-mono">{part.productWeight} kg</td>
                        <td className="p-4 font-mono">{part.packagingWeight} kg</td>
                        <td className="p-4 font-mono">
                          {part.length} x {part.width} x {part.height}
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => {
                              selectCataloguePart(part);
                              setCurrentView('calculator');
                            }}
                            className="px-3 py-1.5 bg-primary text-primary-foreground text-xs font-semibold rounded-md hover:opacity-90 transition-opacity"
                          >
                            Load in Calculator
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Catalogue Selection Modal */}
      {isCatalogueModalOpen && (
        <Modal onClose={() => setIsCatalogueModalOpen(false)} label="Select Catalogue Part">
          <div className="bg-card border border-border rounded-xl max-w-2xl w-full shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-border flex justify-between items-center">
              <h3 className="text-lg font-heading font-bold text-foreground">Select Catalogue Part</h3>
              <button
                onClick={() => setIsCatalogueModalOpen(false)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Icon icon="lucide:x" className="text-xl" />
              </button>
            </div>
            <div className="p-6 max-h-[400px] overflow-y-auto space-y-3">
              {CATALOGUE_PARTS.map((part, idx) => (
                <div
                  key={idx}
                  onClick={() => selectCataloguePart(part)}
                  className="p-4 border border-border rounded-lg hover:border-primary hover:bg-secondary/30 cursor-pointer transition-all flex justify-between items-center"
                >
                  <div>
                    <p className="font-semibold text-foreground">{part.name}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Weight: {part.productWeight}kg (+{part.packagingWeight}kg pkg) | Dimensions: {part.length}x{part.width}x{part.height}cm
                    </p>
                  </div>
                  <Icon icon="lucide:chevron-right" className="text-muted-foreground text-lg" />
                </div>
              ))}
            </div>
            <div className="p-6 border-t border-border bg-muted/30 flex justify-end">
              <button
                onClick={() => setIsCatalogueModalOpen(false)}
                className="px-4 py-2 border border-border rounded-lg text-sm font-semibold text-foreground hover:bg-muted/50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default ShippingWeightCalculator;