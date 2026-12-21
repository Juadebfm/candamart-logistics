import { Modal } from '../components/ui';
import { Input, Badge, Select } from '../components/ui';
import React, { useState, useEffect, useRef } from 'react';
import { Icon } from '@iconify/react';

// --- TYPES & INTERFACES ---

interface Vehicle {
  id: string;
  name: string;
  model: string;
  registration: string;
  category: string;
  driver: string;
  payload: string;
  payloadValue: number; // in kg for filtering
  dimensions: string;
  volume: string;
  currentLoad: string;
  availability: 'Assigned' | 'Available' | 'Held';
  maintenance: 'Inspected' | 'Inspection overdue';
  status: 'Operational' | 'Maintenance';
}

interface SidebarProps {
  activeNavigation: string;
  onNavigationClick: (nav: string) => void;
}

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onAddVehicleClick: () => void;
}

interface StatCardProps {
  title: string;
  value: string | number;
  subtext: string;
  subtextColorClass?: string;
}

interface FilterBarProps {
  selectedCategory: string;
  selectedAvailability: string;
  selectedMaintenanceStatus: string;
  selectedCargoCapability: string;
  onFilterChange: (filterType: string, value: string) => void;
  onExport: () => void;
}

interface VehicleTableProps {
  vehicles: Vehicle[];
  onVehicleClick: (vehicle: Vehicle) => void;
}

interface VehicleRowProps {
  vehicle: Vehicle;
  onVehicleClick: (vehicle: Vehicle) => void;
}

// --- INITIAL DATA ---

const INITIAL_VEHICLES: Vehicle[] = [
  {
    id: 'VHC-LAG-012',
    name: 'Van 12',
    model: 'Toyota Hiace',
    registration: 'LAG-742-KJA',
    category: 'Van',
    driver: 'Michael Eze',
    payload: '1,000 kg',
    payloadValue: 1000,
    dimensions: '3.0 × 1.7 × 1.2 m',
    volume: '6.0 m³',
    currentLoad: '136 kg',
    availability: 'Assigned',
    maintenance: 'Inspected',
    status: 'Operational',
  },
  {
    id: 'VHC-LAG-007',
    name: 'Bike 07',
    model: 'Honda CG',
    registration: 'LAG-091-JJJ',
    category: 'Motorcycle',
    driver: 'Ngozi Ude',
    payload: '40 kg',
    payloadValue: 40,
    dimensions: '0.7 × 0.5 × 0.4 m',
    volume: '0.14 m³',
    currentLoad: '0 kg',
    availability: 'Available',
    maintenance: 'Inspected',
    status: 'Operational',
  },
  {
    id: 'VHC-LAG-004',
    name: 'Truck 04',
    model: 'Isuzu NPR',
    registration: 'LAG-415-KTU',
    category: 'Light-duty truck',
    driver: 'Adewale James',
    payload: '3,000 kg',
    payloadValue: 3000,
    dimensions: '4.2 × 2.0 × 1.9 m',
    volume: '15.9 m³',
    currentLoad: '0 kg',
    availability: 'Held',
    maintenance: 'Inspection overdue',
    status: 'Maintenance',
  },
  {
    id: 'VHC-LAG-003',
    name: 'Tricycle 03',
    model: 'Piaggio Ape',
    registration: 'LAG-328-GGE',
    category: 'Tricycle',
    driver: 'Unassigned',
    payload: '250 kg',
    payloadValue: 250,
    dimensions: '1.4 × 1.2 × 1.1 m',
    volume: '1.85 m³',
    currentLoad: '0 kg',
    availability: 'Available',
    maintenance: 'Inspected',
    status: 'Operational',
  },
];

// --- SUB-COMPONENTS ---

const Sidebar: React.FC<SidebarProps> = ({ activeNavigation, onNavigationClick }) => {
  const navItems = [
    { name: 'Logistics Overview', icon: 'lucide:layout-dashboard' },
    { name: 'Driver Directory', icon: 'lucide:user' },
    { name: 'Fleet Management', icon: 'lucide:truck' },
    { name: 'Capacity Planning', icon: 'lucide:chart-bar' },
  ];

  return (
    <aside className="w-64 shrink-0 border-r border-border bg-card p-4 flex flex-col h-screen sticky top-0">
      <div className="flex items-center gap-3 px-2 mb-7">
        <div className="h-10 w-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-heading font-bold text-lg">
          C
        </div>
        <div>
          <p className="font-heading font-bold text-foreground">CADNA MART</p>
          <p className="text-xs text-muted-foreground">Logistics Portal</p>
        </div>
      </div>
      <nav className="space-y-1 text-sm flex-1">
        {navItems.map((item) => {
          const isActive = activeNavigation === item.name;
          return (
            <button
              key={item.name}
              onClick={() => onNavigationClick(item.name)}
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
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({ searchQuery, onSearchChange, onAddVehicleClick }) => {
  return (
    <header className="h-20 px-7 border-b border-border bg-card flex items-center justify-between sticky top-0 z-10">
      <div>
        <p className="text-xs text-muted-foreground">Resources / Fleet management</p>
        <h1 className="mt-1 text-2xl font-heading font-bold text-foreground">Vehicle Directory</h1>
      </div>
      <div className="flex items-center gap-3">
        <div className="h-11 w-72 rounded-lg border border-input px-3 flex items-center gap-2 text-muted-foreground bg-background focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
          <Icon icon="lucide:search" className="w-5 h-5 shrink-0" />
          <Input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search registration or vehicle ID..."
            className="w-full bg-transparent text-sm text-foreground placeholder-muted-foreground outline-none border-none p-0 focus:ring-0"
          />
        </div>
        <button
          onClick={onAddVehicleClick}
          className="min-h-11 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2 cursor-pointer"
        >
          <Icon icon="lucide:plus" className="w-4 h-4" />
          Add vehicle
        </button>
      </div>
    </header>
  );
};

const StatCard: React.FC<StatCardProps> = ({ title, value, subtext, subtextColorClass = 'text-muted-foreground' }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm hover:shadow-md transition-shadow">
      <p className="text-xs font-semibold text-muted-foreground tracking-wider">{title}</p>
      <p className="mt-2 text-3xl font-heading font-bold text-foreground">{value}</p>
      <p className={`mt-2 text-xs ${subtextColorClass}`}>{subtext}</p>
    </div>
  );
};

const FilterBar: React.FC<FilterBarProps> = ({
  selectedCategory,
  selectedAvailability,
  selectedMaintenanceStatus,
  selectedCargoCapability,
  onFilterChange,
  onExport,
}) => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const categories = ['All', 'Van', 'Motorcycle', 'Light-duty truck', 'Tricycle'];
  const availabilities = ['All', 'Assigned', 'Available', 'Held'];
  const maintenanceStatuses = ['All', 'Inspected', 'Inspection overdue'];
  const cargoCapabilities = ['All', 'Heavy (> 500 kg)', 'Light (≤ 500 kg)'];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleDropdown = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  return (
    <div ref={dropdownRef} className="p-5 border-b border-border flex flex-wrap items-center gap-3 bg-card relative z-20">
      {/* Category Filter */}
      <div className="relative">
        <button
          onClick={() => toggleDropdown('category')}
          className={`min-h-10 rounded-lg px-3 text-sm font-semibold flex items-center gap-2 border transition-colors ${
            selectedCategory !== 'All'
              ? 'bg-secondary text-secondary-foreground border-primary'
              : 'border-input hover:bg-muted text-foreground'
          }`}
        >
          Category: {selectedCategory}
          <Icon icon="lucide:chevron-down" className="w-4 h-4" />
        </button>
        {activeDropdown === 'category' && (
          <div className="absolute left-0 mt-1 w-48 rounded-lg border border-border bg-card shadow-lg py-1 z-30">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  onFilterChange('category', cat);
                  setActiveDropdown(null);
                }}
                className="w-full text-left px-4 py-2 text-sm hover:bg-muted text-foreground transition-colors"
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Availability Filter */}
      <div className="relative">
        <button
          onClick={() => toggleDropdown('availability')}
          className={`min-h-10 rounded-lg px-3 text-sm font-semibold flex items-center gap-2 border transition-colors ${
            selectedAvailability !== 'All'
              ? 'bg-secondary text-secondary-foreground border-primary'
              : 'border-input hover:bg-muted text-foreground'
          }`}
        >
          Availability: {selectedAvailability}
          <Icon icon="lucide:chevron-down" className="w-4 h-4" />
        </button>
        {activeDropdown === 'availability' && (
          <div className="absolute left-0 mt-1 w-48 rounded-lg border border-border bg-card shadow-lg py-1 z-30">
            {availabilities.map((avail) => (
              <button
                key={avail}
                onClick={() => {
                  onFilterChange('availability', avail);
                  setActiveDropdown(null);
                }}
                className="w-full text-left px-4 py-2 text-sm hover:bg-muted text-foreground transition-colors"
              >
                {avail}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Maintenance Status Filter */}
      <div className="relative">
        <button
          onClick={() => toggleDropdown('maintenance')}
          className={`min-h-10 rounded-lg px-3 text-sm font-semibold flex items-center gap-2 border transition-colors ${
            selectedMaintenanceStatus !== 'All'
              ? 'bg-secondary text-secondary-foreground border-primary'
              : 'border-input hover:bg-muted text-foreground'
          }`}
        >
          Maintenance: {selectedMaintenanceStatus}
          <Icon icon="lucide:chevron-down" className="w-4 h-4" />
        </button>
        {activeDropdown === 'maintenance' && (
          <div className="absolute left-0 mt-1 w-56 rounded-lg border border-border bg-card shadow-lg py-1 z-30">
            {maintenanceStatuses.map((status) => (
              <button
                key={status}
                onClick={() => {
                  onFilterChange('maintenance', status);
                  setActiveDropdown(null);
                }}
                className="w-full text-left px-4 py-2 text-sm hover:bg-muted text-foreground transition-colors"
              >
                {status}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Cargo Capability Filter */}
      <div className="relative">
        <button
          onClick={() => toggleDropdown('cargo')}
          className={`min-h-10 rounded-lg px-3 text-sm font-semibold flex items-center gap-2 border transition-colors ${
            selectedCargoCapability !== 'All'
              ? 'bg-secondary text-secondary-foreground border-primary'
              : 'border-input hover:bg-muted text-foreground'
          }`}
        >
          Cargo: {selectedCargoCapability}
          <Icon icon="lucide:chevron-down" className="w-4 h-4" />
        </button>
        {activeDropdown === 'cargo' && (
          <div className="absolute left-0 mt-1 w-56 rounded-lg border border-border bg-card shadow-lg py-1 z-30">
            {cargoCapabilities.map((cap) => (
              <button
                key={cap}
                onClick={() => {
                  onFilterChange('cargo', cap);
                  setActiveDropdown(null);
                }}
                className="w-full text-left px-4 py-2 text-sm hover:bg-muted text-foreground transition-colors"
              >
                {cap}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Export Button */}
      <button
        onClick={onExport}
        className="ml-auto min-h-10 rounded-lg border border-border px-4 text-sm flex items-center gap-2 hover:bg-muted text-foreground transition-colors cursor-pointer"
      >
        <Icon icon="lucide:download" className="w-4 h-4" />
        Export
      </button>
    </div>
  );
};

const VehicleRow: React.FC<VehicleRowProps> = ({ vehicle, onVehicleClick }) => {
  const getAvailabilityBadge = (avail: string) => {
    switch (avail) {
      case 'Available':
        return 'bg-tertiary text-white';
      case 'Assigned':
        return 'bg-secondary text-secondary-foreground';
      case 'Held':
      default:
        return 'bg-accent text-accent-foreground';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Operational':
        return 'bg-tertiary text-white';
      case 'Maintenance':
      default:
        return 'bg-destructive text-white';
    }
  };

  return (
    <div className="grid grid-cols-12 gap-3 items-center px-5 py-4 border-t border-border text-sm hover:bg-muted/50 transition-colors">
      <div className="col-span-2">
        <button
          onClick={() => onVehicleClick(vehicle)}
          className="font-semibold text-left text-primary hover:underline cursor-pointer block"
        >
          {vehicle.name} · {vehicle.model}
        </button>
        <p className="text-xs text-muted-foreground">{vehicle.id}</p>
      </div>
      <span className="text-xs text-foreground font-mono">{vehicle.registration}</span>
      <span className="text-xs text-foreground">{vehicle.category}</span>
      <span className="text-xs text-foreground">{vehicle.driver}</span>
      <span className="font-semibold text-foreground">{vehicle.payload}</span>
      <span className="text-xs text-foreground">{vehicle.dimensions}</span>
      <span className="text-foreground">{vehicle.volume}</span>
      <span className="text-foreground">{vehicle.currentLoad}</span>
      <div>
        <Badge className={`rounded-full px-2 py-1 text-xs font-semibold inline-block ${getAvailabilityBadge(vehicle.availability)}`}>
          {vehicle.availability}
        </Badge>
      </div>
      <span className={`text-xs font-medium ${vehicle.maintenance === 'Inspected' ? 'text-tertiary' : 'text-destructive'}`}>
        {vehicle.maintenance}
      </span>
      <div>
        <Badge className={`rounded-full px-2 py-1 text-xs font-semibold inline-block ${getStatusBadge(vehicle.status)}`}>
          {vehicle.status}
        </Badge>
      </div>
    </div>
  );
};

const VehicleTable: React.FC<VehicleTableProps> = ({ vehicles, onVehicleClick }) => {
  return (
    <div className="overflow-x-auto">
      <div className="min-w-[1200px]">
        <div className="grid grid-cols-12 gap-3 bg-muted px-5 py-3 text-xs font-semibold text-muted-foreground">
          <span className="col-span-2">VEHICLE</span>
          <span>REGISTRATION</span>
          <span>CATEGORY</span>
          <span>ASSIGNED DRIVER</span>
          <span>MAX PAYLOAD</span>
          <span>CARGO DIMENSIONS</span>
          <span>VOLUME</span>
          <span>CURRENT LOAD</span>
          <span>AVAILABILITY</span>
          <span>MAINTENANCE</span>
          <span>STATUS</span>
        </div>
        {vehicles.length > 0 ? (
          vehicles.map((vehicle) => (
            <VehicleRow key={vehicle.id} vehicle={vehicle} onVehicleClick={onVehicleClick} />
          ))
        ) : (
          <div className="p-8 text-center text-muted-foreground">
            No vehicles match the selected filters.
          </div>
        )}
      </div>
    </div>
  );
};

// --- MAIN COMPONENT ---

const VehicleDirectory: React.FC = () => {
  // State variables
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedAvailability, setSelectedAvailability] = useState<string>('All');
  const [selectedMaintenanceStatus, setSelectedMaintenanceStatus] = useState<string>('All');
  const [selectedCargoCapability, setSelectedCargoCapability] = useState<string>('All');
  const [isAddVehicleModalOpen, setIsAddVehicleModalOpen] = useState<boolean>(false);
  const [activeNavigation, setActiveNavigation] = useState<string>('Fleet Management');
  const [vehiclesList, setVehiclesList] = useState<Vehicle[]>(INITIAL_VEHICLES);
  const [selectedVehicleDetails, setSelectedVehicleDetails] = useState<Vehicle | null>(null);

  // Form state for adding vehicle
  const [newVehicle, setNewVehicle] = useState<Partial<Vehicle>>({
    name: '',
    model: '',
    id: '',
    registration: '',
    category: 'Van',
    driver: 'Unassigned',
    payload: '',
    payloadValue: 0,
    dimensions: '',
    volume: '',
    currentLoad: '0 kg',
    availability: 'Available',
    maintenance: 'Inspected',
    status: 'Operational',
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Handlers
  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  const handleNavigationClick = (nav: string) => {
    setActiveNavigation(nav);
  };

  const handleAddVehicleClick = () => {
    setIsAddVehicleModalOpen(true);
  };

  const handleFilterChange = (filterType: string, value: string) => {
    switch (filterType) {
      case 'category':
        setSelectedCategory(value);
        break;
      case 'availability':
        setSelectedAvailability(value);
        break;
      case 'maintenance':
        setSelectedMaintenanceStatus(value);
        break;
      case 'cargo':
        setSelectedCargoCapability(value);
        break;
      default:
        break;
    }
  };

  // Filter logic
  const filteredVehicles = vehiclesList.filter((vehicle) => {
    const matchesSearch =
      vehicle.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle.registration.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || vehicle.category === selectedCategory;
    const matchesAvailability = selectedAvailability === 'All' || vehicle.availability === selectedAvailability;
    const matchesMaintenance = selectedMaintenanceStatus === 'All' || vehicle.maintenance === selectedMaintenanceStatus;

    let matchesCargo = true;
    if (selectedCargoCapability === 'Heavy (> 500 kg)') {
      matchesCargo = vehicle.payloadValue > 500;
    } else if (selectedCargoCapability === 'Light (≤ 500 kg)') {
      matchesCargo = vehicle.payloadValue <= 500;
    }

    return matchesSearch && matchesCategory && matchesAvailability && matchesMaintenance && matchesCargo;
  });

  // Export handler
  const handleExport = () => {
    const headers = [
      'Vehicle ID',
      'Name',
      'Model',
      'Registration',
      'Category',
      'Driver',
      'Payload',
      'Dimensions',
      'Volume',
      'Current Load',
      'Availability',
      'Maintenance',
      'Status',
    ];

    const rows = filteredVehicles.map((v) => [
      v.id,
      v.name,
      v.model,
      v.registration,
      v.category,
      v.driver,
      v.payload,
      v.dimensions,
      v.volume,
      v.currentLoad,
      v.availability,
      v.maintenance,
      v.status,
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.map((val) => `"${val}"`).join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `fleet_export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleVehicleClick = (vehicle: Vehicle) => {
    setSelectedVehicleDetails(vehicle);
  };

  const handleAddVehicleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      const payloadVal = parseFloat(newVehicle.payload || '0') || 0;
      const createdVehicle: Vehicle = {
        id: newVehicle.id || `VHC-LAG-${Math.floor(100 + Math.random() * 900)}`,
        name: newVehicle.name || 'Unnamed Vehicle',
        model: newVehicle.model || 'Unknown Model',
        registration: newVehicle.registration || 'UNREGISTERED',
        category: newVehicle.category || 'Van',
        driver: newVehicle.driver || 'Unassigned',
        payload: newVehicle.payload ? `${newVehicle.payload} kg` : '0 kg',
        payloadValue: payloadVal,
        dimensions: newVehicle.dimensions || 'N/A',
        volume: newVehicle.volume ? `${newVehicle.volume} m³` : 'N/A',
        currentLoad: newVehicle.currentLoad || '0 kg',
        availability: (newVehicle.availability as any) || 'Available',
        maintenance: (newVehicle.maintenance as any) || 'Inspected',
        status: (newVehicle.status as any) || 'Operational',
      };

      setVehiclesList([createdVehicle, ...vehiclesList]);
      setIsSubmitting(false);
      setIsAddVehicleModalOpen(false);
      // Reset form
      setNewVehicle({
        name: '',
        model: '',
        id: '',
        registration: '',
        category: 'Van',
        driver: 'Unassigned',
        payload: '',
        payloadValue: 0,
        dimensions: '',
        volume: '',
        currentLoad: '0 kg',
        availability: 'Available',
        maintenance: 'Inspected',
        status: 'Operational',
      });
    }, 1200);
  };

  // Stats calculations
  const totalAssets = vehiclesList.length;
  const availableNow = vehiclesList.filter((v) => v.availability === 'Available').length;
  const onRoute = vehiclesList.filter((v) => v.availability === 'Assigned').length;
  const maintenanceHold = vehiclesList.filter((v) => v.status === 'Maintenance' || v.availability === 'Held').length;

  const availablePercentage = totalAssets > 0 ? Math.round((availableNow / totalAssets) * 100) : 0;

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative text-foreground">
      {/* Inject CSS variables and custom styles */}
      <style dangerouslySetInnerHTML={{ __html: `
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
      `}} />

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar activeNavigation={activeNavigation} onNavigationClick={handleNavigationClick} />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto">
          {/* Header */}
          <Header
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            onAddVehicleClick={handleAddVehicleClick}
          />

          <div className="p-7 max-w-[1600px] mx-auto">
            {/* Stats Section */}
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <StatCard
                title="FLEET ASSETS"
                value={totalAssets}
                subtext="Across 4 categories"
              />
              <StatCard
                title="AVAILABLE NOW"
                value={availableNow}
                subtext={`${availablePercentage}% of fleet`}
                subtextColorClass="text-tertiary font-semibold"
              />
              <StatCard
                title="ON ROUTE"
                value={onRoute}
                subtext="Real-time active assignments"
              />
              <StatCard
                title="MAINTENANCE / HOLD"
                value={maintenanceHold}
                subtext="Requires inspection validation"
                subtextColorClass="text-destructive font-semibold"
              />
            </section>

            {/* Directory Table Section */}
            <section className="rounded-xl border border-border bg-card overflow-hidden shadow-sm">
              <FilterBar
                selectedCategory={selectedCategory}
                selectedAvailability={selectedAvailability}
                selectedMaintenanceStatus={selectedMaintenanceStatus}
                selectedCargoCapability={selectedCargoCapability}
                onFilterChange={handleFilterChange}
                onExport={handleExport}
              />

              <VehicleTable vehicles={filteredVehicles} onVehicleClick={handleVehicleClick} />

              <div className="p-4 border-t border-border text-xs text-muted-foreground">
                All fleet values are illustrative and require inspection and live availability validation before assignment.
              </div>
            </section>
          </div>
        </main>
      </div>

      {/* Add Vehicle Modal */}
      {isAddVehicleModalOpen && (
        <Modal onClose={() => setIsAddVehicleModalOpen(false)} label="Add New Vehicle">
          <div className="bg-card rounded-xl border border-border w-full max-w-2xl overflow-hidden shadow-theme">
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h2 className="text-xl font-heading font-bold text-foreground">Add New Vehicle</h2>
              <button
                onClick={() => setIsAddVehicleModalOpen(false)}
                className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                <Icon icon="lucide:x" className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleAddVehicleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">Vehicle Name</label>
                  <Input
                    type="text"
                    required
                    placeholder="e.g. Van 15"
                    value={newVehicle.name}
                    onChange={(e) => setNewVehicle({ ...newVehicle, name: e.target.value })}
                    className="w-full h-10 rounded-lg border border-input px-3 text-sm bg-background text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">Model</label>
                  <Input
                    type="text"
                    required
                    placeholder="e.g. Toyota Hiace"
                    value={newVehicle.model}
                    onChange={(e) => setNewVehicle({ ...newVehicle, model: e.target.value })}
                    className="w-full h-10 rounded-lg border border-input px-3 text-sm bg-background text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">Vehicle ID</label>
                  <Input
                    type="text"
                    required
                    placeholder="e.g. VHC-LAG-015"
                    value={newVehicle.id}
                    onChange={(e) => setNewVehicle({ ...newVehicle, id: e.target.value })}
                    className="w-full h-10 rounded-lg border border-input px-3 text-sm bg-background text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">Registration</label>
                  <Input
                    type="text"
                    required
                    placeholder="e.g. LAG-123-ABC"
                    value={newVehicle.registration}
                    onChange={(e) => setNewVehicle({ ...newVehicle, registration: e.target.value })}
                    className="w-full h-10 rounded-lg border border-input px-3 text-sm bg-background text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">Category</label>
                  <Select
                    value={newVehicle.category}
                    onChange={(e) => setNewVehicle({ ...newVehicle, category: e.target.value })}
                    className="w-full h-10 rounded-lg border border-input px-3 text-sm bg-background text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  >
                    <option value="Van">Van</option>
                    <option value="Motorcycle">Motorcycle</option>
                    <option value="Light-duty truck">Light-duty truck</option>
                    <option value="Tricycle">Tricycle</option>
                  </Select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">Max Payload (kg)</label>
                  <Input
                    type="number"
                    required
                    placeholder="e.g. 1200"
                    value={newVehicle.payload || ''}
                    onChange={(e) => setNewVehicle({ ...newVehicle, payload: e.target.value })}
                    className="w-full h-10 rounded-lg border border-input px-3 text-sm bg-background text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">Volume (m³)</label>
                  <Input
                    type="text"
                    placeholder="e.g. 8.0"
                    value={newVehicle.volume}
                    onChange={(e) => setNewVehicle({ ...newVehicle, volume: e.target.value })}
                    className="w-full h-10 rounded-lg border border-input px-3 text-sm bg-background text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">Dimensions (L × W × H m)</label>
                  <Input
                    type="text"
                    placeholder="e.g. 3.2 × 1.8 × 1.4 m"
                    value={newVehicle.dimensions}
                    onChange={(e) => setNewVehicle({ ...newVehicle, dimensions: e.target.value })}
                    className="w-full h-10 rounded-lg border border-input px-3 text-sm bg-background text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">Assigned Driver</label>
                  <Input
                    type="text"
                    placeholder="e.g. John Doe"
                    value={newVehicle.driver}
                    onChange={(e) => setNewVehicle({ ...newVehicle, driver: e.target.value })}
                    className="w-full h-10 rounded-lg border border-input px-3 text-sm bg-background text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">Availability</label>
                  <Select
                    value={newVehicle.availability}
                    onChange={(e) => setNewVehicle({ ...newVehicle, availability: e.target.value as any })}
                    className="w-full h-10 rounded-lg border border-input px-3 text-sm bg-background text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  >
                    <option value="Available">Available</option>
                    <option value="Assigned">Assigned</option>
                    <option value="Held">Held</option>
                  </Select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">Maintenance</label>
                  <Select
                    value={newVehicle.maintenance}
                    onChange={(e) => setNewVehicle({ ...newVehicle, maintenance: e.target.value as any })}
                    className="w-full h-10 rounded-lg border border-input px-3 text-sm bg-background text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  >
                    <option value="Inspected">Inspected</option>
                    <option value="Inspection overdue">Inspection overdue</option>
                  </Select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">Status</label>
                  <Select
                    value={newVehicle.status}
                    onChange={(e) => setNewVehicle({ ...newVehicle, status: e.target.value as any })}
                    className="w-full h-10 rounded-lg border border-input px-3 text-sm bg-background text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  >
                    <option value="Operational">Operational</option>
                    <option value="Maintenance">Maintenance</option>
                  </Select>
                </div>
              </div>

              <div className="pt-4 border-t border-border flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddVehicleModalOpen(false)}
                  className="min-h-10 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-muted transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="min-h-10 rounded-lg bg-primary text-primary-foreground px-5 text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    'Save Vehicle'
                  )}
                </button>
              </div>
            </form>
          </div>
        </Modal>
      )}

      {/* Vehicle Details Modal */}
      {selectedVehicleDetails && (
        <Modal onClose={() => setSelectedVehicleDetails(null)} label="Vehicle Details">
          <div className="bg-card rounded-xl border border-border w-full max-w-md overflow-hidden shadow-theme">
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h2 className="text-xl font-heading font-bold text-foreground">Vehicle Details</h2>
              <button
                onClick={() => setSelectedVehicleDetails(null)}
                className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                <Icon icon="lucide:x" className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-xl bg-secondary text-secondary-foreground flex items-center justify-center">
                  <Icon icon="lucide:truck" className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg text-foreground">
                    {selectedVehicleDetails.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{selectedVehicleDetails.model}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div>
                  <p className="text-xs font-semibold text-muted-foreground">VEHICLE ID</p>
                  <p className="text-sm font-mono text-foreground mt-0.5">{selectedVehicleDetails.id}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground">REGISTRATION</p>
                  <p className="text-sm font-mono text-foreground mt-0.5">{selectedVehicleDetails.registration}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground">CATEGORY</p>
                  <p className="text-sm text-foreground mt-0.5">{selectedVehicleDetails.category}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground">ASSIGNED DRIVER</p>
                  <p className="text-sm text-foreground mt-0.5">{selectedVehicleDetails.driver}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground">MAX PAYLOAD</p>
                  <p className="text-sm text-foreground mt-0.5">{selectedVehicleDetails.payload}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground">VOLUME</p>
                  <p className="text-sm text-foreground mt-0.5">{selectedVehicleDetails.volume}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-xs font-semibold text-muted-foreground">CARGO DIMENSIONS</p>
                  <p className="text-sm text-foreground mt-0.5">{selectedVehicleDetails.dimensions}</p>
                </div>
              </div>

              <div className="border-t border-border pt-4 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Availability</span>
                  <Badge className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    selectedVehicleDetails.availability === 'Available'
                      ? 'bg-tertiary text-white'
                      : selectedVehicleDetails.availability === 'Assigned'
                      ? 'bg-secondary text-secondary-foreground'
                      : 'bg-accent text-accent-foreground'
                  }`}>
                    {selectedVehicleDetails.availability}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Maintenance</span>
                  <span className={`text-sm font-semibold ${
                    selectedVehicleDetails.maintenance === 'Inspected' ? 'text-tertiary' : 'text-destructive'
                  }`}>
                    {selectedVehicleDetails.maintenance}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Status</span>
                  <Badge className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    selectedVehicleDetails.status === 'Operational' ? 'bg-tertiary text-white' : 'bg-destructive text-white'
                  }`}>
                    {selectedVehicleDetails.status}
                  </Badge>
                </div>
              </div>

              <div className="pt-4 border-t border-border flex justify-end">
                <button
                  onClick={() => setSelectedVehicleDetails(null)}
                  className="min-h-10 rounded-lg bg-primary text-primary-foreground px-5 text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Close Details
                </button>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default VehicleDirectory;