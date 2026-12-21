import { Modal } from '../components/ui';
import { Badge, Input, Select } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';

// ==========================================
// TYPES & INTERFACES
// ==========================================

export interface Zone {
  id: string;
  name: string;
  locations: string;
  serviceability: 'Serviceable' | 'Conditional';
  vehicles: string[];
  methods: string[];
  hours: string;
  window: string;
  activity: string;
  status: 'Active' | 'Review';
}

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

interface HeaderProps {
  onExport: () => void;
  onCreateClick: () => void;
  isExporting: boolean;
}

interface ZoneMapProps {
  zones: Zone[];
  selectedZoneId: string | null;
  onZoneSelect: (id: string | null) => void;
  zoomLevel: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
}

interface ZoneHealthCardProps {
  zones: Zone[];
}

interface ZoneTableProps {
  zones: Zone[];
  selectedZoneId: string | null;
  onZoneSelect: (id: string | null) => void;
}

interface ZoneTableRowProps {
  zone: Zone;
  isSelected: boolean;
  onSelect: () => void;
}

interface CreateZoneModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (zone: Omit<Zone, 'id' | 'activity'>) => void;
}

// ==========================================
// HELPER SUB-COMPONENTS
// ==========================================

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const navItems = [
    { name: 'Overview', icon: 'lucide:layout-dashboard' },
    { name: 'Delivery planning', icon: 'lucide:route' },
    { name: 'Zones & pricing', icon: 'lucide:map' },
    { name: 'Dispatch management', icon: 'lucide:send' },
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
              className={`w-full min-h-11 rounded-lg px-3 flex items-center gap-3 font-medium transition-colors text-left ${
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
        <p className="text-xs font-semibold text-secondary-foreground">CONFIGURATION CONTROL</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Zone changes require an operational review before activation.
        </p>
      </div>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({ onExport, onCreateClick, isExporting }) => {
  return (
    <header className="h-20 border-b border-border bg-card px-7 flex items-center justify-between">
      <div>
        <p className="text-xs text-muted-foreground">Configuration / Delivery coverage</p>
        <h1 className="mt-1 text-2xl font-heading font-bold text-foreground">Zone Management</h1>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onExport}
          disabled={isExporting}
          className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-muted transition-colors flex items-center gap-2 disabled:opacity-50"
        >
          {isExporting ? (
            <>
              <Icon icon="lucide:loader-2" className="animate-spin w-4 h-4" />
              Exporting...
            </>
          ) : (
            <>
              <Icon icon="lucide:download" className="w-4 h-4" />
              Export zones
            </>
          )}
        </button>
        <button
          onClick={onCreateClick}
          className="min-h-11 rounded-lg bg-primary text-primary-foreground px-4 flex items-center gap-2 text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          <Icon icon="lucide:plus" className="w-4 h-4" />
          Create zone
        </button>
      </div>
    </header>
  );
};

const ZoneMap: React.FC<ZoneMapProps> = ({
  zones,
  selectedZoneId,
  onZoneSelect,
  zoomLevel,
  onZoomIn,
  onZoomOut,
}) => {
  // Map positions for mock visualization
  const positions: Record<string, string> = {
    '1': 'top-16 left-12',
    '2': 'top-48 left-48',
    '3': 'top-20 right-16',
    '4': 'bottom-20 right-16',
  };

  return (
    <section className="col-span-7 rounded-xl border border-border bg-card overflow-hidden flex flex-col">
      <div className="p-5 border-b border-border flex justify-between items-center">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Lagos service coverage</h2>
          <p className="text-xs text-muted-foreground mt-1">
            Geographic boundaries are illustrative configuration surfaces.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onZoomOut}
            disabled={zoomLevel <= 0.6}
            className="h-9 w-9 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors disabled:opacity-50"
          >
            <Icon icon="lucide:minus" className="w-4 h-4" />
          </button>
          <span className="flex items-center text-xs font-mono px-2 bg-muted rounded-lg">
            {Math.round(zoomLevel * 100)}%
          </span>
          <button
            onClick={onZoomIn}
            disabled={zoomLevel >= 1.8}
            className="h-9 w-9 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors disabled:opacity-50"
          >
            <Icon icon="lucide:plus" className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="h-[510px] bg-muted relative overflow-hidden flex-1">
        {/* Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

        {/* Zoomable Container */}
        <div
          className="absolute inset-0 transition-transform duration-300 ease-out"
          style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'center' }}
        >
          {/* Mock Map Shape */}
          <div className="absolute inset-12 rounded-3xl border-2 border-dashed border-border bg-card/40 backdrop-blur-xs flex items-center justify-center">
            <span className="text-xs font-semibold text-muted-foreground/40 uppercase tracking-widest">
              Lagos Metropolitan Area
            </span>
          </div>

          {/* Interactive Zone Markers */}
          {zones.map((zone) => {
            const posClass = positions[zone.id] || 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2';
            const isSelected = selectedZoneId === zone.id;

            return (
              <button
                key={zone.id}
                onClick={() => onZoneSelect(isSelected ? null : zone.id)}
                className={`absolute ${posClass} rounded-xl p-3 shadow-md transition-all duration-200 text-left border ${
                  isSelected
                    ? 'ring-2 ring-primary scale-105 z-10'
                    : 'hover:scale-102 hover:shadow-lg'
                } ${
                  zone.status === 'Active'
                    ? 'bg-primary text-primary-foreground border-primary/20'
                    : 'bg-accent text-accent-foreground border-accent/20'
                }`}
              >
                <p className="text-xs font-bold">{zone.name}</p>
                <p className="text-[10px] opacity-90 mt-0.5">
                  {zone.status} · {zone.hours}
                </p>
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="absolute bottom-5 left-5 rounded-lg bg-card border border-border p-3 text-xs shadow-sm">
          <p className="font-semibold text-foreground">Zone legend</p>
          <div className="mt-2 flex gap-3">
            <span className="text-primary flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-primary" /> Active
            </span>
            <span className="text-tertiary flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-tertiary" /> Full service
            </span>
            <span className="text-accent-foreground flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-accent-foreground" /> Limited
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

const ZoneHealthCard: React.FC<ZoneHealthCardProps> = ({ zones }) => {
  const totalZones = zones.length;
  const activeZones = zones.filter((z) => z.status === 'Active').length;
  const reviewZones = zones.filter((z) => z.status === 'Review').length;

  return (
    <div className="rounded-xl bg-primary text-primary-foreground p-5 shadow-sm">
      <p className="text-xs font-semibold opacity-80 tracking-wider">ZONE HEALTH</p>
      <div className="grid grid-cols-3 gap-3 mt-4">
        <div>
          <p className="text-2xl font-heading font-bold">{totalZones}</p>
          <p className="text-xs opacity-80">Configured zones</p>
        </div>
        <div>
          <p className="text-2xl font-heading font-bold">{activeZones}</p>
          <p className="text-xs opacity-80">Active now</p>
        </div>
        <div>
          <p className="text-2xl font-heading font-bold">{reviewZones}</p>
          <p className="text-xs opacity-80">Needs review</p>
        </div>
      </div>
    </div>
  );
};

const ServiceabilityNotes: React.FC = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h2 className="text-lg font-heading font-semibold text-foreground">Serviceability notes</h2>
      <div className="mt-4 space-y-4 text-sm">
        <div className="flex gap-3 items-start">
          <Icon icon="lucide:circle-check" className="text-tertiary text-lg shrink-0 mt-0.5" />
          <p className="text-muted-foreground">
            <strong className="text-foreground">Lekki & Victoria Island</strong> supports scheduled, express, and consolidated delivery using motorcycles through vans.
          </p>
        </div>
        <div className="flex gap-3 items-start">
          <Icon icon="lucide:circle-alert" className="text-destructive text-lg shrink-0 mt-0.5" />
          <p className="text-muted-foreground">
            <strong className="text-foreground">Ajah & Ibeju-Lekki</strong> has a pending heavy-duty vehicle restriction review.
          </p>
        </div>
      </div>
    </div>
  );
};

const ZoneTableRow: React.FC<ZoneTableRowProps> = ({ zone, isSelected, onSelect }) => {
  return (
    <div
      onClick={onSelect}
      className={`grid grid-cols-9 gap-3 px-5 py-4 border-b border-border text-sm items-center cursor-pointer transition-colors ${
        isSelected ? 'bg-secondary/50 border-primary/30' : 'hover:bg-muted/50'
      }`}
    >
      <div className="col-span-2">
        <p className="font-semibold text-foreground">{zone.name}</p>
        <p className="text-xs text-muted-foreground">{zone.locations}</p>
      </div>
      <div>
        <span
          className={`font-semibold ${
            zone.serviceability === 'Serviceable' ? 'text-tertiary' : 'text-accent-foreground'
          }`}
        >
          {zone.serviceability}
        </span>
      </div>
      <div className="text-xs text-muted-foreground">{zone.vehicles.join(' · ')}</div>
      <div className="text-xs text-muted-foreground">{zone.methods.join(' · ')}</div>
      <div className="text-xs text-muted-foreground">{zone.hours}</div>
      <div className="text-xs text-muted-foreground">{zone.window}</div>
      <div className="text-xs text-muted-foreground">{zone.activity}</div>
      <div>
        <Badge
          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
            zone.status === 'Active'
              ? 'bg-secondary text-secondary-foreground'
              : 'bg-accent text-accent-foreground'
          }`}
        >
          {zone.status}
        </Badge>
      </div>
    </div>
  );
};

const ZoneTable: React.FC<ZoneTableProps> = ({ zones, selectedZoneId, onZoneSelect }) => {
  return (
    <section className="mt-6 rounded-xl border border-border bg-card overflow-hidden shadow-sm">
      <div className="p-5 flex justify-between items-center border-b border-border">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Configured zones</h2>
          <p className="text-sm text-muted-foreground">
            Commercial and service settings appear only after approval.
          </p>
        </div>
        <button
          onClick={() => alert('Navigating to pricing rules...')}
          className="text-sm font-semibold text-primary hover:underline"
        >
          View pricing rules
        </button>
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-9 gap-3 bg-muted px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider border-b border-border">
        <span className="col-span-2">Zone / Covered Locations</span>
        <span>Serviceability</span>
        <span>Vehicles</span>
        <span>Methods</span>
        <span>Hours</span>
        <span>Delivery Window</span>
        <span>Activity</span>
        <span>Status</span>
      </div>

      {/* Table Body */}
      <div className="divide-y divide-border">
        {zones.length > 0 ? (
          zones.map((zone) => (
            <ZoneTableRow
              key={zone.id}
              zone={zone}
              isSelected={selectedZoneId === zone.id}
              onSelect={() => onZoneSelect(selectedZoneId === zone.id ? null : zone.id)}
            />
          ))
        ) : (
          <div className="p-8 text-center text-muted-foreground">
            No zones match the selected filters.
          </div>
        )}
      </div>
    </section>
  );
};

const CreateZoneModal: React.FC<CreateZoneModalProps> = ({ isOpen, onClose, onCreate }) => {
  const [name, setName] = useState('');
  const [locations, setLocations] = useState('');
  const [serviceability, setServiceability] = useState<'Serviceable' | 'Conditional'>('Serviceable');
  const [vehicles, setVehicles] = useState<string[]>([]);
  const [methods, setMethods] = useState<string[]>([]);
  const [hours, setHours] = useState('09:00–18:00');
  const [window, setWindow] = useState('Same day est.');
  const [status, setStatus] = useState<'Active' | 'Review'>('Review');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !locations) {
      alert('Please fill in all required fields.');
      return;
    }
    onCreate({
      name,
      locations,
      serviceability,
      vehicles: vehicles.length > 0 ? vehicles : ['Bike'],
      methods: methods.length > 0 ? methods : ['Standard'],
      hours,
      window,
      status,
    });
    // Reset form
    setName('');
    setLocations('');
    setVehicles([]);
    setMethods([]);
    onClose();
  };

  const toggleVehicle = (vehicle: string) => {
    setVehicles((prev) =>
      prev.includes(vehicle) ? prev.filter((v) => v !== vehicle) : [...prev, vehicle]
    );
  };

  const toggleMethod = (method: string) => {
    setMethods((prev) =>
      prev.includes(method) ? prev.filter((m) => m !== method) : [...prev, method]
    );
  };

  return (
    <Modal onClose={onClose} label="Create New Delivery Zone">
      <div className="bg-card rounded-xl border border-border w-full max-w-lg shadow-theme overflow-hidden">
        <div className="p-5 border-b border-border flex justify-between items-center">
          <h3 className="text-lg font-heading font-bold text-foreground">Create New Delivery Zone</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <Icon icon="lucide:x" className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-muted-foreground uppercase mb-1">
              Zone Name *
            </label>
            <Input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Apapa & Surulere"
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-hidden focus:ring-2 focus:ring-primary"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-muted-foreground uppercase mb-1">
              Covered Locations *
            </label>
            <Input
              type="text"
              value={locations}
              onChange={(e) => setLocations(e.target.value)}
              placeholder="e.g. Apapa Port, Costain, Surulere"
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-hidden focus:ring-2 focus:ring-primary"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase mb-1">
                Serviceability
              </label>
              <Select
                value={serviceability}
                onChange={(e) => setServiceability(e.target.value as 'Serviceable' | 'Conditional')}
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-hidden focus:ring-2 focus:ring-primary"
              >
                <option value="Serviceable">Serviceable</option>
                <option value="Conditional">Conditional</option>
              </Select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase mb-1">
                Status
              </label>
              <Select
                value={status}
                onChange={(e) => setStatus(e.target.value as 'Active' | 'Review')}
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-hidden focus:ring-2 focus:ring-primary"
              >
                <option value="Review">Review (Pending)</option>
                <option value="Active">Active</option>
              </Select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-muted-foreground uppercase mb-2">
              Supported Vehicles
            </label>
            <div className="flex flex-wrap gap-2">
              {['Bike', 'Car', 'Van', 'Pickup'].map((v) => {
                const isSelected = vehicles.includes(v);
                return (
                  <button
                    type="button"
                    key={v}
                    onClick={() => toggleVehicle(v)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                      isSelected
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-background text-muted-foreground border-input hover:bg-muted'
                    }`}
                  >
                    {v}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-muted-foreground uppercase mb-2">
              Delivery Methods
            </label>
            <div className="flex flex-wrap gap-2">
              {['Express', 'Scheduled', 'Consolidated'].map((m) => {
                const isSelected = methods.includes(m);
                return (
                  <button
                    type="button"
                    key={m}
                    onClick={() => toggleMethod(m)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                      isSelected
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-background text-muted-foreground border-input hover:bg-muted'
                    }`}
                  >
                    {m}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase mb-1">
                Operating Hours
              </label>
              <Input
                type="text"
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                placeholder="e.g. 08:00–18:00"
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-hidden focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase mb-1">
                Delivery Window
              </label>
              <Input
                type="text"
                value={window}
                onChange={(e) => setWindow(e.target.value)}
                placeholder="e.g. Same day est."
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-hidden focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-border flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-border text-sm font-semibold hover:bg-muted transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Create Zone
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const ZoneManagement: React.FC = () => {
  // State variables
  const [activeTab, setActiveTab] = useState<string>('Zones & pricing');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [vehicleFilter, setVehicleFilter] = useState<string>('All');
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [selectedZoneId, setSelectedZoneId] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);

  const [zones, setZones] = useState<Zone[]>([
    {
      id: '1',
      name: 'Ikeja & Mainland',
      locations: 'Ikeja, Ogba, Maryland, Gbagada',
      serviceability: 'Serviceable',
      vehicles: ['Bike', 'Car', 'Van'],
      methods: ['Express', 'Scheduled'],
      hours: '08:00–18:00',
      window: 'Same day est.',
      activity: '48 sellers · 112 shipments',
      status: 'Active',
    },
    {
      id: '2',
      name: 'Yaba & Surulere',
      locations: 'Yaba, Sabo, Tejuosho, Ojuelegba',
      serviceability: 'Serviceable',
      vehicles: ['Bike', 'Car', 'Van'],
      methods: ['Scheduled', 'Consolidated'],
      hours: '08:00–19:00',
      window: '1–2 day est.',
      activity: '35 sellers · 74 shipments',
      status: 'Active',
    },
    {
      id: '3',
      name: 'Lekki & Victoria Island',
      locations: 'Lekki Phase 1, VI, Ikoyi',
      serviceability: 'Serviceable',
      vehicles: ['Bike', 'Car', 'Van', 'Pickup'],
      methods: ['All configured methods'],
      hours: '09:00–20:00',
      window: 'Same day est.',
      activity: '52 sellers · 138 shipments',
      status: 'Active',
    },
    {
      id: '4',
      name: 'Ajah & Ibeju-Lekki',
      locations: 'Ajah, Sangotedo, Awoyaya',
      serviceability: 'Conditional',
      vehicles: ['Car', 'Van'],
      methods: ['Scheduled only'],
      hours: '09:00–17:00',
      window: '1–2 day est.',
      activity: '17 sellers · 29 shipments',
      status: 'Review',
    },
  ]);

  // Event Handlers
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  const handleExportZones = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert('Zones configuration exported successfully as CSV!');
    }, 1200);
  };

  const handleCreateZone = (newZoneData: Omit<Zone, 'id' | 'activity'>) => {
    const newZone: Zone = {
      ...newZoneData,
      id: String(zones.length + 1),
      activity: '0 sellers · 0 shipments',
    };
    setZones((prev) => [...prev, newZone]);
  };

  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(prev + 0.2, 1.8));
  };

  const handleZoomOut = () => {
    setZoomLevel((prev) => Math.max(prev - 0.2, 0.6));
  };

  const handleZoneSelect = (id: string | null) => {
    setSelectedZoneId(id);
  };

  const handleStatusFilterChange = (status: string) => {
    setStatusFilter(status);
  };

  const handleVehicleFilterChange = (vehicle: string) => {
    setVehicleFilter(vehicle);
  };

  // Filtered Zones
  const filteredZones = zones.filter((zone) => {
    const matchesStatus = statusFilter === 'All' || zone.status === statusFilter;
    const matchesVehicle =
      vehicleFilter === 'All' || zone.vehicles.includes(vehicleFilter);
    return matchesStatus && matchesVehicle;
  });

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative">
      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar activeTab={activeTab} onTabChange={handleTabChange} />

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col">
          {/* Header */}
          <Header
            onExport={handleExportZones}
            onCreateClick={() => setIsCreateModalOpen(true)}
            isExporting={isExporting}
          />

          {/* Main Workspace */}
          <div className="p-7 max-w-[1600px] w-full mx-auto flex-1">
            {/* Filter & Info Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <p className="text-sm text-muted-foreground max-w-2xl">
                Illustrative Lagos operating coverage. Service windows and activity data are
                operational references, not customer guarantees.
              </p>
              <div className="flex gap-2 shrink-0">
                {/* Status Filter Dropdown */}
                <div className="relative">
                  <Select
                    value={statusFilter}
                    onChange={(e) => handleStatusFilterChange(e.target.value)}
                    className="h-10 rounded-lg border border-input bg-card px-3 text-sm font-medium text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary cursor-pointer appearance-none pr-8"
                  >
                    <option value="All">All statuses</option>
                    <option value="Active">Active</option>
                    <option value="Review">Review</option>
                  </Select>
                  <Icon
                    icon="lucide:chevron-down"
                    className="absolute right-2.5 top-3 w-4 h-4 text-muted-foreground pointer-events-none"
                  />
                </div>

                {/* Vehicle Filter Dropdown */}
                <div className="relative">
                  <Select
                    value={vehicleFilter}
                    onChange={(e) => handleVehicleFilterChange(e.target.value)}
                    className="h-10 rounded-lg border border-input bg-card px-3 text-sm font-medium text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary cursor-pointer appearance-none pr-8"
                  >
                    <option value="All">Vehicle support</option>
                    <option value="Bike">Bike</option>
                    <option value="Car">Car</option>
                    <option value="Van">Van</option>
                    <option value="Pickup">Pickup</option>
                  </Select>
                  <Icon
                    icon="lucide:chevron-down"
                    className="absolute right-2.5 top-3 w-4 h-4 text-muted-foreground pointer-events-none"
                  />
                </div>
              </div>
            </div>

            {/* Map & Health Cards Grid */}
            <div className="grid grid-cols-12 gap-6">
              {/* Interactive Map */}
              <ZoneMap
                zones={filteredZones}
                selectedZoneId={selectedZoneId}
                onZoneSelect={handleZoneSelect}
                zoomLevel={zoomLevel}
                onZoomIn={handleZoomIn}
                onZoomOut={handleZoomOut}
              />

              {/* Sidebar Cards */}
              <aside className="col-span-5 space-y-4 flex flex-col justify-between">
                <div className="space-y-4">
                  <ZoneHealthCard zones={zones} />
                  <ServiceabilityNotes />
                </div>
                <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
                  <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <Icon icon="lucide:info" className="text-primary w-4 h-4" />
                    Quick Tip
                  </h3>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                    Click on any zone card on the map or row in the table below to highlight and
                    inspect specific operational parameters.
                  </p>
                </div>
              </aside>
            </div>

            {/* Configured Zones Table */}
            <ZoneTable
              zones={filteredZones}
              selectedZoneId={selectedZoneId}
              onZoneSelect={handleZoneSelect}
            />
          </div>
        </main>
      </div>

      {/* Create Zone Modal */}
      <CreateZoneModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreate={handleCreateZone}
      />
    </div>
  );
};

export default ZoneManagement;