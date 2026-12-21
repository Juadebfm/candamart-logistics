import { Modal as SharedModal } from '../components/ui';
import { Badge, Textarea, Select, Input } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';

// ==========================================
// TYPES & INTERFACES
// ==========================================

interface Note {
  id: number;
  author: string;
  time: string;
  text: string;
}

interface TimelineLog {
  id: number;
  title: string;
  time: string;
  desc: string;
  type: 'success' | 'primary' | 'warning' | 'danger';
}

interface DriverInfo {
  name: string;
  phone: string;
  avatar: string;
  vehicle: string;
  plate: string;
  specs: string;
  capacityUsed: number;
}

// ==========================================
// SUB-COMPONENTS
// ==========================================

// 1. Sidebar Component
interface SidebarProps {
  activeNavigation: string;
  onNavClick: (item: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeNavigation, onNavClick }) => {
  const navItems = [
    { name: 'Overview', icon: 'lucide:layout-dashboard' },
    { name: 'Orders & Shipments', icon: 'lucide:package' },
    { name: 'Route Optimization', icon: 'lucide:map' },
    { name: 'Dispatch Management', icon: 'lucide:send' },
  ];

  return (
    <aside className="w-64 shrink-0 border-r border-border bg-card p-4 flex flex-col h-screen sticky top-0">
      <div className="flex items-center gap-3 px-2 mb-7">
        <div className="h-10 w-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-heading font-bold text-lg">
          C
        </div>
        <div>
          <p className="font-heading font-bold tracking-tight">CADNA MART</p>
          <p className="text-xs text-muted-foreground">Logistics Portal</p>
        </div>
      </div>

      <nav className="space-y-1 text-sm flex-1">
        {navItems.map((item) => {
          const isActive = activeNavigation === item.name;
          return (
            <button
              key={item.name}
              onClick={() => onNavClick(item.name)}
              className={`w-full min-h-11 px-3 rounded-lg flex items-center gap-3 transition-colors text-left ${
                isActive
                  ? 'bg-secondary text-secondary-foreground font-semibold'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <Icon icon={item.icon} className="w-5 h-5" />
              {item.name}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto rounded-xl bg-secondary p-4">
        <p className="text-xs font-semibold text-secondary-foreground tracking-wider uppercase">
          Field Status
        </p>
        <p className="mt-1 text-lg font-heading font-bold text-secondary-foreground">
          12 active runs
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Last reported update 10:24
        </p>
      </div>
    </aside>
  );
};

// 2. Header Component
interface HeaderProps {
  isPaused: boolean;
  onPauseToggle: () => void;
  onOpenException: () => void;
  onOpenComplete: () => void;
}

const Header: React.FC<HeaderProps> = ({
  isPaused,
  onPauseToggle,
  onOpenException,
  onOpenComplete,
}) => {
  return (
    <header className="h-20 border-b border-border bg-card px-7 flex items-center justify-between sticky top-0 z-10">
      <div className="text-sm text-muted-foreground flex items-center gap-2">
        <span className="text-primary font-medium cursor-pointer hover:underline">
          Dispatch board
        </span>
        <span className="text-border">/</span>
        <span className="font-medium text-foreground">DSP-LAG-0398</span>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onOpenException}
          className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold flex items-center gap-2 hover:bg-muted transition-colors"
        >
          <Icon icon="lucide:alert-triangle" className="w-4 h-4 text-destructive" />
          Report exception
        </button>
        <button
          onClick={onPauseToggle}
          className={`min-h-11 rounded-lg border border-border px-4 text-sm font-semibold flex items-center gap-2 transition-colors ${
            isPaused
              ? 'bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100'
              : 'hover:bg-muted'
          }`}
        >
          <Icon icon={isPaused ? 'lucide:play' : 'lucide:pause'} className="w-4 h-4" />
          {isPaused ? 'Resume' : 'Pause'}
        </button>
        <button
          onClick={onOpenComplete}
          className="min-h-11 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity"
        >
          <Icon icon="lucide:check-circle" className="w-4 h-4" />
          Complete dispatch
        </button>
      </div>
    </header>
  );
};

// 3. StatCard Component
interface StatCardProps {
  title: string;
  value: string | number;
  subtext: string;
  isPrimary?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, subtext, isPrimary = false }) => {
  return (
    <div
      className={`rounded-xl p-4 border transition-all ${
        isPrimary
          ? 'bg-primary text-primary-foreground border-primary'
          : 'bg-card text-card-foreground border-border'
      }`}
    >
      <p className={`text-xs ${isPrimary ? 'opacity-80' : 'text-muted-foreground'}`}>{title}</p>
      <p className="mt-1 text-2xl font-heading font-bold">{value}</p>
      <p className={`mt-1 text-xs ${isPrimary ? 'opacity-80' : 'text-muted-foreground font-medium'}`}>
        {subtext}
      </p>
    </div>
  );
};

// 4. RouteMap Component
interface RouteMapProps {
  zoom: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
}

const RouteMap: React.FC<RouteMapProps> = ({ zoom, onZoomIn, onZoomOut }) => {
  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <div className="p-5 border-b border-border flex justify-between items-center">
        <div>
          <h2 className="text-lg font-heading font-semibold">Route map</h2>
          <p className="text-xs text-muted-foreground mt-1">
            Reported route pattern and estimated remaining path.
          </p>
        </div>
        <div className="flex gap-2">
          <Badge className="rounded-full bg-secondary text-secondary-foreground px-3 py-1 text-xs font-semibold flex items-center gap-1">
            <Icon icon="lucide:navigation" className="w-3 h-3" />
            11.2 km remaining
          </Badge>
          <Badge className="rounded-full bg-secondary text-secondary-foreground px-3 py-1 text-xs font-semibold flex items-center gap-1">
            <Icon icon="lucide:clock" className="w-3 h-3" />
            31 min est.
          </Badge>
        </div>
      </div>

      {/* Mock Map Container */}
      <div className="h-72 bg-slate-100 relative overflow-hidden select-none">
        {/* Grid Background to simulate map tiles */}
        <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]"></div>

        {/* Simulated Route Line */}
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M 100 220 Q 250 180 380 120 T 650 180"
            fill="none"
            stroke="var(--primary)"
            strokeWidth="4"
            strokeDasharray="8 4"
            className="animate-[dash_20s_linear_infinite]"
          />
        </svg>

        {/* Map Markers */}
        <div className="absolute bottom-16 left-14 rounded-full bg-secondary text-secondary-foreground px-3 py-2 text-xs font-semibold shadow-md border border-border flex items-center gap-1">
          <Icon icon="lucide:map-pin" className="text-primary" />
          Yaba hub · departed
        </div>

        <div className="absolute top-24 left-1/3 rounded-full bg-primary text-primary-foreground px-3 py-2 text-xs font-bold flex items-center gap-1.5 shadow-lg animate-bounce">
          <Icon icon="lucide:truck" className="w-4 h-4" />
          Van 12
        </div>

        <div className="absolute bottom-12 right-16 rounded-full bg-emerald-600 text-white px-3 py-2 text-xs font-bold shadow-md flex items-center gap-1">
          <Icon icon="lucide:flag" className="w-3.5 h-3.5" />
          Lekki · delivery stop
        </div>

        {/* Zoom Controls */}
        <div className="absolute top-4 right-4 rounded-lg bg-card border border-border p-1.5 flex flex-col gap-1 shadow-md">
          <button
            onClick={onZoomIn}
            className="h-8 w-8 rounded-md bg-muted hover:bg-secondary text-foreground font-bold flex items-center justify-center transition-colors"
            title="Zoom In"
          >
            <Icon icon="lucide:plus" className="w-4 h-4" />
          </button>
          <button
            onClick={onZoomOut}
            className="h-8 w-8 rounded-md bg-muted hover:bg-secondary text-foreground font-bold flex items-center justify-center transition-colors"
            title="Zoom Out"
          >
            <Icon icon="lucide:minus" className="w-4 h-4" />
          </button>
          <div className="text-[10px] text-center text-muted-foreground font-mono mt-1">
            {zoom}x
          </div>
        </div>

        {/* Map Legend */}
        <div className="absolute bottom-4 left-4 rounded-lg bg-card/90 backdrop-blur-sm border border-border p-2 text-xs shadow-sm flex items-center gap-3">
          <span className="flex items-center gap-1">
            <span className="w-3 h-1 bg-primary inline-block rounded"></span>
            Route Path
          </span>
          <span className="flex items-center gap-1">
            <Icon icon="lucide:truck" className="text-primary w-3.5 h-3.5" />
            Current Position
          </span>
        </div>
      </div>
    </div>
  );
};

// 5. SequenceTimeline Component
const SequenceTimeline: React.FC = () => {
  const checkpoints = [
    {
      id: 1,
      title: 'Okey Auto Parts · Ikeja pickup',
      timePlanned: '09:05',
      timeActual: '09:11',
      desc: '52 kg sealed · Chukwudi Obi confirmed manifest',
      completed: true,
    },
    {
      id: 2,
      title: 'Rex Suspension Hub · Gbagada pickup',
      timePlanned: '09:42',
      timeActual: '09:48',
      desc: '44 kg sealed · Special handling checked',
      completed: true,
    },
    {
      id: 3,
      title: 'Yaba Battery & Filters · Pickup',
      timePlanned: '10:06',
      timeActual: '10:06',
      desc: '30 kg sealed · Battery upright confirmed',
      completed: true,
    },
    {
      id: 4,
      title: 'Chinwe Nwosu · Lekki Phase 1 delivery',
      timePlanned: '12:45',
      timeActual: 'Deadline 13:00',
      desc: 'Call customer on approach · 14 Fola Osibo Street',
      completed: false,
    },
  ];

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-lg font-heading font-semibold">Pickup &amp; delivery sequence</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Actual versus planned execution checkpoints.
          </p>
        </div>
        <Badge className="rounded-full bg-secondary text-secondary-foreground px-3 py-1 text-xs font-semibold flex items-center gap-1">
          <Icon icon="lucide:check-circle-2" className="w-3.5 h-3.5 text-emerald-600" />3 of 4 completed
        </Badge>
      </div>

      <div className="mt-5 space-y-4 relative before:absolute before:bottom-2 before:top-2 before:left-[18px] before:w-0.5 before:bg-border">
        {checkpoints.map((cp) => (
          <div key={cp.id} className="flex gap-4 relative">
            {cp.completed ? (
              <div className="h-9 w-9 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 z-10 border border-emerald-200">
                <Icon icon="lucide:check" className="w-5 h-5" />
              </div>
            ) : (
              <div className="h-9 w-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold shrink-0 z-10">
                {cp.id}
              </div>
            )}
            <div className={`flex-1 pb-4 ${cp.id !== checkpoints.length ? 'border-b border-border' : ''}`}>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                <p className="text-sm font-semibold text-foreground">{cp.title}</p>
                <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded">
                  {cp.completed ? `Planned ${cp.timePlanned} · Actual ${cp.timeActual}` : `ETA ${cp.timePlanned} · ${cp.timeActual}`}
                </span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{cp.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 6. ShipmentManifest Component
const ShipmentManifest: React.FC = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-heading font-semibold">Shipment manifest</h2>
      <div className="mt-4 rounded-lg border border-border overflow-hidden">
        <div className="grid grid-cols-5 gap-3 bg-muted p-3 text-xs font-semibold text-muted-foreground">
          <span>SHIPMENT / ORDER</span>
          <span>SELLER COUNT</span>
          <span>PACKAGES</span>
          <span>LOAD</span>
          <span>DELIVERY</span>
        </div>
        <div className="grid grid-cols-5 gap-3 p-3 text-sm items-center hover:bg-muted/30 transition-colors">
          <div className="font-semibold text-primary">
            <span className="hover:underline cursor-pointer">CM-LAG-2184</span>
            <br />
            <span className="text-xs text-muted-foreground">#CM-98421</span>
          </div>
          <span className="text-foreground">3 sellers</span>
          <span className="text-foreground">14 sealed</span>
          <span className="text-foreground">126 kg · 0.82 m³</span>
          <span className="text-foreground font-medium">Lekki Phase 1</span>
        </div>
      </div>
    </div>
  );
};

// 7. DriverVehicleCard Component
interface DriverVehicleCardProps {
  driver: DriverInfo;
  onOpenReassign: () => void;
}

const DriverVehicleCard: React.FC<DriverVehicleCardProps> = ({ driver, onOpenReassign }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-heading font-semibold">Driver &amp; vehicle</h2>
      <div className="mt-4 flex gap-3 items-center">
        <img
          src={driver.avatar}
          alt={driver.name}
          className="h-11 w-11 rounded-full object-cover border border-border"
        />
        <div>
          <p className="text-sm font-semibold text-foreground">{driver.name}</p>
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            <Icon icon="lucide:phone" className="w-3 h-3" />
            {driver.phone} · Dispatch certified
          </p>
        </div>
      </div>

      <div className="mt-4 rounded-lg bg-muted p-4">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-semibold text-foreground">{driver.vehicle}</p>
            <p className="text-xs text-muted-foreground">
              {driver.plate} · {driver.specs}
            </p>
          </div>
          <Icon icon="lucide:truck" className="w-5 h-5 text-primary" />
        </div>
        <div className="mt-3 h-2 rounded-full bg-card overflow-hidden">
          <div
            className="h-full rounded-full bg-primary transition-all duration-500"
            style={{ width: `${driver.capacityUsed}%` }}
          ></div>
        </div>
        <p className="mt-2 text-xs text-muted-foreground font-medium">
          126 kg route load · {driver.capacityUsed}% planned capacity
        </p>
      </div>

      <button
        onClick={onOpenReassign}
        className="mt-4 min-h-11 w-full rounded-lg border border-border text-sm font-semibold hover:bg-muted transition-colors flex items-center justify-center gap-2"
      >
        <Icon icon="lucide:user-cog" className="w-4 h-4" />
        Reassign resources
      </button>
    </div>
  );
};

// 8. DispatchTimeline Component
interface DispatchTimelineProps {
  logs: TimelineLog[];
}

const DispatchTimeline: React.FC<DispatchTimelineProps> = ({ logs }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-heading font-semibold">Dispatch timeline</h2>
      <div className="mt-4 space-y-4 text-sm relative before:absolute before:bottom-2 before:top-2 before:left-[5px] before:w-0.5 before:bg-border">
        {logs.map((log) => (
          <div key={log.id} className="flex gap-3 relative">
            <span
              className={`h-2.5 w-2.5 mt-1.5 rounded-full shrink-0 z-10 ${
                log.type === 'success'
                  ? 'bg-emerald-500 ring-4 ring-emerald-100'
                  : log.type === 'warning'
                  ? 'bg-amber-500 ring-4 ring-amber-100'
                  : log.type === 'danger'
                  ? 'bg-rose-500 ring-4 ring-rose-100'
                  : 'bg-primary ring-4 ring-indigo-100'
              }`}
            ></span>
            <div>
              <p className="font-semibold text-foreground">{log.title}</p>
              <p className="text-xs text-muted-foreground">
                {log.time} · {log.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 9. OperationalNotesSection Component
interface OperationalNotesSectionProps {
  notes: Note[];
  onAddNote: (text: string) => void;
}

const OperationalNotesSection: React.FC<OperationalNotesSectionProps> = ({ notes, onAddNote }) => {
  const [noteText, setNoteText] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    onAddNote(noteText);
    setNoteText('');
    setIsAdding(false);
  };

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-heading font-semibold">Operational notes</h2>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="text-primary text-sm font-semibold hover:underline flex items-center gap-1"
        >
          <Icon icon={isAdding ? 'lucide:x' : 'lucide:plus'} className="w-4 h-4" />
          {isAdding ? 'Cancel' : 'Add note'}
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="mt-3 space-y-2">
          <Textarea
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="Type operational note..."
            className="w-full min-h-20 p-2 text-sm rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary bg-background"
            required
          />
          <button
            type="submit"
            className="px-3 py-1.5 bg-primary text-primary-foreground rounded-lg text-xs font-semibold hover:opacity-90 transition-opacity"
          >
            Save Note
          </button>
        </form>
      )}

      <div className="mt-4 space-y-3 max-h-60 overflow-y-auto pr-1">
        {notes.map((note) => (
          <div key={note.id} className="rounded-lg bg-secondary p-3 border border-indigo-50/50">
            <div className="flex justify-between items-center">
              <p className="text-xs font-semibold text-secondary-foreground">{note.author}</p>
              <span className="text-[10px] text-muted-foreground">{note.time}</span>
            </div>
            <p className="mt-1 text-xs text-secondary-foreground leading-relaxed">{note.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// 10. CriticalActionsCard Component
interface CriticalActionsCardProps {
  onOpenException: () => void;
  onOpenComplete: () => void;
}

const CriticalActionsCard: React.FC<CriticalActionsCardProps> = ({
  onOpenException,
  onOpenComplete,
}) => {
  return (
    <div className="rounded-xl bg-accent p-5 border border-pink-100">
      <h2 className="text-lg font-heading font-semibold text-accent-foreground">
        Critical action confirmation
      </h2>
      <p className="mt-2 text-sm text-accent-foreground/80 leading-relaxed">
        Completing or exceptioning a dispatch must record the operator, time, outcome and supporting
        evidence.
      </p>
      <div className="mt-4 flex gap-2">
        <button
          onClick={onOpenException}
          className="min-h-11 flex-1 rounded-lg bg-destructive text-destructive-foreground text-sm font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5"
        >
          <Icon icon="lucide:alert-triangle" className="w-4 h-4" />
          Report exception
        </button>
        <button
          onClick={onOpenComplete}
          className="min-h-11 flex-1 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5"
        >
          <Icon icon="lucide:check-circle" className="w-4 h-4" />
          Complete dispatch
        </button>
      </div>
      <p className="mt-3 text-xs text-accent-foreground/60 italic">
        Confirmation dialogs will prompt for verification before applying changes.
      </p>
    </div>
  );
};

// ==========================================
// MODALS (INTERACTIVE DIALOGS)
// ==========================================

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <SharedModal onClose={onClose} label="Dispatch Details">
      <div className="bg-card text-card-foreground rounded-xl border border-border w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-150">
        <div className="p-5 border-b border-border flex justify-between items-center">
          <h3 className="text-lg font-heading font-bold">{title}</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <Icon icon="lucide:x" className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </SharedModal>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const DispatchDetails: React.FC = () => {
  // State Variables
  const [activeNavigation, setActiveNavigation] = useState('Dispatch Management');
  const [dispatchStatus, setDispatchStatus] = useState('Out for delivery');
  const [isPaused, setIsPaused] = useState(false);
  const [mapZoom, setMapZoom] = useState(12);
  const [operationalNotes, setOperationalNotes] = useState<Note[]>([
    {
      id: 1,
      author: 'Dispatch team',
      time: '10:12',
      text: 'Battery remains upright. Customer requests call at gate before entry.',
    },
  ]);

  // Modals visibility
  const [showExceptionModal, setShowExceptionModal] = useState(false);
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [showReassignModal, setShowReassignModal] = useState(false);

  // Dynamic Driver & Vehicle State
  const [driverInfo, setDriverInfo] = useState<DriverInfo>({
    name: 'Michael Eze',
    phone: '+234 803 221 6194',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
    vehicle: 'Van 12 · Toyota Hiace',
    plate: 'VHC-LAG-012',
    specs: '1.5T panel van',
    capacityUsed: 76,
  });

  // Timeline Logs State
  const [timelineLogs, setTimelineLogs] = useState<TimelineLog[]>([
    {
      id: 1,
      title: 'Dispatch started',
      time: '10:24',
      desc: 'Michael Eze confirmed departure',
      type: 'success',
    },
    {
      id: 2,
      title: 'Manifest sealed',
      time: '10:16',
      desc: '14 packages scanned',
      type: 'primary',
    },
    {
      id: 3,
      title: 'Assigned and scheduled',
      time: '08:38',
      desc: 'Ada Okafor',
      type: 'primary',
    },
  ]);

  // Form states for modals
  const [exceptionReason, setExceptionReason] = useState('Traffic Delay');
  const [exceptionDetails, setExceptionDetails] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [deliveryStatus, setDeliveryStatus] = useState('Successful');
  const [selectedDriver, setSelectedDriver] = useState('Michael Eze');
  const [selectedVehicle, setSelectedVehicle] = useState('Van 12 · Toyota Hiace');

  const [isLoading, setIsLoading] = useState(false);

  // Event Handlers
  const handleNavigationClick = (item: string) => {
    setActiveNavigation(item);
  };

  const handlePauseToggle = () => {
    setIsPaused((prev) => {
      const nextState = !prev;
      if (nextState) {
        setDispatchStatus('Paused');
        // Add log
        const newLog: TimelineLog = {
          id: Date.now(),
          title: 'Dispatch Paused',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          desc: 'Operator requested temporary pause',
          type: 'warning',
        };
        setTimelineLogs((prevLogs) => [newLog, ...prevLogs]);
      } else {
        setDispatchStatus('Out for delivery');
        const newLog: TimelineLog = {
          id: Date.now(),
          title: 'Dispatch Resumed',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          desc: 'Operator resumed delivery run',
          type: 'success',
        };
        setTimelineLogs((prevLogs) => [newLog, ...prevLogs]);
      }
      return nextState;
    });
  };

  const handleZoomIn = () => {
    setMapZoom((prev) => Math.min(prev + 1, 18));
  };

  const handleZoomOut = () => {
    setMapZoom((prev) => Math.max(prev - 1, 1));
  };

  const handleOpenExceptionModal = () => setShowExceptionModal(true);
  const handleOpenCompleteModal = () => setShowCompleteModal(true);
  const handleOpenReassignModal = () => setShowReassignModal(true);

  const handleAddNote = (text: string) => {
    const newNote: Note = {
      id: Date.now(),
      author: 'Dispatch team',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text,
    };
    setOperationalNotes((prev) => [newNote, ...prev]);
  };

  // Modal Submissions
  const handleExceptionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setDispatchStatus('Exception Reported');
      // Add log
      const newLog: TimelineLog = {
        id: Date.now(),
        title: `Exception: ${exceptionReason}`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        desc: exceptionDetails || 'No additional details provided',
        type: 'danger',
      };
      setTimelineLogs((prev) => [newLog, ...prev]);
      setShowExceptionModal(false);
      setExceptionDetails('');
    }, 1200);
  };

  const handleCompleteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setDispatchStatus('Completed');
      // Add log
      const newLog: TimelineLog = {
        id: Date.now(),
        title: 'Dispatch Completed',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        desc: `Delivered to ${recipientName || 'Recipient'} · Status: ${deliveryStatus}`,
        type: 'success',
      };
      setTimelineLogs((prev) => [newLog, ...prev]);
      setShowCompleteModal(false);
      setRecipientName('');
    }, 1200);
  };

  const handleReassignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);

      const driverAvatars: Record<string, string> = {
        'Michael Eze': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
        'Sarah Connor': 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80',
        'David King': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
      };

      const driverPhones: Record<string, string> = {
        'Michael Eze': '+234 803 221 6194',
        'Sarah Connor': '+234 812 345 6789',
        'David King': '+234 905 987 6543',
      };

      const vehiclePlates: Record<string, string> = {
        'Van 12 · Toyota Hiace': 'VHC-LAG-012',
        'Van 05 · Ford Transit': 'VHC-LAG-005',
        'Truck 03 · Mercedes Sprinter': 'TRK-LAG-003',
      };

      setDriverInfo({
        name: selectedDriver,
        phone: driverPhones[selectedDriver] || '+234 000 000 0000',
        avatar: driverAvatars[selectedDriver] || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80',
        vehicle: selectedVehicle,
        plate: vehiclePlates[selectedVehicle] || 'VHC-LAG-XXX',
        specs: selectedVehicle.includes('Truck') ? '2.5T Box Truck' : '1.5T Panel Van',
        capacityUsed: selectedVehicle.includes('Truck') ? 55 : 76,
      });

      // Add log
      const newLog: TimelineLog = {
        id: Date.now(),
        title: 'Resources Reassigned',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        desc: `Assigned to ${selectedDriver} with ${selectedVehicle}`,
        type: 'primary',
      };
      setTimelineLogs((prev) => [newLog, ...prev]);
      setShowReassignModal(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen w-full bg-background text-foreground flex flex-col relative">
      {/* Injecting CSS Variables & Custom Styles */}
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
          --tertiary-foreground: #272727;
          --destructive-foreground: #FFFFFF;
          --secondary-text: #787580;
          --accent-text: #84717C;
          --destructive-text: #DC2626;
        }
        .bg-card { color: var(--card-foreground); }
        .bg-primary { color: var(--primary-foreground); }
        .bg-secondary { color: var(--secondary-foreground); }
        .bg-accent { color: var(--accent-foreground, var(--foreground)); }
        .bg-destructive { color: var(--destructive-foreground, var(--primary-foreground)); }
        .text-primary { color: var(--primary-text, var(--primary)); }
        .text-secondary { color: var(--secondary-text, var(--secondary)); }
        .text-tertiary { color: var(--tertiary-text, var(--tertiary)); }
        .text-accent { color: var(--accent-text, var(--accent)); }
        .text-destructive { color: var(--destructive-text, var(--destructive)); }
        @keyframes dash {
          to {
            stroke-dashoffset: -40;
          }
        }
      `}</style>

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar activeNavigation={activeNavigation} onNavClick={handleNavigationClick} />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto">
          {/* Header */}
          <Header
            isPaused={isPaused}
            onPauseToggle={handlePauseToggle}
            onOpenException={handleOpenExceptionModal}
            onOpenComplete={handleOpenCompleteModal}
          />

          <div className="p-7 max-w-[1600px] mx-auto">
            {/* Page Title & Safeguard Banner */}
            <div className="flex flex-col lg:flex-row justify-between items-start gap-4 mb-6">
              <div>
                <button
                  onClick={() => setActiveNavigation('Dispatch Management')}
                  className="text-sm text-primary font-semibold flex items-center gap-1 hover:underline"
                >
                  <Icon icon="lucide:arrow-left" className="w-4 h-4" />
                  Dispatch board
                </button>
                <div className="flex items-center gap-3 mt-3 flex-wrap">
                  <h1 className="text-2xl font-heading font-bold">Dispatch DSP-LAG-0398</h1>
                  <span
                    className={`rounded-full px-3 py-1 text-sm font-semibold flex items-center gap-1.5 ${
                      dispatchStatus === 'Completed'
                        ? 'bg-emerald-100 text-emerald-800'
                        : dispatchStatus === 'Paused'
                        ? 'bg-amber-100 text-amber-800'
                        : dispatchStatus === 'Exception Reported'
                        ? 'bg-rose-100 text-rose-800'
                        : 'bg-secondary text-secondary-foreground'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        dispatchStatus === 'Completed'
                          ? 'bg-emerald-500'
                          : dispatchStatus === 'Paused'
                          ? 'bg-amber-500'
                          : dispatchStatus === 'Exception Reported'
                          ? 'bg-rose-500'
                          : 'bg-primary animate-pulse'
                      }`}
                    ></span>
                    {dispatchStatus}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Consolidated shipment run · Lekki Phase 1 · Released 10:24 WAT
                </p>
              </div>

              <div className="rounded-xl bg-accent p-3 max-w-sm border border-pink-100">
                <p className="text-xs font-semibold text-accent-foreground flex items-center gap-1">
                  <Icon icon="lucide:shield-alert" className="w-4 h-4 text-pink-600" />
                  OPERATIONAL SAFEGUARD
                </p>
                <p className="mt-1 text-xs text-accent-foreground/90 leading-relaxed">
                  Location, ETA and route progress are illustrative prototype signals, not a live tracking feed.
                </p>
              </div>
            </div>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column (8 cols) */}
              <section className="lg:col-span-8 space-y-5">
                {/* Stats Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <StatCard title="Shipments" value="1" subtext="Consolidated" />
                  <StatCard title="Packages" value="14" subtext="126 kg total" />
                  <StatCard
                    title="Remaining stops"
                    value={dispatchStatus === 'Completed' ? '0' : '1'}
                    subtext={dispatchStatus === 'Completed' ? 'Delivered' : 'ETA 12:45'}
                  />
                  <StatCard
                    title="Capacity use"
                    value={`${driverInfo.capacityUsed}%`}
                    subtext="126 / 165 kg route load"
                    isPrimary
                  />
                </div>

                {/* Route Map */}
                <RouteMap zoom={mapZoom} onZoomIn={handleZoomIn} onZoomOut={handleZoomOut} />

                {/* Sequence Timeline */}
                <SequenceTimeline />

                {/* Shipment Manifest */}
                <ShipmentManifest />
              </section>

              {/* Right Column (4 cols) */}
              <aside className="lg:col-span-4 space-y-5">
                {/* Driver & Vehicle Card */}
                <DriverVehicleCard driver={driverInfo} onOpenReassign={handleOpenReassignModal} />

                {/* Dispatch Timeline */}
                <DispatchTimeline logs={timelineLogs} />

                {/* Operational Notes */}
                <OperationalNotesSection notes={operationalNotes} onAddNote={handleAddNote} />

                {/* Critical Actions Card */}
                <CriticalActionsCard
                  onOpenException={handleOpenExceptionModal}
                  onOpenComplete={handleOpenCompleteModal}
                />
              </aside>
            </div>
          </div>
        </main>
      </div>

      {/* ==========================================
          MODALS IMPLEMENTATION
          ========================================== */}

      {/* 1. Exception Modal */}
      <Modal
        isOpen={showExceptionModal}
        onClose={() => setShowExceptionModal(false)}
        title="Report Exception"
      >
        <form onSubmit={handleExceptionSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-1">Exception Reason</label>
            <Select
              value={exceptionReason}
              onChange={(e) => setExceptionReason(e.target.value)}
              className="w-full p-2.5 rounded-lg border border-border bg-background text-sm focus:ring-2 focus:ring-primary focus:outline-none"
            >
              <option value="Traffic Delay">Traffic Delay</option>
              <option value="Vehicle Breakdown">Vehicle Breakdown</option>
              <option value="Customer Unavailable">Customer Unavailable</option>
              <option value="Incorrect Address">Incorrect Address</option>
              <option value="Damaged Package">Damaged Package</option>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">Additional Details</label>
            <Textarea
              value={exceptionDetails}
              onChange={(e) => setExceptionDetails(e.target.value)}
              placeholder="Provide context or immediate action taken..."
              className="w-full min-h-24 p-2.5 rounded-lg border border-border bg-background text-sm focus:ring-2 focus:ring-primary focus:outline-none"
              required
            />
          </div>
          <div className="flex gap-2 justify-end pt-2">
            <button
              type="button"
              onClick={() => setShowExceptionModal(false)}
              className="px-4 py-2 rounded-lg border border-border text-sm font-semibold hover:bg-muted"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-4 py-2 rounded-lg bg-destructive text-destructive-foreground text-sm font-semibold hover:opacity-90 flex items-center gap-2"
            >
              {isLoading ? (
                <>
                  <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
                  Reporting...
                </>
              ) : (
                'Confirm Exception'
              )}
            </button>
          </div>
        </form>
      </Modal>

      {/* 2. Complete Dispatch Modal */}
      <Modal
        isOpen={showCompleteModal}
        onClose={() => setShowCompleteModal(false)}
        title="Complete Dispatch Run"
      >
        <form onSubmit={handleCompleteSubmit} className="space-y-4">
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-800 flex gap-2">
            <Icon icon="lucide:info" className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              Completing this dispatch will mark all remaining stops as successfully delivered and
              notify the customers.
            </span>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">Recipient Name</label>
            <Input
              type="text"
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              placeholder="e.g. Chinwe Nwosu (Self)"
              className="w-full p-2.5 rounded-lg border border-border bg-background text-sm focus:ring-2 focus:ring-primary focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">Delivery Status</label>
            <div className="flex gap-4 mt-1">
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <Input
                  type="radio"
                  name="deliveryStatus"
                  value="Successful"
                  checked={deliveryStatus === 'Successful'}
                  onChange={() => setDeliveryStatus('Successful')}
                  className="text-primary focus:ring-primary"
                />
                Fully Successful
              </label>
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <Input
                  type="radio"
                  name="deliveryStatus"
                  value="Partially Successful"
                  checked={deliveryStatus === 'Partially Successful'}
                  onChange={() => setDeliveryStatus('Partially Successful')}
                  className="text-primary focus:ring-primary"
                />
                Partially Successful
              </label>
            </div>
          </div>
          <div className="flex gap-2 justify-end pt-2">
            <button
              type="button"
              onClick={() => setShowCompleteModal(false)}
              className="px-4 py-2 rounded-lg border border-border text-sm font-semibold hover:bg-muted"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 flex items-center gap-2"
            >
              {isLoading ? (
                <>
                  <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
                  Completing...
                </>
              ) : (
                'Confirm Completion'
              )}
            </button>
          </div>
        </form>
      </Modal>

      {/* 3. Reassign Resources Modal */}
      <Modal
        isOpen={showReassignModal}
        onClose={() => setShowReassignModal(false)}
        title="Reassign Driver & Vehicle"
      >
        <form onSubmit={handleReassignSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-1">Select Driver</label>
            <Select
              value={selectedDriver}
              onChange={(e) => setSelectedDriver(e.target.value)}
              className="w-full p-2.5 rounded-lg border border-border bg-background text-sm focus:ring-2 focus:ring-primary focus:outline-none"
            >
              <option value="Michael Eze">Michael Eze (Certified)</option>
              <option value="Sarah Connor">Sarah Connor (Certified)</option>
              <option value="David King">David King (Standard)</option>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">Select Vehicle</label>
            <Select
              value={selectedVehicle}
              onChange={(e) => setSelectedVehicle(e.target.value)}
              className="w-full p-2.5 rounded-lg border border-border bg-background text-sm focus:ring-2 focus:ring-primary focus:outline-none"
            >
              <option value="Van 12 · Toyota Hiace">Van 12 · Toyota Hiace (1.5T)</option>
              <option value="Van 05 · Ford Transit">Van 05 · Ford Transit (1.5T)</option>
              <option value="Truck 03 · Mercedes Sprinter">Truck 03 · Mercedes Sprinter (2.5T)</option>
            </Select>
          </div>
          <div className="flex gap-2 justify-end pt-2">
            <button
              type="button"
              onClick={() => setShowReassignModal(false)}
              className="px-4 py-2 rounded-lg border border-border text-sm font-semibold hover:bg-muted"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 flex items-center gap-2"
            >
              {isLoading ? (
                <>
                  <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
                  Reassigning...
                </>
              ) : (
                'Confirm Reassignment'
              )}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default DispatchDetails;