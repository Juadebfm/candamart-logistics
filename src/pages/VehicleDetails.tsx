import { Modal } from '../components/ui';
import { Badge, Select, Input } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import { parseISO } from 'date-fns';

// ==========================================
// TYPES & INTERFACES
// ==========================================

interface VehicleDetailsType {
  id: string;
  name: string;
  model: string;
  plate: string;
  payloadCapacity: number;
  volumeCapacity: number;
  currentLoad: number;
  currentVolume: number;
}

interface MaintenanceRecord {
  date: string;
  type: string;
  status: 'Scheduled' | 'Passed' | 'Completed';
}

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

interface HeaderProps {
  onScheduleMaintenance: () => void;
  onCheckCapacity: () => void;
}

interface VehicleHeroProps {
  vehicle: VehicleDetailsType;
}

interface StatCardProps {
  title: string;
  value: string;
  subtext: string;
  subtextColorClass?: string;
}

interface CapacityEnvelopeProps {
  vehicle: VehicleDetailsType;
}

interface CurrentAssignmentsProps {
  onOpenDispatch: () => void;
  vehicle: VehicleDetailsType;
}

interface MaintenanceHistoryProps {
  history: MaintenanceRecord[];
}

interface MaintenanceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (type: string, date: string) => void;
}

interface DispatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  vehicle: VehicleDetailsType;
}

interface CapacityModalProps {
  isOpen: boolean;
  onClose: () => void;
  vehicle: VehicleDetailsType;
  onAddPackage: (weight: number, volume: number) => void;
  onResetCapacity: () => void;
}

// ==========================================
// SUB-COMPONENTS
// ==========================================

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const navItems = [
    { name: 'Drivers', icon: 'lucide:user' },
    { name: 'Fleet Management', icon: 'lucide:truck' },
    { name: 'Capacity Planning', icon: 'lucide:chart-bar' },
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
              onClick={() => onTabChange(item.name)}
              className={`w-full min-h-11 rounded-lg px-3 flex items-center gap-3 font-semibold transition-colors text-left ${
                isActive
                  ? 'bg-secondary text-secondary-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <Icon icon={item.icon} className="w-5 h-5" />
              {item.name}
            </button>
          );
        })}
      </nav>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({ onScheduleMaintenance, onCheckCapacity }) => {
  return (
    <header className="h-20 border-b border-border bg-card px-7 flex items-center justify-between sticky top-0 z-10">
      <div className="text-sm text-muted-foreground">
        <span className="text-primary font-medium cursor-pointer hover:underline">Vehicle directory</span>
        <span className="px-2">/</span>
        <span className="font-medium text-foreground">Van 12</span>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onScheduleMaintenance}
          className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-muted transition-colors cursor-pointer"
        >
          Schedule maintenance
        </button>
        <button
          onClick={onCheckCapacity}
          className="min-h-11 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity cursor-pointer"
        >
          <Icon icon="lucide:package-plus" className="w-4 h-4" />
          Check capacity
        </button>
      </div>
    </header>
  );
};

const VehicleHero: React.FC<VehicleHeroProps> = ({ vehicle }) => {
  return (
    <div className="rounded-xl bg-primary text-primary-foreground p-6 flex flex-col md:flex-row justify-between gap-6 shadow-theme">
      <div>
        <p className="text-sm font-semibold opacity-80 tracking-wider">VEHICLE RECORD · ILLUSTRATIVE FLEET DATA</p>
        <h1 className="mt-1 text-2xl font-heading font-bold">{vehicle.name} · {vehicle.model}</h1>
        <p className="mt-2 text-sm opacity-80">
          {vehicle.id} · {vehicle.plate} · 1.5T panel van
        </p>
        <div className="flex flex-wrap gap-2 mt-4">
          <Badge className="rounded-full bg-card text-primary px-3 py-1 text-xs font-semibold">
            Operational
          </Badge>
          <Badge className="rounded-full bg-card text-primary px-3 py-1 text-xs font-semibold">
            Inspection valid
          </Badge>
          <Badge className="rounded-full bg-card text-primary px-3 py-1 text-xs font-semibold">
            Assigned to DSP-LAG-0398
          </Badge>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 text-foreground min-w-[320px]">
        <div className="rounded-lg bg-card p-3 flex flex-col justify-between">
          <p className="text-xs text-muted-foreground font-semibold">PAYLOAD</p>
          <p className="mt-1 font-bold text-lg">{vehicle.payloadCapacity.toLocaleString()} kg</p>
        </div>
        <div className="rounded-lg bg-card p-3 flex flex-col justify-between">
          <p className="text-xs text-muted-foreground font-semibold">CARGO VOLUME</p>
          <p className="mt-1 font-bold text-lg">{vehicle.volumeCapacity.toFixed(1)} m³</p>
        </div>
        <div className="rounded-lg bg-card p-3 flex flex-col justify-between">
          <p className="text-xs text-muted-foreground font-semibold">CURRENT LOAD</p>
          <p className="mt-1 font-bold text-lg text-primary">{vehicle.currentLoad.toLocaleString()} kg</p>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<StatCardProps> = ({ title, value, subtext, subtextColorClass = "text-muted-foreground" }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm hover:shadow-md transition-shadow">
      <p className="text-xs text-muted-foreground font-semibold tracking-wider">{title}</p>
      <p className="mt-2 font-heading font-bold text-xl text-foreground">{value}</p>
      <p className={`mt-1 text-xs ${subtextColorClass}`}>{subtext}</p>
    </div>
  );
};

const CapacityEnvelope: React.FC<CapacityEnvelopeProps> = ({ vehicle }) => {
  const weightPercentage = Math.min(100, (vehicle.currentLoad / vehicle.payloadCapacity) * 100);
  const volumePercentage = Math.min(100, (vehicle.currentVolume / vehicle.volumeCapacity) * 100);

  const weightRemaining = Math.max(0, vehicle.payloadCapacity - vehicle.currentLoad);
  const volumeRemaining = Math.max(0, vehicle.volumeCapacity - vehicle.currentVolume);

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <h2 className="text-lg font-heading font-semibold text-foreground">Capacity &amp; cargo envelope</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-5">
        <div className="rounded-lg bg-muted p-5">
          <p className="text-xs font-semibold text-muted-foreground">WEIGHT CAPACITY</p>
          <div className="h-3 rounded-full bg-card overflow-hidden mt-3">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${weightPercentage}%` }}
            ></div>
          </div>
          <div className="flex justify-between mt-3 text-sm text-foreground">
            <span>{vehicle.currentLoad} kg planned load</span>
            <span className="font-semibold">{weightRemaining} kg remaining</span>
          </div>
        </div>
        <div className="rounded-lg bg-muted p-5">
          <p className="text-xs font-semibold text-muted-foreground">VOLUME CAPACITY</p>
          <div className="h-3 rounded-full bg-card overflow-hidden mt-3">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${volumePercentage}%` }}
            ></div>
          </div>
          <div className="flex justify-between mt-3 text-sm text-foreground">
            <span>{vehicle.currentVolume.toFixed(1)} m³ planned load</span>
            <span className="font-semibold">{volumeRemaining.toFixed(1)} m³ remaining</span>
          </div>
        </div>
      </div>
      <div className="mt-5 rounded-lg bg-accent p-4 flex gap-3">
        <Icon icon="lucide:circle-alert" className="text-destructive text-xl shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-sm text-accent-foreground">Dimensional-fit safeguard</p>
          <p className="mt-1 text-xs text-accent-foreground opacity-90">
            Payload and volume do not prove fit. Compare each package against the 1.55 × 1.18 m cargo opening and tie-down configuration before loading.
          </p>
        </div>
      </div>
    </div>
  );
};

const CurrentAssignments: React.FC<CurrentAssignmentsProps> = ({ onOpenDispatch, vehicle }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <h2 className="text-lg font-heading font-semibold text-foreground">Current assignments</h2>
      <div className="mt-4 rounded-lg border border-border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="font-semibold text-foreground">DSP-LAG-0398 · Lekki consolidated delivery</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Driver Michael Eze · 4 pickup stops · 2 delivery stops · {vehicle.currentLoad} kg / {vehicle.currentVolume.toFixed(1)} m³
          </p>
        </div>
        <button
          onClick={onOpenDispatch}
          className="text-primary font-semibold text-sm hover:underline self-start sm:self-auto cursor-pointer"
        >
          Open dispatch
        </button>
      </div>
    </div>
  );
};

const MaintenanceHistory: React.FC<MaintenanceHistoryProps> = ({ history }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <h2 className="text-lg font-heading font-semibold text-foreground">Maintenance &amp; inspection history</h2>
      <div className="mt-4 space-y-4 text-sm">
        {history.map((item, index) => (
          <div
            key={index}
            className={`flex justify-between items-center pb-3 ${
              index !== history.length - 1 ? 'border-b border-border' : ''
            }`}
          >
            <span className="text-foreground">
              <strong className="font-semibold">{item.date}</strong> · {item.type}
            </span>
            <Badge
              className={`font-semibold px-2.5 py-0.5 rounded-full text-xs ${
                item.status === 'Passed' || item.status === 'Completed'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-amber-100 text-amber-800'
              }`}
            >
              {item.status}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  );
};

const CargoHandling: React.FC = () => {
  const tags = ['Auto parts', 'Fragile packed', 'Battery upright', 'Tie-down equipped'];
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h2 className="text-lg font-heading font-semibold text-foreground">Permitted cargo &amp; handling</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Badge key={tag} className="rounded-full bg-secondary text-secondary-foreground px-3 py-1.5 text-xs font-semibold">
            {tag}
          </Badge>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted-foreground">
        No loose hazardous cargo; heavy engines require load-plan review.
      </p>
    </div>
  );
};

const CostConfiguration: React.FC = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h2 className="text-lg font-heading font-semibold text-foreground">Operating cost configuration</h2>
      <div className="mt-4 space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Base departure</span>
          <strong className="text-foreground">₦8,500</strong>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Estimated km rate</span>
          <strong className="text-foreground">₦265/km</strong>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Route allowance</span>
          <strong className="text-foreground">₦1,200</strong>
        </div>
      </div>
      <p className="mt-4 text-xs text-muted-foreground">
        Illustrative planning inputs; not a rate confirmation.
      </p>
    </div>
  );
};

const AvailabilitySchedule: React.FC = () => {
  const schedule = [
    { day: 'Today', status: 'Assigned until 14:30', color: 'text-foreground' },
    { day: 'Tomorrow', status: 'Available 08:00–18:00', color: 'text-green-600' },
    { day: 'Friday', status: 'Maintenance hold 13:00–15:00', color: 'text-amber-600' },
  ];
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h2 className="text-lg font-heading font-semibold text-foreground">Availability schedule</h2>
      <div className="mt-4 space-y-3 text-sm">
        {schedule.map((item) => (
          <div key={item.day} className="flex justify-between">
            <span className="text-muted-foreground">{item.day}</span>
            <span className={`font-semibold ${item.color}`}>{item.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ==========================================
// MODALS
// ==========================================

const MaintenanceModal: React.FC<MaintenanceModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [type, setType] = useState('Pre-dispatch inspection');
  const [date, setDate] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date) return;
    setIsSubmitting(true);
    setTimeout(() => {
      onSubmit(type, date);
      setIsSubmitting(false);
      setDate('');
      onClose();
    }, 1200);
  };

  return (
    <Modal onClose={onClose} label="Schedule Maintenance">
      <div className="bg-card rounded-xl border border-border p-6 w-full max-w-md shadow-theme animate-in fade-in zoom-in-95 duration-150">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-heading font-bold text-foreground">Schedule Maintenance</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <Icon icon="lucide:x" className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">MAINTENANCE TYPE</label>
            <Select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full rounded-lg border border-border p-2.5 text-sm bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="Pre-dispatch inspection">Pre-dispatch inspection</option>
              <option value="Brake service">Brake service</option>
              <option value="Cargo restraint audit">Cargo restraint audit</option>
              <option value="Engine oil change">Engine oil change</option>
              <option value="Tire rotation">Tire rotation</option>
            </Select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">SCHEDULED DATE</label>
            <Input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-lg border border-border p-2.5 text-sm bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="flex gap-2 justify-end pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-border text-sm font-semibold hover:bg-muted"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 flex items-center gap-2 disabled:opacity-50"
            >
              {isSubmitting && <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />}
              {isSubmitting ? 'Scheduling...' : 'Schedule'}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

const DispatchModal: React.FC<DispatchModalProps> = ({ isOpen, onClose, vehicle }) => {
  if (!isOpen) return null;

  return (
    <Modal onClose={onClose} label="Dispatch Details: DSP-LAG-0398">
      <div className="bg-card rounded-xl border border-border p-6 w-full max-w-lg shadow-theme animate-in fade-in zoom-in-95 duration-150">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-heading font-bold text-foreground">Dispatch Details: DSP-LAG-0398</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <Icon icon="lucide:x" className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-4 text-sm text-foreground">
          <div className="grid grid-cols-2 gap-4 bg-muted p-4 rounded-lg">
            <div>
              <p className="text-xs text-muted-foreground font-semibold">DRIVER</p>
              <p className="font-semibold mt-0.5">Michael Eze</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-semibold">VEHICLE</p>
              <p className="font-semibold mt-0.5">{vehicle.name} ({vehicle.plate})</p>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Route Stops</h4>
            <div className="relative border-l-2 border-primary/30 ml-3 pl-5 space-y-4">
              <div className="relative">
                <div className="absolute -left-[27px] top-1 w-3.5 h-3.5 rounded-full bg-primary border-2 border-card"></div>
                <p className="font-semibold text-xs text-primary">PICKUP 1 · 08:00</p>
                <p className="text-sm">Ikeja Warehouse (Hub A)</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[27px] top-1 w-3.5 h-3.5 rounded-full bg-primary border-2 border-card"></div>
                <p className="font-semibold text-xs text-primary">PICKUP 2 · 09:30</p>
                <p className="text-sm">Maryland Distribution Center</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[27px] top-1 w-3.5 h-3.5 rounded-full bg-primary border-2 border-card"></div>
                <p className="font-semibold text-xs text-primary">DELIVERY 1 · 11:45</p>
                <p className="text-sm">Lekki Phase 1 Retail Outlet</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[27px] top-1 w-3.5 h-3.5 rounded-full bg-green-600 border-2 border-card"></div>
                <p className="font-semibold text-xs text-green-600">DELIVERY 2 · 14:00</p>
                <p className="text-sm">Victoria Island Fulfillment Hub</p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-border flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90"
            >
              Close Details
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

const CapacityModal: React.FC<CapacityModalProps> = ({ isOpen, onClose, vehicle, onAddPackage, onResetCapacity }) => {
  const [weight, setWeight] = useState<number>(50);
  const [volume, setVolume] = useState<number>(0.5);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      onAddPackage(weight, volume);
      setIsSubmitting(false);
      onClose();
    }, 1000);
  };

  return (
    <Modal onClose={onClose} label="Capacity Planning Tool">
      <div className="bg-card rounded-xl border border-border p-6 w-full max-w-md shadow-theme animate-in fade-in zoom-in-95 duration-150">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-heading font-bold text-foreground">Capacity Planning Tool</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <Icon icon="lucide:x" className="w-5 h-5" />
          </button>
        </div>
        <div className="mb-4 p-3 bg-muted rounded-lg text-xs space-y-1">
          <div className="flex justify-between">
            <span>Current Weight Load:</span>
            <span className="font-semibold">{vehicle.currentLoad} / {vehicle.payloadCapacity} kg</span>
          </div>
          <div className="flex justify-between">
            <span>Current Volume Load:</span>
            <span className="font-semibold">{vehicle.currentVolume.toFixed(1)} / {vehicle.volumeCapacity.toFixed(1)} m³</span>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">ADD PACKAGE WEIGHT (KG)</label>
            <Input
              type="number"
              min="1"
              max="1000"
              required
              value={weight}
              onChange={(e) => setWeight(Number(e.target.value))}
              className="w-full rounded-lg border border-border p-2.5 text-sm bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">ADD PACKAGE VOLUME (M³)</label>
            <Input
              type="number"
              step="0.1"
              min="0.1"
              max="10"
              required
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-full rounded-lg border border-border p-2.5 text-sm bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="flex gap-2 justify-between pt-2">
            <button
              type="button"
              onClick={() => {
                onResetCapacity();
                onClose();
              }}
              className="px-3 py-2 rounded-lg border border-destructive text-destructive text-xs font-semibold hover:bg-destructive/10"
            >
              Reset Load
            </button>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-border text-sm font-semibold hover:bg-muted"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 flex items-center gap-2 disabled:opacity-50"
              >
                {isSubmitting && <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />}
                {isSubmitting ? 'Adding...' : 'Add Package'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </Modal>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const VehicleDetails: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('Fleet Management');
  const [isMaintenanceModalOpen, setIsMaintenanceModalOpen] = useState<boolean>(false);
  const [isDispatchModalOpen, setIsDispatchModalOpen] = useState<boolean>(false);
  const [isCapacityModalOpen, setIsCapacityModalOpen] = useState<boolean>(false);

  const [vehicleDetails, setVehicleDetails] = useState<VehicleDetailsType>({
    id: 'VHC-LAG-012',
    name: 'Van 12',
    model: 'Toyota Hiace',
    plate: 'LAG-742-KJA',
    payloadCapacity: 1000,
    volumeCapacity: 6.0,
    currentLoad: 136,
    currentVolume: 1.4,
  });

  const [maintenanceHistory, setMaintenanceHistory] = useState<MaintenanceRecord[]>([
    { date: '02 Nov 2025', type: 'Pre-dispatch inspection', status: 'Passed' },
    { date: '15 Oct 2025', type: 'Brake service', status: 'Completed' },
    { date: '03 Sep 2025', type: 'Cargo restraint audit', status: 'Passed' },
  ]);

  // Event Handlers
  const handleNavigation = (tabName: string) => {
    setActiveTab(tabName);
  };

  const handleScheduleMaintenance = () => {
    setIsMaintenanceModalOpen(true);
  };

  const handleCheckCapacity = () => {
    setIsCapacityModalOpen(true);
  };

  const handleOpenDispatch = () => {
    setIsDispatchModalOpen(true);
  };

  const handleAddMaintenanceRecord = (type: string, dateString: string) => {
    // Format date to "DD MMM YYYY"
    const parsedDate = parseISO(dateString);
    const options: Intl.DateTimeFormatOptions = { day: '2-digit', month: 'short', year: 'numeric' };
    const formattedDate = parsedDate.toLocaleDateString('en-GB', options);

    const newRecord: MaintenanceRecord = {
      date: formattedDate,
      type,
      status: 'Scheduled',
    };
    setMaintenanceHistory((history) => [newRecord, ...history]);
  };

  const handleAddPackage = (weight: number, volume: number) => {
    setVehicleDetails((prev) => ({
      ...prev,
      currentLoad: prev.currentLoad + weight,
      currentVolume: prev.currentVolume + volume,
    }));
  };

  const handleResetCapacity = () => {
    setVehicleDetails((prev) => ({
      ...prev,
      currentLoad: 136,
      currentVolume: 1.4,
    }));
  };

  // Calculate dynamic load utilization percentage
  const loadUtilizationPercentage = ((vehicleDetails.currentLoad / vehicleDetails.payloadCapacity) * 100).toFixed(1);

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative text-foreground">
      {/* Custom CSS Variables Injection */}
      <style>{`
        :root {
          --background: #FFFFFF;
          --foreground: #111827;
          --primary: #5B35F5;
          --primary-foreground: #FFFFFF;
          --secondary: #F6F2FF;
          --secondary-foreground: #24134F;
          --tertiary: #16A34A;
          --muted: #F6F2FF;
          --muted-foreground: #617188;
          --accent: #FCE7F3;
          --accent-foreground: #24134F;
          --card: #FFFFFF;
          --card-foreground: #111827;
          --destructive: #DC2626;
          --border: #E5E7EB;
          --input: #E5E7EB;
          --ring: #5B35F5;
          --radius: 0.75rem;
          --font-sans: Inter,sans-serif;
          --font-heading: Inter,sans-serif;
          --font-mono: JetBrains Mono, monospace;
          --shadow-offset-x: 0;
          --shadow-offset-y: 10;
          --shadow-blur: 30;
          --shadow-spread: -8;
          --shadow-color: rgba(15, 23, 42, 0.12);
          --tertiary-foreground: #272727;
          --destructive-foreground: #FFFFFF;
          --contrast-exempt: --background,--border,--foreground,--primary,--tertiary;
          --secondary-text: #787580;
          --accent-text: #84717C;
          --destructive-text: #DC2626;
          --info: #2563EB;
          --info-foreground: #FFFFFF;
          --warning: #D97706;
          --warning-foreground: #FFFFFF;
          --success: #16A34A;
          --success-foreground: #FFFFFF;
          --inactive: #617188;
          --focus-ring: #5B35F5;
        }
        .brand-gradient { background-image: linear-gradient(135deg, var(--primary), var(--accent)); }
        .shadow-theme {
          box-shadow:
            calc(var(--shadow-offset-x, 0) * 1px) calc(var(--shadow-offset-y, 10) * 1px)
            calc(var(--shadow-blur, 30) * 1px) calc(var(--shadow-spread, -8) * 1px)
            var(--shadow-color, rgba(15, 23, 42, 0.12));
        }
        .text-primary { color: var(--primary-text, var(--primary)); }
        .text-secondary { color: var(--secondary-text, var(--secondary)); }
        .text-tertiary { color: var(--tertiary-text, var(--tertiary)); }
        .text-accent { color: var(--accent-text, var(--accent)); }
        .text-destructive { color: var(--destructive-text, var(--destructive)); }
      `}</style>

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar activeTab={activeTab} onTabChange={handleNavigation} />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto">
          {/* Header */}
          <Header
            onScheduleMaintenance={handleScheduleMaintenance}
            onCheckCapacity={handleCheckCapacity}
          />

          {/* Tab Content Router */}
          {activeTab === 'Fleet Management' ? (
            <div className="p-7 max-w-[1540px] mx-auto space-y-6">
              {/* Vehicle Hero */}
              <VehicleHero vehicle={vehicleDetails} />

              {/* Grid Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left Column (col-span-8) */}
                <section className="lg:col-span-8 space-y-6">
                  {/* Stat Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <StatCard
                      title="CARGO OPENING"
                      value="1.55 × 1.18 m"
                      subtext="Door clear dimensions"
                    />
                    <StatCard
                      title="LOAD UTILIZATION"
                      value={`${loadUtilizationPercentage}%`}
                      subtext="By payload · illustrative"
                      subtextColorClass="text-tertiary"
                    />
                    <StatCard
                      title="NEXT INSPECTION"
                      value="14 Dec 2025"
                      subtext="42 days remaining"
                      subtextColorClass="text-tertiary"
                    />
                  </div>

                  {/* Capacity Envelope */}
                  <CapacityEnvelope vehicle={vehicleDetails} />

                  {/* Current Assignments */}
                  <CurrentAssignments onOpenDispatch={handleOpenDispatch} vehicle={vehicleDetails} />

                  {/* Maintenance History */}
                  <MaintenanceHistory history={maintenanceHistory} />
                </section>

                {/* Right Column (col-span-4) */}
                <aside className="lg:col-span-4 space-y-6">
                  {/* Cargo Handling */}
                  <CargoHandling />

                  {/* Cost Configuration */}
                  <CostConfiguration />

                  {/* Availability Schedule */}
                  <AvailabilitySchedule />
                </aside>
              </div>
            </div>
          ) : (
            <div className="p-7 max-w-[1540px] mx-auto text-center py-20">
              <Icon icon="lucide:construction" className="w-16 h-16 mx-auto text-primary mb-4" />
              <h2 className="text-2xl font-heading font-bold text-foreground">{activeTab} View</h2>
              <p className="text-muted-foreground mt-2 max-w-md mx-auto">
                This section is currently under active development. Please navigate back to "Fleet Management" to view the interactive vehicle details.
              </p>
              <button
                onClick={() => setActiveTab('Fleet Management')}
                className="mt-6 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                Back to Fleet Management
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Modals */}
      <MaintenanceModal
        isOpen={isMaintenanceModalOpen}
        onClose={() => setIsMaintenanceModalOpen(false)}
        onSubmit={handleAddMaintenanceRecord}
      />

      <DispatchModal
        isOpen={isDispatchModalOpen}
        onClose={() => setIsDispatchModalOpen(false)}
        vehicle={vehicleDetails}
      />

      <CapacityModal
        isOpen={isCapacityModalOpen}
        onClose={() => setIsCapacityModalOpen(false)}
        vehicle={vehicleDetails}
        onAddPackage={handleAddPackage}
        onResetCapacity={handleResetCapacity}
      />
    </div>
  );
};

export default VehicleDetails;