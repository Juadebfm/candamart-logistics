import { Badge, Input, Select } from '../components/ui';
import React, { useState, useEffect } from 'react';
import { Icon } from '@iconify/react';

// ==========================================
// TYPES & INTERFACES
// ==========================================

interface Driver {
  id: string;
  name: string;
  avatar: string;
  role: string;
  status: string;
  statusType: 'success' | 'secondary' | 'destructive';
  availability: string;
  activeLoad: string;
  note: string;
  noteType: 'success' | 'muted' | 'destructive';
}

interface Vehicle {
  id: string;
  name: string;
  desc: string;
  status: string;
  statusType: 'success' | 'accent' | 'secondary';
  capacity: string;
  cargo: string;
  assigned: string;
  note: string;
  noteType: 'success' | 'muted' | 'destructive';
}

interface SidebarProps {
  activeLink: string;
  onLinkClick: (link: string) => void;
}

interface HeaderProps {
  onSaveDraft: () => void;
  onReviewAssignment: () => void;
  isSaving: boolean;
  isReviewing: boolean;
}

interface DispatchSummaryCardProps {
  shipmentCount: number;
  stopCount: number;
  totalLoad: string;
}

interface RequirementsPanelProps {
  onVerifyWeight: () => void;
  isWeightVerified: boolean;
}

interface DriverCardProps {
  driver: Driver;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

interface VehicleCardProps {
  vehicle: Vehicle;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

interface ConfirmationFooterProps {
  isConfirmed: boolean;
  onToggleConfirm: () => void;
  onConfirm: () => void;
  isConfirming: boolean;
  disabled: boolean;
}

interface ToastProps {
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
  onClose: () => void;
}

// ==========================================
// MOCK DATA
// ==========================================

const DRIVERS_DATA: Driver[] = [
  {
    id: 'driver-michael-eze',
    name: 'Michael Eze',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
    role: 'Dispatch certified · Lagos Island',
    status: 'Eligible',
    statusType: 'success',
    availability: 'Now–17:30',
    activeLoad: 'None',
    note: '✓ Certified for batteries and fragile parts',
    noteType: 'success',
  },
  {
    id: 'driver-tunde-musa',
    name: 'Tunde Musa',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
    role: 'Van driver · Mainland',
    status: 'Available 13:00',
    statusType: 'secondary',
    availability: '13:00–18:00',
    activeLoad: 'None',
    note: 'Current job closes after planned departure.',
    noteType: 'muted',
  },
  {
    id: 'driver-ngozi-ude',
    name: 'Ngozi Ude',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80',
    role: 'Bike rider · Inner Lagos',
    status: 'Not suitable',
    statusType: 'destructive',
    availability: 'N/A',
    activeLoad: 'N/A',
    note: 'No heavy-cargo qualification.',
    noteType: 'destructive',
  },
];

const VEHICLES_DATA: Vehicle[] = [
  {
    id: 'vehicle-van-12',
    name: 'Van 12 · Toyota Hiace',
    desc: '1.5T panel van · VHC-LAG-012',
    status: 'Eligible',
    statusType: 'success',
    capacity: '1,000 kg',
    cargo: '6.0 m³',
    assigned: '0 kg',
    note: '✓ Tie-downs and upright cargo kit confirmed',
    noteType: 'success',
  },
  {
    id: 'vehicle-van-08',
    name: 'Van 08 · Ford Transit',
    desc: '1.0T cargo van',
    status: 'Review',
    statusType: 'accent',
    capacity: '1,000 kg',
    cargo: '5.0 m³',
    assigned: '0 kg',
    note: 'Cargo bay height conflicts with oversized bumper carton.',
    noteType: 'destructive',
  },
  {
    id: 'vehicle-truck-04',
    name: 'Truck 04 · 3T flatbed',
    desc: 'Available after 14:30',
    status: 'Late',
    statusType: 'secondary',
    capacity: '3,000 kg',
    cargo: '15.0 m³',
    assigned: '0 kg',
    note: 'Capacity sufficient; misses scheduled departure.',
    noteType: 'muted',
  },
];

// ==========================================
// HELPER SUB-COMPONENTS
// ==========================================

const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColors = {
    success: 'bg-emerald-500 text-white',
    info: 'bg-[var(--primary)] text-white',
    warning: 'bg-amber-500 text-white',
    error: 'bg-rose-500 text-white',
  };

  return (
    <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg transition-all duration-300 animate-bounce ${bgColors[type]}`}>
      <Icon icon={type === 'success' ? 'lucide:check-circle' : 'lucide:info'} className="w-5 h-5 shrink-0" />
      <span className="text-sm font-medium">{message}</span>
      <button onClick={onClose} className="hover:opacity-80 transition-opacity ml-2">
        <Icon icon="lucide:x" className="w-4 h-4" />
      </button>
    </div>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ activeLink, onLinkClick }) => {
  const links = [
    { name: 'Overview', icon: 'lucide:layout-dashboard' },
    { name: 'Orders & Shipments', icon: 'lucide:package' },
    { name: 'Route Optimization', icon: 'lucide:map' },
    { name: 'Dispatch Board', icon: 'lucide:send' },
  ];

  return (
    <aside className="w-64 shrink-0 border-r border-[var(--border)] bg-[var(--card)] p-4 flex flex-col h-screen sticky top-0">
      <div className="flex items-center gap-3 px-2 mb-7">
        <div className="h-10 w-10 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] flex items-center justify-center font-heading font-bold">
          C
        </div>
        <div>
          <p className="font-heading font-bold text-[var(--foreground)]">CADNA MART</p>
          <p className="text-xs text-[var(--muted-foreground)]">Logistics Portal</p>
        </div>
      </div>
      <nav className="space-y-1 text-sm flex-1">
        {links.map((link) => {
          const isActive = activeLink === link.name;
          return (
            <button
              key={link.name}
              onClick={() => onLinkClick(link.name)}
              className={`w-full min-h-11 rounded-lg px-3 flex items-center gap-3 font-medium transition-all text-left ${
                isActive
                  ? 'bg-[var(--secondary)] text-[var(--secondary-foreground)] font-semibold'
                  : 'text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--secondary-foreground)]'
              }`}
            >
              <Icon icon={link.icon} className="w-5 h-5" />
              {link.name}
            </button>
          );
        })}
      </nav>
      <div className="mt-auto rounded-xl bg-[var(--secondary)] p-4">
        <p className="text-xs font-semibold text-[var(--secondary-foreground)]">ASSIGNMENT SAFETY</p>
        <p className="mt-1 text-sm font-semibold text-[var(--secondary-foreground)]">Validation required before release</p>
      </div>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({ onSaveDraft, onReviewAssignment, isSaving, isReviewing }) => {
  return (
    <header className="h-20 border-b border-[var(--border)] bg-[var(--card)] px-7 flex items-center justify-between sticky top-0 z-10">
      <div className="text-sm text-[var(--muted-foreground)]">
        <span className="text-[var(--primary)] font-medium cursor-pointer hover:underline">Dispatch board</span>
        <span className="px-2">/</span>
        <span className="font-medium text-[var(--foreground)]">Assignment</span>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onSaveDraft}
          disabled={isSaving}
          className="min-h-11 rounded-lg border border-[var(--border)] px-4 text-sm font-semibold text-[var(--foreground)] hover:bg-gray-50 transition-colors flex items-center gap-2 disabled:opacity-50"
        >
          {isSaving && <Icon icon="lucide:loader-2" className="animate-spin w-4 h-4" />}
          {isSaving ? 'Saving...' : 'Save assignment draft'}
        </button>
        <button
          onClick={onReviewAssignment}
          disabled={isReviewing}
          className="min-h-11 rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] px-4 text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2 disabled:opacity-50"
        >
          {isReviewing && <Icon icon="lucide:loader-2" className="animate-spin w-4 h-4" />}
          {isReviewing ? 'Reviewing...' : 'Review assignment'}
        </button>
      </div>
    </header>
  );
};

const DispatchSummaryCard: React.FC<DispatchSummaryCardProps> = ({ shipmentCount, stopCount, totalLoad }) => {
  return (
    <div className="rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] p-6 shadow-theme">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-xs font-semibold opacity-80 tracking-wider">SELECTED DISPATCH</p>
          <h2 className="mt-2 text-2xl font-heading font-bold">DSP-LAG-0412</h2>
          <p className="mt-1 text-sm opacity-80">Multi-vendor consolidated route · Release by 11:15 WAT</p>
        </div>
        <span className="h-10 w-10 rounded-lg bg-[var(--card)] text-[var(--primary)] flex items-center justify-center shadow-sm">
          <Icon icon="lucide:send" className="text-xl" />
        </span>
      </div>
      <div className="grid grid-cols-3 gap-3 mt-5">
        <div className="rounded-lg bg-[var(--card)] text-[var(--foreground)] p-3">
          <p className="text-xs text-[var(--muted-foreground)]">Shipments</p>
          <p className="mt-1 font-bold text-lg">{shipmentCount}</p>
        </div>
        <div className="rounded-lg bg-[var(--card)] text-[var(--foreground)] p-3">
          <p className="text-xs text-[var(--muted-foreground)]">Stops</p>
          <p className="mt-1 font-bold text-lg">{stopCount}</p>
        </div>
        <div className="rounded-lg bg-[var(--card)] text-[var(--foreground)] p-3">
          <p className="text-xs text-[var(--muted-foreground)]">Load</p>
          <p className="mt-1 font-bold text-lg">{totalLoad}</p>
        </div>
      </div>
    </div>
  );
};

const RequirementsPanel: React.FC<RequirementsPanelProps> = ({ onVerifyWeight, isWeightVerified }) => {
  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
        <h2 className="text-lg font-heading font-semibold text-[var(--foreground)]">Shipment &amp; route requirements</h2>
        <div className="mt-4 space-y-4 text-sm">
          <div className="flex justify-between border-b border-[var(--border)] pb-3">
            <span className="text-[var(--muted-foreground)]">Collection / delivery</span>
            <span className="font-semibold text-[var(--foreground)]">4 pickups · 2 deliveries</span>
          </div>
          <div className="flex justify-between border-b border-[var(--border)] pb-3">
            <span className="text-[var(--muted-foreground)]">Route</span>
            <span className="font-semibold text-[var(--foreground)]">Ikeja → Maryland → Yaba → Lekki → Ajah</span>
          </div>
          <div className="flex justify-between border-b border-[var(--border)] pb-3">
            <span className="text-[var(--muted-foreground)]">Estimated duration</span>
            <span className="font-semibold text-[var(--foreground)]">4h 10m est.</span>
          </div>
          <div className="flex justify-between border-b border-[var(--border)] pb-3">
            <span className="text-[var(--muted-foreground)]">Required capacity</span>
            <span className="font-semibold text-[var(--foreground)]">≥ 230 kg · ≥ 1.20 m³</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[var(--muted-foreground)]">Service constraint</span>
            <span className="font-semibold text-[var(--foreground)]">Deliver by 16:00</span>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
        <h2 className="text-lg font-heading font-semibold text-[var(--foreground)]">Handling requirements</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          <Badge className="rounded-full bg-[var(--secondary)] text-[var(--secondary-foreground)] px-3 py-1.5 text-xs font-semibold">
            Battery upright
          </Badge>
          <Badge className="rounded-full bg-[var(--secondary)] text-[var(--secondary-foreground)] px-3 py-1.5 text-xs font-semibold">
            Brake disc secured
          </Badge>
          <Badge className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${isWeightVerified ? 'bg-emerald-100 text-emerald-800' : 'bg-[var(--accent)] text-[var(--accent-foreground)]'}`}>
            {isWeightVerified ? 'Weight Verified' : 'Heavy item weight unverified'}
          </Badge>
        </div>
        <div className="mt-4 rounded-lg bg-[var(--accent)] p-4">
          <div className="flex gap-3 items-start">
            <Icon icon="lucide:circle-alert" className="text-[var(--destructive)] text-xl shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-[var(--accent-foreground)]">
                Cargo estimate includes an unverified 62 kg brake-disc record. Confirm physical weight before loading.
              </p>
              {!isWeightVerified && (
                <button
                  onClick={onVerifyWeight}
                  className="mt-2 text-xs font-bold text-[var(--primary)] hover:underline flex items-center gap-1"
                >
                  <Icon icon="lucide:check" className="w-3.5 h-3.5" /> Mark as Verified
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
        <h2 className="text-lg font-heading font-semibold text-[var(--foreground)]">Dispatch shipments</h2>
        <div className="mt-4 space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="font-semibold text-[var(--foreground)]">CM-LAG-2206 · Lekki</span>
            <span className="text-[var(--muted-foreground)]">94 kg</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold text-[var(--foreground)]">CM-LAG-2208 · Ajah</span>
            <span className="text-[var(--muted-foreground)]">62 kg</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold text-[var(--foreground)]">CM-LAG-2210 · Lekki</span>
            <span className="text-[var(--muted-foreground)]">30 kg</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const DriverCard: React.FC<DriverCardProps> = ({ driver, isSelected, onSelect }) => {
  const statusColors = {
    success: 'bg-emerald-100 text-emerald-800',
    secondary: 'bg-[var(--secondary)] text-[var(--secondary-foreground)]',
    destructive: 'bg-rose-100 text-rose-800',
  };

  const noteColors = {
    success: 'text-emerald-600 font-semibold',
    muted: 'text-[var(--muted-foreground)]',
    destructive: 'text-rose-600 font-semibold',
  };

  return (
    <article
      onClick={() => onSelect(driver.id)}
      className={`rounded-lg border-2 p-4 cursor-pointer transition-all hover:shadow-md ${
        isSelected ? 'border-[var(--primary)] bg-[var(--card)] shadow-sm' : 'border-[var(--border)] bg-[var(--card)]'
      }`}
    >
      <div className="flex items-center gap-3">
        <img src={driver.avatar} alt={driver.name} className="h-10 w-10 rounded-full object-cover border border-gray-200" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-[var(--foreground)] truncate">{driver.name}</p>
          <p className="text-xs text-[var(--muted-foreground)] truncate">{driver.role}</p>
        </div>
        <Badge className={`rounded-full px-2 py-1 text-xs font-semibold shrink-0 ${statusColors[driver.statusType]}`}>
          {driver.status}
        </Badge>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
        <div className="bg-[var(--muted)] p-2 rounded-lg">
          <span className="text-[var(--muted-foreground)] block">Available</span>
          <b className="block mt-1 text-[var(--foreground)]">{driver.availability}</b>
        </div>
        <div className="bg-[var(--muted)] p-2 rounded-lg">
          <span className="text-[var(--muted-foreground)] block">Active load</span>
          <b className="block mt-1 text-[var(--foreground)]">{driver.activeLoad}</b>
        </div>
      </div>
      <p className={`mt-3 text-xs ${noteColors[driver.noteType]}`}>{driver.note}</p>
    </article>
  );
};

const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle, isSelected, onSelect }) => {
  const statusColors = {
    success: 'bg-emerald-100 text-emerald-800',
    accent: 'bg-[var(--accent)] text-[var(--accent-foreground)]',
    secondary: 'bg-[var(--secondary)] text-[var(--secondary-foreground)]',
  };

  const noteColors = {
    success: 'text-emerald-600 font-semibold',
    muted: 'text-[var(--muted-foreground)]',
    destructive: 'text-rose-600 font-semibold',
  };

  return (
    <article
      onClick={() => onSelect(vehicle.id)}
      className={`rounded-lg border-2 p-4 cursor-pointer transition-all hover:shadow-md ${
        isSelected ? 'border-[var(--primary)] bg-[var(--card)] shadow-sm' : 'border-[var(--border)] bg-[var(--card)]'
      }`}
    >
      <div className="flex justify-between items-start gap-2">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[var(--foreground)] truncate">{vehicle.name}</p>
          <p className="text-xs text-[var(--muted-foreground)] truncate">{vehicle.desc}</p>
        </div>
        <Badge className={`rounded-full px-2 py-1 text-xs font-semibold shrink-0 ${statusColors[vehicle.statusType]}`}>
          {vehicle.status}
        </Badge>
      </div>
      <div className="grid grid-cols-3 gap-2 mt-3 text-xs">
        <div className="bg-[var(--muted)] p-2 rounded-lg">
          <span className="text-[var(--muted-foreground)] block">Capacity</span>
          <b className="block mt-1 text-[var(--foreground)]">{vehicle.capacity}</b>
        </div>
        <div className="bg-[var(--muted)] p-2 rounded-lg">
          <span className="text-[var(--muted-foreground)] block">Cargo</span>
          <b className="block mt-1 text-[var(--foreground)]">{vehicle.cargo}</b>
        </div>
        <div className="bg-[var(--muted)] p-2 rounded-lg">
          <span className="text-[var(--muted-foreground)] block">Assigned</span>
          <b className="block mt-1 text-[var(--foreground)]">{vehicle.assigned}</b>
        </div>
      </div>
      <p className={`mt-3 text-xs ${noteColors[vehicle.noteType]}`}>{vehicle.note}</p>
    </article>
  );
};

const ConfirmationFooter: React.FC<ConfirmationFooterProps> = ({
  isConfirmed,
  onToggleConfirm,
  onConfirm,
  isConfirming,
  disabled,
}) => {
  return (
    <div className="mt-5 rounded-xl border border-[var(--border)] p-5 bg-[var(--card)]">
      <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
        <label className="flex items-start gap-3 cursor-pointer flex-1">
          <Input
            type="checkbox"
            disabled={isConfirming}
            checked={isConfirmed}
            onChange={onToggleConfirm}
            className="mt-1 h-4 w-4 rounded border-gray-300 text-[var(--primary)] focus:ring-[var(--primary)]"
          />
          <div>
            <p className="text-sm font-semibold text-[var(--foreground)]">
              I confirm capacity, availability and handling checks have been reviewed.
            </p>
            <p className="mt-1 text-xs text-[var(--muted-foreground)]">
              Critical assignment confirmation is intentionally gated in this prototype; live validation must occur in the operational system.
            </p>
          </div>
        </label>
        <button
          onClick={onConfirm}
          disabled={disabled || isConfirming}
          className={`min-h-11 rounded-lg px-5 text-sm font-semibold flex items-center gap-2 transition-all shrink-0 w-full md:w-auto justify-center ${
            disabled || isConfirming
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90'
          }`}
        >
          {isConfirming && <Icon icon="lucide:loader-2" className="animate-spin w-4 h-4" />}
          {isConfirming ? 'Confirming...' : 'Confirm eligible assignment'}
        </button>
      </div>
    </div>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const DriverAndVehicleAssignment: React.FC = () => {
  // State variables
  const [selectedDriverId, setSelectedDriverId] = useState<string>('driver-michael-eze');
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>('vehicle-van-12');
  const [isConfirmed, setIsConfirmed] = useState<boolean>(false);
  const [activeSidebarLink, setActiveSidebarLink] = useState<string>('Dispatch Board');
  const [isFilterOpen, setIsFilterOpen] = useState<boolean>(false);

  // Additional interactive states
  const [isWeightVerified, setIsWeightVerified] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [isReviewing, setIsReviewing] = useState<boolean>(false);
  const [isConfirming, setIsConfirming] = useState<boolean>(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'warning' | 'error' } | null>(null);

  // Filter criteria states
  const [driverFilter, setDriverFilter] = useState<string>('all');
  const [vehicleFilter, setVehicleFilter] = useState<string>('all');

  // Inject CSS variables to ensure styling matches the design tokens
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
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
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  // Event Handlers
  const currentDriver = DRIVERS_DATA.find((d) => d.id === selectedDriverId);
  const currentVehicle = VEHICLES_DATA.find((v) => v.id === selectedVehicleId);
  const eligible = currentDriver?.statusType === 'success' && currentVehicle?.statusType === 'success';

  const handleDriverSelect = (id: string) => {
    if (isConfirming) return;
    if (id !== selectedDriverId) setIsConfirmed(false);
    setSelectedDriverId(id);
    const driver = DRIVERS_DATA.find((d) => d.id === id);
    if (driver) {
      showToast(`Selected driver: ${driver.name}`, 'info');
    }
  };

  const handleVehicleSelect = (id: string) => {
    if (isConfirming) return;
    if (id !== selectedVehicleId) setIsConfirmed(false);
    setSelectedVehicleId(id);
    const vehicle = VEHICLES_DATA.find((v) => v.id === id);
    if (vehicle) {
      showToast(`Selected vehicle: ${vehicle.name}`, 'info');
    }
  };

  const handleToggleConfirm = () => {
    setIsConfirmed(!isConfirmed);
  };

  const handleConfirmAssignment = () => {
    if (isConfirming || !eligible) return;
    if (!isConfirmed) {
      showToast('Please check the confirmation box before proceeding.', 'warning');
      return;
    }
    setIsConfirming(true);
    setTimeout(() => {
      setIsConfirming(false);
      showToast('Assignment successfully confirmed and dispatched!', 'success');
    }, 1500);
  };

  const handleSaveDraft = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      showToast('Assignment draft saved successfully.', 'success');
    }, 1200);
  };

  const handleReviewAssignment = () => {
    setIsReviewing(true);
    setTimeout(() => {
      setIsReviewing(false);
      if (!eligible) {
        showToast('Warning: Selected combination contains unsuitable resources.', 'warning');
      } else {
        showToast('Validation passed! Ready for confirmation.', 'success');
      }
    }, 1200);
  };

  const handleToggleFilter = () => {
    setIsFilterOpen(!isFilterOpen);
  };

  const handleVerifyWeight = () => {
    setIsWeightVerified(true);
    showToast('Cargo weight verified at 62 kg.', 'success');
  };

  const showToast = (message: string, type: 'success' | 'info' | 'warning' | 'error') => {
    setToast({ message, type });
  };

  // Filter logic
  const filteredDrivers = DRIVERS_DATA.filter((driver) => {
    if (driverFilter === 'eligible') return driver.statusType === 'success';
    if (driverFilter === 'not-suitable') return driver.statusType === 'destructive';
    return true;
  });

  const filteredVehicles = VEHICLES_DATA.filter((vehicle) => {
    if (vehicleFilter === 'eligible') return vehicle.statusType === 'success';
    if (vehicleFilter === 'review') return vehicle.statusType === 'accent';
    return true;
  });


  return (
    <div className="min-h-screen w-full bg-[var(--background)] text-[var(--foreground)] flex flex-col relative font-sans">
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar activeLink={activeSidebarLink} onLinkClick={setActiveSidebarLink} />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Header */}
          <Header
            onSaveDraft={handleSaveDraft}
            onReviewAssignment={handleReviewAssignment}
            isSaving={isSaving}
            isReviewing={isReviewing}
          />

          {/* Page Body */}
          <main className="p-7 max-w-[1600px] w-full mx-auto flex-1">
            <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[var(--primary)] tracking-wider">DISPATCH RESOURCE MATCHING</p>
                <h1 className="mt-1 text-3xl font-heading font-bold text-[var(--foreground)]">Driver and Vehicle Assignment</h1>
                <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                  Match qualified people and equipment to dispatch requirements before operational confirmation.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-6">
              {/* Left Column: Requirements & Summary */}
              <section className="col-span-12 lg:col-span-5 space-y-5">
                <DispatchSummaryCard shipmentCount={3} stopCount={6} totalLoad="186 kg" />
                <RequirementsPanel onVerifyWeight={handleVerifyWeight} isWeightVerified={isWeightVerified} />
              </section>

              {/* Right Column: Resource Matching */}
              <section className="col-span-12 lg:col-span-7">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] overflow-hidden shadow-sm">
                  {/* Resource Header */}
                  <div className="p-5 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-lg font-heading font-semibold text-[var(--foreground)]">Eligible resource combinations</h2>
                      <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                        Availability and suitability are evaluated against the dispatch requirements shown.
                      </p>
                    </div>
                    <button
                      onClick={handleToggleFilter}
                      className={`h-10 rounded-lg border px-3 text-sm flex items-center gap-2 transition-colors ${
                        isFilterOpen
                          ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]'
                          : 'border-[var(--border)] text-[var(--foreground)] hover:bg-gray-50'
                      }`}
                    >
                      <Icon icon="lucide:funnel" />
                      Filter resources
                    </button>
                  </div>

                  {/* Filter Dropdown Panel */}
                  {isFilterOpen && (
                    <div className="p-5 bg-[var(--secondary)] border-b border-[var(--border)] grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fadeIn">
                      <div>
                        <label className="block text-xs font-semibold text-[var(--secondary-foreground)] mb-2">
                          Filter Drivers
                        </label>
                        <Select
                          value={driverFilter}
                          onChange={(e) => setDriverFilter(e.target.value)}
                          className="w-full h-10 rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 text-sm text-[var(--foreground)] focus:ring-2 focus:ring-[var(--primary)]"
                        >
                          <option value="all">All Drivers</option>
                          <option value="eligible">Eligible Only</option>
                          <option value="not-suitable">Not Suitable Only</option>
                        </Select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[var(--secondary-foreground)] mb-2">
                          Filter Vehicles
                        </label>
                        <Select
                          value={vehicleFilter}
                          onChange={(e) => setVehicleFilter(e.target.value)}
                          className="w-full h-10 rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 text-sm text-[var(--foreground)] focus:ring-2 focus:ring-[var(--primary)]"
                        >
                          <option value="all">All Vehicles</option>
                          <option value="eligible">Eligible Only</option>
                          <option value="review">Review Required</option>
                        </Select>
                      </div>
                    </div>
                  )}

                  <div className="p-5">
                    {/* Recommendation Banner */}
                    <div className="rounded-xl bg-[var(--secondary)] p-4 flex items-center gap-4 shadow-sm">
                      <div className="h-10 w-10 rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] flex items-center justify-center shrink-0">
                        <Icon icon="lucide:zap" className="text-xl" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-[var(--secondary-foreground)] truncate">
                          {currentDriver && currentVehicle
                            ? `Selected: ${currentDriver.name} + ${currentVehicle.name.split('·')[0]}`
                            : 'Select a driver and vehicle combination'}
                        </p>
                        <p className="mt-1 text-xs text-[var(--muted-foreground)] truncate">
                          {selectedDriverId === 'driver-michael-eze' && selectedVehicleId === 'vehicle-van-12'
                            ? 'Recommended combination: Qualified for special handling, available until 17:30, with 61% projected load utilization.'
                            : 'Custom combination selected. Ensure capacity and qualifications are verified.'}
                        </p>
                      </div>
                      <Badge className="ml-auto rounded-full bg-[var(--tertiary)] text-white px-3 py-1 text-xs font-semibold shrink-0">
                        {selectedDriverId === 'driver-michael-eze' && selectedVehicleId === 'vehicle-van-12' ? 'Recommended' : 'Custom'}
                      </Badge>
                    </div>

                    {/* Resource Grid */}
                    <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
                      {/* Drivers Column */}
                      <div>
                        <div className="flex justify-between items-center mb-3">
                          <h3 className="text-sm font-heading font-semibold text-[var(--foreground)]">Available drivers</h3>
                          <span className="text-xs text-[var(--muted-foreground)]">{filteredDrivers.length} shown</span>
                        </div>
                        <div className="space-y-3">
                          {filteredDrivers.map((driver) => (
                            <DriverCard
                              key={driver.id}
                              driver={driver}
                              isSelected={selectedDriverId === driver.id}
                              onSelect={handleDriverSelect}
                            />
                          ))}
                          {filteredDrivers.length === 0 && (
                            <p className="text-sm text-[var(--muted-foreground)] text-center py-6">No drivers match the filter.</p>
                          )}
                        </div>
                      </div>

                      {/* Vehicles Column */}
                      <div>
                        <div className="flex justify-between items-center mb-3">
                          <h3 className="text-sm font-heading font-semibold text-[var(--foreground)]">Available vehicles</h3>
                          <span className="text-xs text-[var(--muted-foreground)]">{filteredVehicles.length} shown</span>
                        </div>
                        <div className="space-y-3">
                          {filteredVehicles.map((vehicle) => (
                            <VehicleCard
                              key={vehicle.id}
                              vehicle={vehicle}
                              isSelected={selectedVehicleId === vehicle.id}
                              onSelect={handleVehicleSelect}
                            />
                          ))}
                          {filteredVehicles.length === 0 && (
                            <p className="text-sm text-[var(--muted-foreground)] text-center py-6">No vehicles match the filter.</p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Confirmation Footer */}
                    {!eligible && (
                      <p role="status" className="mt-4 text-sm text-destructive">
                        Select an eligible driver and vehicle before confirming.
                      </p>
                    )}
                    <ConfirmationFooter
                      isConfirmed={isConfirmed}
                      onToggleConfirm={handleToggleConfirm}
                      onConfirm={handleConfirmAssignment}
                      isConfirming={isConfirming}
                      disabled={!isConfirmed || !eligible}
                    />
                  </div>
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default DriverAndVehicleAssignment;