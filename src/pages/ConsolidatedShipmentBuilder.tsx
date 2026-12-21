import { NotificationRegion, Modal } from '../components/ui';
import { Badge, Select, Input } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';

// ==========================================
// TYPES & INTERFACES
// ==========================================

interface Order {
  id: string;
  customer: string;
  route: string;
  count: number;
  weight: number;
  volume: number; // in m³
  status: string;
}

interface SequenceStep {
  id: number;
  location: string;
  time: string;
  details: string;
}

interface VehicleInfo {
  maxWeight: number; // in kg
  maxVolume: number; // in m³
  cost: number;
  saving: number;
}

// ==========================================
// SUB-COMPONENTS
// ==========================================

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentTab, setCurrentTab }) => {
  const navItems = [
    { name: 'Overview', icon: 'lucide:layout-dashboard', key: 'overview' },
    { name: 'Orders & Shipments', icon: 'lucide:package', key: 'orders' },
    { name: 'Delivery Planning', icon: 'lucide:route', key: 'planning' },
    { name: 'Fleet Management', icon: 'lucide:truck', key: 'fleet' },
  ];

  return (
    <aside className="w-64 shrink-0 border-r border-border bg-card p-4 flex flex-col justify-between min-h-screen">
      <div>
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
          {navItems.map((item) => (
            <button
              key={item.key}
              onClick={() => setCurrentTab(item.key)}
              className={`w-full min-h-11 rounded-lg px-3 flex items-center gap-3 font-semibold transition-colors ${
                currentTab === item.key
                  ? 'bg-secondary text-secondary-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <Icon icon={item.icon} className="w-5 h-5" />
              {item.name}
            </button>
          ))}
        </nav>
      </div>
      <div className="p-2 border-t border-border pt-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
            OO
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-semibold text-foreground truncate">Oluwaseun O.</p>
            <p className="text-[10px] text-muted-foreground truncate">Logistics Lead</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

interface HeaderProps {
  onSaveDraft: () => void;
  onConfirmPlan: () => void;
  isSaving: boolean;
  isConfirming: boolean;
}

const Header: React.FC<HeaderProps> = ({ onSaveDraft, onConfirmPlan, isSaving, isConfirming }) => {
  return (
    <header className="h-20 border-b border-border bg-card px-7 flex items-center justify-between">
      <div className="text-sm text-muted-foreground">
        Delivery planning <span className="px-2">/</span>
        <span className="font-medium text-foreground">Consolidated shipment builder</span>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onSaveDraft}
          disabled={isSaving || isConfirming}
          className="min-h-11 px-4 rounded-lg border border-border text-sm font-semibold hover:bg-muted transition-colors flex items-center gap-2 disabled:opacity-50"
        >
          {isSaving && <Icon icon="lucide:loader-2" className="animate-spin w-4 h-4" />}
          {isSaving ? 'Saving...' : 'Save draft'}
        </button>
        <button
          onClick={onConfirmPlan}
          disabled={isSaving || isConfirming}
          className="min-h-11 rounded-lg bg-primary text-primary-foreground px-4 flex items-center text-sm font-semibold hover:opacity-90 transition-opacity gap-2 disabled:opacity-50"
        >
          {isConfirming && <Icon icon="lucide:loader-2" className="animate-spin w-4 h-4" />}
          {isConfirming ? 'Reviewing...' : 'Review plan'}
        </button>
      </div>
    </header>
  );
};

interface EligibleOrdersProps {
  orders: Order[];
  selectedOrderIds: string[];
  onToggleSelection: (id: string) => void;
  onOpenAddModal: () => void;
}

const EligibleOrders: React.FC<EligibleOrdersProps> = ({
  orders,
  selectedOrderIds,
  onToggleSelection,
  onOpenAddModal,
}) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">1. Eligible seller orders</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Group compatible orders for the Lekki Phase 1 delivery window.
          </p>
        </div>
        <button
          onClick={onOpenAddModal}
          className="h-10 px-3 rounded-lg border border-border text-sm font-semibold hover:bg-muted transition-colors flex items-center gap-2"
        >
          <Icon icon="lucide:plus" className="w-4 h-4" />
          Add eligible order
        </button>
      </div>
      <div className="mt-4 divide-y divide-border">
        {orders.map((order) => {
          const isSelected = selectedOrderIds.includes(order.id);
          return (
            <div
              key={order.id}
              onClick={() => onToggleSelection(order.id)}
              className="py-4 flex items-center gap-4 cursor-pointer hover:bg-muted/30 px-2 rounded-lg transition-colors"
            >
              <div
                className={`h-5 w-5 rounded border-2 flex items-center justify-center transition-colors ${
                  isSelected
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-input bg-transparent'
                }`}
              >
                {isSelected && <Icon icon="lucide:check" className="text-xs" />}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm text-foreground">
                  {order.id} · {order.customer}
                </p>
                <p className="text-xs text-muted-foreground">
                  {order.route} · {order.count} seller orders · {order.weight} kg · {order.volume} m³
                </p>
              </div>
              <Badge
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  order.status.includes('Ready')
                    ? 'bg-tertiary text-tertiary-foreground'
                    : 'bg-accent text-accent-foreground'
                }`}
              >
                {order.status}
              </Badge>
            </div>
          );
        })}
      </div>
    </div>
  );
};

interface PickupSequenceProps {
  sequence: SequenceStep[];
  onMoveStep: (id: number, direction: 'up' | 'down') => void;
}

const PickupSequence: React.FC<PickupSequenceProps> = ({ sequence, onMoveStep }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-heading font-semibold text-foreground">2. Pickup sequence &amp; handling</h2>
      <div className="mt-4 space-y-3">
        {sequence.map((step, index) => (
          <div key={step.id} className="rounded-lg bg-muted p-4 flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold text-sm">
              {index + 1}
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-foreground">
                {step.location} · {step.time}
              </p>
              <p className="text-xs text-muted-foreground">{step.details}</p>
            </div>
            <div className="flex gap-1">
              {index > 0 && (
                <button
                  onClick={() => onMoveStep(step.id, 'up')}
                  className="text-primary text-xs font-semibold hover:underline px-2 py-1"
                >
                  Up
                </button>
              )}
              {index < sequence.length - 1 && (
                <button
                  onClick={() => onMoveStep(step.id, 'down')}
                  className="text-primary text-xs font-semibold hover:underline px-2 py-1"
                >
                  Down
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

interface VehicleCostReviewProps {
  selectedVehicle: string;
  onVehicleChange: (vehicle: string) => void;
  vehicles: Record<string, VehicleInfo>;
  totalWeight: number;
  totalVolume: number;
}

const VehicleCostReview: React.FC<VehicleCostReviewProps> = ({
  selectedVehicle,
  onVehicleChange,
  vehicles,
  totalWeight,
  totalVolume,
}) => {
  const currentVehicle = vehicles[selectedVehicle] || vehicles['1.5T panel van'];

  const weightPct = Math.min(100, Math.round((totalWeight / currentVehicle.maxWeight) * 100));
  const volumePct = Number(((totalVolume / currentVehicle.maxVolume) * 100).toFixed(1));

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">3. Vehicle and cost review</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Select only after capacity and cargo compatibility checks.
          </p>
        </div>
        <div className="relative">
          <Select
            value={selectedVehicle}
            onChange={(e) => onVehicleChange(e.target.value)}
            className="h-10 rounded-lg border border-input bg-card px-3 text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer appearance-none pr-8"
          >
            {Object.keys(vehicles).map((vName) => (
              <option key={vName} value={vName}>
                {vName}
              </option>
            ))}
          </Select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-muted-foreground">
            <Icon icon="lucide:chevron-down" className="w-4 h-4" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-4">
        <div className="rounded-lg bg-secondary p-4">
          <p className="text-xs text-muted-foreground">Weight utilization</p>
          <p className="mt-1 text-xl font-heading font-bold text-foreground">
            {weightPct}% <span className="text-xs font-normal text-muted-foreground">/ {currentVehicle.maxWeight} kg</span>
          </p>
          <div className="mt-3 h-2 rounded-full bg-card overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${weightPct}%` }}
            ></div>
          </div>
        </div>

        <div className="rounded-lg bg-secondary p-4">
          <p className="text-xs text-muted-foreground">Volume utilization</p>
          <p className="mt-1 text-xl font-heading font-bold text-foreground">
            {volumePct}% <span className="text-xs font-normal text-muted-foreground">({totalVolume} / {currentVehicle.maxVolume} m³)</span>
          </p>
          <div className="mt-3 h-2 rounded-full bg-card overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${Math.min(volumePct, 100)}%` }}
            ></div>
          </div>
        </div>

        <div className="rounded-lg bg-secondary p-4">
          <p className="text-xs text-muted-foreground">Estimated operating cost</p>
          <p className="mt-1 text-xl font-heading font-bold text-foreground">
            ₦{currentVehicle.cost.toLocaleString()}
          </p>
          <p className="mt-2 text-xs text-tertiary font-semibold">
            ₦{currentVehicle.saving.toLocaleString()} estimated saving
          </p>
        </div>
      </div>
    </div>
  );
};

interface ValidationWarningsProps {
  warnings: string[];
}

const ValidationWarnings: React.FC<ValidationWarningsProps> = ({ warnings }) => {
  if (warnings.length === 0) return null;

  return (
    <div className="rounded-xl bg-accent p-5">
      <div className="flex gap-3">
        <Icon icon="lucide:circle-alert" className="text-destructive text-xl shrink-0 mt-0.5" />
        <div>
          <h2 className="font-heading font-semibold text-foreground">Validation warnings</h2>
          <ul className="mt-3 space-y-3 text-sm text-foreground">
            {warnings.map((warning, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-destructive shrink-0 mt-1.5"></span>
                <span>{warning}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

interface PlanChecksProps {
  checks: { label: string; status: 'Within limit' | 'None detected' | 'Confirmed' | 'Available' | 'Exceeded' | 'Pending' }[];
  deliveryCharge: number;
}

const PlanChecks: React.FC<PlanChecksProps> = ({ checks, deliveryCharge }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-heading font-semibold text-foreground">Plan checks</h2>
      <div className="mt-4 space-y-3 text-sm">
        {checks.map((check, idx) => {
          const isSuccess = ['Within limit', 'None detected', 'Confirmed', 'Available'].includes(check.status);
          return (
            <div key={idx} className="flex justify-between">
              <span className="text-muted-foreground">{check.label}</span>
              <span className={`font-semibold ${isSuccess ? 'text-tertiary' : 'text-destructive'}`}>
                {check.status}
              </span>
            </div>
          );
        })}
      </div>
      <div className="mt-5 border-t border-border pt-4">
        <p className="text-xs text-muted-foreground">Customer delivery charge</p>
        <p className="mt-1 text-2xl font-heading font-bold text-foreground">
          ₦{deliveryCharge.toLocaleString()}
        </p>
      </div>
    </div>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const ConsolidatedShipmentBuilder: React.FC = () => {
  // State variables
  const [currentTab, setCurrentTab] = useState<string>('planning');
  const [selectedOrderIds, setSelectedOrderIds] = useState<string[]>(['ORD-78421', 'ORD-78436']);
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'ORD-78421',
      customer: 'Ifeanyi Okoro',
      route: 'Ikeja Auto Parts Hub → Lekki Phase 1',
      count: 3,
      weight: 42.8,
      volume: 0.5,
      status: 'Ready',
    },
    {
      id: 'ORD-78436',
      customer: 'Mariam Bello',
      route: 'Maryland Motor Spares → Ajah',
      count: 2,
      weight: 68.4,
      volume: 0.8,
      status: 'Ready 14:30',
    },
    {
      id: 'ORD-78441',
      customer: 'Tunde Adebayo',
      route: 'Gbagada Engine Store → Lekki',
      count: 4,
      weight: 91.2,
      volume: 1.1,
      status: 'Weight review',
    },
  ]);

  const [pickupSequence, setPickupSequence] = useState<SequenceStep[]>([
    {
      id: 1,
      location: 'Ikeja Auto Parts Hub',
      time: '10:15–10:40',
      details: 'Brake discs, alternator, spark plugs · standard handling',
    },
    {
      id: 2,
      location: 'Maryland Motor Spares',
      time: '11:20–11:45',
      details: 'Car battery · keep upright / secure against movement',
    },
    {
      id: 3,
      location: 'Lekki Phase 1 delivery',
      time: 'by 18:00',
      details: 'Customer window confirmed · call 30 minutes before arrival',
    },
  ]);

  const [selectedVehicle, setSelectedVehicle] = useState<string>('1.5T panel van');
  const [isAddOrderModalOpen, setIsAddOrderModalOpen] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<number>(3);

  // Async action states
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [isConfirming, setIsConfirming] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Form states for adding a new order
  const [newOrderId, setNewOrderId] = useState<string>('ORD-78450');
  const [newCustomer, setNewCustomer] = useState<string>('');
  const [newRoute, setNewRoute] = useState<string>('');
  const [newWeight, setNewWeight] = useState<number>(50);
  const [newVolume, setNewVolume] = useState<number>(0.6);

  // Vehicle configuration database
  const VEHICLES: Record<string, VehicleInfo> = {
    '1.5T panel van': { maxWeight: 1500, maxVolume: 10.0, cost: 18600, saving: 7900 },
    '3T truck': { maxWeight: 3000, maxVolume: 20.0, cost: 32000, saving: 12000 },
    '0.5T mini-van': { maxWeight: 500, maxVolume: 3.5, cost: 12000, saving: 4500 },
  };

  // Calculations
  const selectedOrders = orders.filter((o) => selectedOrderIds.includes(o.id));
  const totalWeight = selectedOrders.reduce((sum, o) => sum + o.weight, 0);
  const totalVolume = Number(selectedOrders.reduce((sum, o) => sum + o.volume, 0).toFixed(1));

  const currentVehicleInfo = VEHICLES[selectedVehicle] || VEHICLES['1.5T panel van'];
  const isWeightExceeded = totalWeight > currentVehicleInfo.maxWeight;
  const isVolumeExceeded = totalVolume > currentVehicleInfo.maxVolume;

  // Dynamic warnings
  const warnings: string[] = [];
  if (selectedOrderIds.includes('ORD-78441')) {
    warnings.push('Weight review: Toyota brake disc is system estimated at 18.2 kg. Confirm physical measurement.');
  }
  if (selectedOrderIds.includes('ORD-78436')) {
    warnings.push('Pickup readiness: Maryland handover opens at 14:30; route time may need adjustment.');
  }
  if (isWeightExceeded) {
    warnings.push(`Overweight Warning: Total weight (${totalWeight.toFixed(1)} kg) exceeds vehicle capacity (${currentVehicleInfo.maxWeight} kg).`);
  }

  // Dynamic plan checks
  const planChecks: { label: string; status: 'Within limit' | 'None detected' | 'Confirmed' | 'Available' | 'Exceeded' | 'Pending' }[] = [
    { label: 'Weight capacity', status: isWeightExceeded ? 'Exceeded' : 'Within limit' },
    { label: 'Volume capacity', status: isVolumeExceeded ? 'Exceeded' : 'Within limit' },
    { label: 'Oversized cargo', status: 'None detected' },
    { label: 'Address serviceability', status: 'Confirmed' },
    { label: 'Route data', status: 'Available' },
  ];

  // Dynamic delivery charge based on selected orders
  const baseCharge = 15000;
  const deliveryCharge = baseCharge + selectedOrders.length * 4750;

  // Event Handlers
  const toggleOrderSelection = (orderId: string) => {
    setSelectedOrderIds((prev) =>
      prev.includes(orderId) ? prev.filter((id) => id !== orderId) : [...prev, orderId]
    );
  };

  const openAddOrderModal = () => {
    setIsAddOrderModalOpen(true);
  };

  const handleAddOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCustomer || !newRoute) return;

    const newOrder: Order = {
      id: newOrderId,
      customer: newCustomer,
      route: newRoute,
      count: 1,
      weight: Number(newWeight),
      volume: Number(newVolume),
      status: 'Ready',
    };

    setOrders((prev) => [...prev, newOrder]);
    setSelectedOrderIds((prev) => [...prev, newOrder.id]);

    // Reset form & close modal
    setNewOrderId(`ORD-${Math.floor(10000 + Math.random() * 90000)}`);
    setNewCustomer('');
    setNewRoute('');
    setNewWeight(50);
    setNewVolume(0.6);
    setIsAddOrderModalOpen(false);

    showToast('New order added and selected successfully!');
  };

  const moveSequenceStep = (id: number, direction: 'up' | 'down') => {
    const index = pickupSequence.findIndex((item) => item.id === id);
    if (index === -1) return;

    const newSequence = [...pickupSequence];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;

    if (targetIndex >= 0 && targetIndex < newSequence.length) {
      // Swap
      const temp = newSequence[index];
      newSequence[index] = newSequence[targetIndex];
      newSequence[targetIndex] = temp;
      setPickupSequence(newSequence);
    }
  };

  const handleVehicleChange = (vehicle: string) => {
    setSelectedVehicle(vehicle);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const saveDraft = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      showToast('Draft saved successfully!');
    }, 1200);
  };

  const confirmPlan = () => {
    setIsConfirming(true);
    setTimeout(() => {
      setIsConfirming(false);
      setCurrentStep(4);
      showToast('Plan submitted for operational validation!');
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative text-foreground">
      {/* Toast Notification */}
      {toastMessage && (
        <NotificationRegion className="fixed bottom-5 right-5 z-50 bg-primary text-primary-foreground px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-bounce">
          <Icon icon="lucide:info" className="w-5 h-5" />
          <span className="text-sm font-semibold">{toastMessage}</span>
        </NotificationRegion>
      )}

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <Header
            onSaveDraft={saveDraft}
            onConfirmPlan={confirmPlan}
            isSaving={isSaving}
            isConfirming={isConfirming}
          />

          {/* Main Workspace */}
          <main className="p-7 max-w-[1500px] w-full mx-auto">
            <div className="flex items-end justify-between mb-7">
              <div>
                <p className="text-sm text-primary font-semibold">DRAFT PLAN / PLAN-24019</p>
                <h1 className="mt-1 text-2xl font-heading font-bold">Consolidated Shipment Builder</h1>
                <p className="mt-2 text-sm text-muted-foreground">
                  Create a compliant multi-vendor delivery plan. All estimates need operational validation.
                </p>
              </div>
              <span className="rounded-full bg-secondary text-secondary-foreground px-3 py-2 text-sm font-semibold">
                Step {currentStep} of 4 · {currentStep === 3 ? 'Review' : 'Validation'}
              </span>
            </div>

            <div className="grid grid-cols-12 gap-6">
              {/* Left Column: Builder Steps */}
              <section className="col-span-8 space-y-5">
                {/* Step 1: Eligible Orders */}
                <EligibleOrders
                  orders={orders}
                  selectedOrderIds={selectedOrderIds}
                  onToggleSelection={toggleOrderSelection}
                  onOpenAddModal={openAddOrderModal}
                />

                {/* Step 2: Pickup Sequence */}
                <PickupSequence sequence={pickupSequence} onMoveStep={moveSequenceStep} />

                {/* Step 3: Vehicle & Cost Review */}
                <VehicleCostReview
                  selectedVehicle={selectedVehicle}
                  onVehicleChange={handleVehicleChange}
                  vehicles={VEHICLES}
                  totalWeight={totalWeight}
                  totalVolume={totalVolume}
                />
              </section>

              {/* Right Column: Validation & Summary */}
              <aside className="col-span-4 space-y-5">
                {/* Validation Warnings */}
                <ValidationWarnings warnings={warnings} />

                {/* Plan Checks */}
                <PlanChecks checks={planChecks} deliveryCharge={deliveryCharge} />

                {/* Primary Action Button */}
                <button
                  onClick={confirmPlan}
                  disabled={isConfirming}
                  className="w-full min-h-11 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-50 gap-2"
                >
                  {isConfirming && <Icon icon="lucide:loader-2" className="animate-spin w-4 h-4" />}
                  Confirm eligible plan
                </button>
                <p className="text-center text-xs text-muted-foreground">
                  Confirmation records an approval-ready draft; it does not dispatch the route.
                </p>
              </aside>
            </div>
          </main>
        </div>
      </div>

      {/* Add Order Modal */}
      {isAddOrderModalOpen && (
        <Modal onClose={() => setIsAddOrderModalOpen(false)} label="Add Eligible Order">
          <div className="bg-card rounded-xl border border-border p-6 max-w-md w-full shadow-theme">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-heading font-bold text-foreground">Add Eligible Order</h3>
              <button
                onClick={() => setIsAddOrderModalOpen(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <Icon icon="lucide:x" className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddOrderSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1">Order ID</label>
                <Input
                  type="text"
                  value={newOrderId}
                  disabled
                  className="w-full h-10 px-3 rounded-lg border border-input bg-muted text-muted-foreground text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1">Customer Name</label>
                <Input
                  type="text"
                  required
                  value={newCustomer}
                  onChange={(e) => setNewCustomer(e.target.value)}
                  placeholder="e.g. Chidi Benson"
                  className="w-full h-10 px-3 rounded-lg border border-input bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1">Route Details</label>
                <Input
                  type="text"
                  required
                  value={newRoute}
                  onChange={(e) => setNewRoute(e.target.value)}
                  placeholder="e.g. Yaba Tech Hub → Victoria Island"
                  className="w-full h-10 px-3 rounded-lg border border-input bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">Weight (kg)</label>
                  <Input
                    type="number"
                    required
                    min="1"
                    value={newWeight}
                    onChange={(e) => setNewWeight(Number(e.target.value))}
                    className="w-full h-10 px-3 rounded-lg border border-input bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">Volume (m³)</label>
                  <Input
                    type="number"
                    step="0.1"
                    required
                    min="0.1"
                    value={newVolume}
                    onChange={(e) => setNewVolume(Number(e.target.value))}
                    className="w-full h-10 px-3 rounded-lg border border-input bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddOrderModalOpen(false)}
                  className="flex-1 h-10 rounded-lg border border-border text-sm font-semibold hover:bg-muted transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 h-10 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  Add &amp; Select
                </button>
              </div>
            </form>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default ConsolidatedShipmentBuilder;