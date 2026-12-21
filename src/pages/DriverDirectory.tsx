import { Modal, NotificationRegion } from '../components/ui';
import { Input, Select, Badge } from '../components/ui';
import React, { useState, useMemo } from 'react';
import { Icon } from '@iconify/react';

// ==========================================
// TYPES & INTERFACES
// ==========================================

interface Driver {
  id: string;
  name: string;
  avatar: string;
  phone: string;
  vehicle: string;
  vehicleClass: 'Van' | 'Bike' | 'Truck';
  zone: 'Lekki' | 'Yaba' | 'Ikeja' | 'Surulere' | 'Victoria Island';
  availability: 'Available' | 'Assigned' | 'Off duty' | 'Unavailable';
  deliveries: number;
  onTime: number; // percentage
  currentAssignment: string;
  verification: 'Verified' | 'Licence review';
}

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onAddDriverClick: () => void;
}

interface StatCardProps {
  icon: string;
  title: string;
  value: number;
  subtext: string;
  subtextColorClass?: string;
  iconColorClass?: string;
}

interface FilterBarProps {
  selectedZone: string;
  onZoneChange: (zone: string) => void;
  selectedAvailability: string;
  onAvailabilityChange: (availability: string) => void;
  selectedVerification: string;
  onVerificationChange: (verification: string) => void;
  selectedVehicleClass: string;
  onVehicleClassChange: (vehicleClass: string) => void;
  onResetFilters: () => void;
}

interface DriverTableProps {
  drivers: Driver[];
  onOpenDetails: (id: string) => void;
}

interface DriverRowProps {
  driver: Driver;
  onOpenDetails: (id: string) => void;
}

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
}

interface AddDriverModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (driver: Omit<Driver, 'id' | 'deliveries' | 'onTime' | 'currentAssignment'>) => void;
}

interface DriverDetailsModalProps {
  driver: Driver | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateStatus: (id: string, status: Driver['availability']) => void;
  onUpdateVerification: (id: string, verification: Driver['verification']) => void;
  onDelete: (id: string) => void;
}

// ==========================================
// MOCK DATA
// ==========================================

const INITIAL_DRIVERS: Driver[] = [
  {
    id: 'DRV-LAG-0187',
    name: 'Michael Eze',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
    phone: '0803 418 7291',
    vehicle: 'Van 12',
    vehicleClass: 'Van',
    zone: 'Lekki',
    availability: 'Assigned',
    deliveries: 418,
    onTime: 96.2,
    currentAssignment: 'DSP-LAG-0398 · 1 stop left',
    verification: 'Verified'
  },
  {
    id: 'DRV-LAG-0234',
    name: 'Ngozi Ude',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&q=80',
    phone: '0802 561 9044',
    vehicle: 'Bike 07',
    vehicleClass: 'Bike',
    zone: 'Yaba',
    availability: 'Available',
    deliveries: 301,
    onTime: 94.7,
    currentAssignment: 'No assignment',
    verification: 'Verified'
  },
  {
    id: 'DRV-LAG-0092',
    name: 'Tunde Musa',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
    phone: '0805 902 3318',
    vehicle: 'Van 08',
    vehicleClass: 'Van',
    zone: 'Ikeja',
    availability: 'Off duty',
    deliveries: 275,
    onTime: 93.1,
    currentAssignment: 'Returns 13:00',
    verification: 'Verified'
  },
  {
    id: 'DRV-LAG-0341',
    name: 'Adewale James',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80',
    phone: '0809 244 8602',
    vehicle: 'Truck 04',
    vehicleClass: 'Truck',
    zone: 'Surulere',
    availability: 'Unavailable',
    deliveries: 156,
    onTime: 91.4,
    currentAssignment: 'No assignment',
    verification: 'Licence review'
  },
  {
    id: 'DRV-LAG-0412',
    name: 'Chidi Okafor',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80',
    phone: '0812 345 6789',
    vehicle: 'Bike 14',
    vehicleClass: 'Bike',
    zone: 'Lekki',
    availability: 'Available',
    deliveries: 89,
    onTime: 98.5,
    currentAssignment: 'No assignment',
    verification: 'Verified'
  },
  {
    id: 'DRV-LAG-0519',
    name: 'Fatima Bello',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80',
    phone: '0815 987 6543',
    vehicle: 'Truck 02',
    vehicleClass: 'Truck',
    zone: 'Victoria Island',
    availability: 'Assigned',
    deliveries: 210,
    onTime: 92.8,
    currentAssignment: 'DSP-LAG-0412 · 3 stops left',
    verification: 'Verified'
  },
  {
    id: 'DRV-LAG-0622',
    name: 'Olumide Bakare',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80',
    phone: '0703 111 2222',
    vehicle: 'Van 15',
    vehicleClass: 'Van',
    zone: 'Ikeja',
    availability: 'Available',
    deliveries: 145,
    onTime: 95.0,
    currentAssignment: 'No assignment',
    verification: 'Verified'
  },
  {
    id: 'DRV-LAG-0781',
    name: 'Amara Nwosu',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=100&q=80',
    phone: '0902 444 5555',
    vehicle: 'Bike 09',
    vehicleClass: 'Bike',
    zone: 'Yaba',
    availability: 'Unavailable',
    deliveries: 64,
    onTime: 88.9,
    currentAssignment: 'No assignment',
    verification: 'Licence review'
  }
];

// ==========================================
// SUB-COMPONENTS
// ==========================================

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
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
        <button
          onClick={() => setActiveTab('Overview')}
          className={`w-full min-h-10 px-3 flex items-center gap-3 rounded-lg transition-colors ${
            activeTab === 'Overview'
              ? 'bg-secondary text-secondary-foreground font-semibold'
              : 'text-muted-foreground hover:bg-muted/50'
          }`}
        >
          <Icon icon="lucide:layout-dashboard" className="w-4 h-4" />
          Overview
        </button>
        <button
          onClick={() => setActiveTab('Dispatch')}
          className={`w-full min-h-10 px-3 flex items-center gap-3 rounded-lg transition-colors ${
            activeTab === 'Dispatch'
              ? 'bg-secondary text-secondary-foreground font-semibold'
              : 'text-muted-foreground hover:bg-muted/50'
          }`}
        >
          <Icon icon="lucide:send" className="w-4 h-4" />
          Dispatch Management
        </button>
        <button
          onClick={() => setActiveTab('Tracking')}
          className={`w-full min-h-10 px-3 flex items-center gap-3 rounded-lg transition-colors ${
            activeTab === 'Tracking'
              ? 'bg-secondary text-secondary-foreground font-semibold'
              : 'text-muted-foreground hover:bg-muted/50'
          }`}
        >
          <Icon icon="lucide:activity" className="w-4 h-4" />
          Live Tracking
        </button>

        <p className="px-3 pt-5 pb-2 text-xs font-semibold tracking-wider text-muted-foreground">RESOURCES</p>

        <button
          onClick={() => setActiveTab('Drivers')}
          className={`w-full min-h-10 px-3 flex items-center gap-3 rounded-lg transition-colors ${
            activeTab === 'Drivers'
              ? 'bg-secondary text-secondary-foreground font-semibold'
              : 'text-muted-foreground hover:bg-muted/50'
          }`}
        >
          <Icon icon="lucide:user" className="w-4 h-4" />
          Drivers
        </button>
        <button
          onClick={() => setActiveTab('Fleet')}
          className={`w-full min-h-10 px-3 flex items-center gap-3 rounded-lg transition-colors ${
            activeTab === 'Fleet'
              ? 'bg-secondary text-secondary-foreground font-semibold'
              : 'text-muted-foreground hover:bg-muted/50'
          }`}
        >
          <Icon icon="lucide:truck" className="w-4 h-4" />
          Fleet Management
        </button>
        <button
          onClick={() => setActiveTab('Weights')}
          className={`w-full min-h-10 px-3 flex items-center gap-3 rounded-lg transition-colors ${
            activeTab === 'Weights'
              ? 'bg-secondary text-secondary-foreground font-semibold'
              : 'text-muted-foreground hover:bg-muted/50'
          }`}
        >
          <Icon icon="lucide:scale" className="w-4 h-4" />
          Weight &amp; Dimensions
        </button>
      </nav>

      <div className="mt-auto rounded-xl bg-secondary p-4">
        <p className="text-xs font-semibold text-secondary-foreground">RESOURCE STATUS</p>
        <p className="mt-1 text-sm font-heading font-bold text-secondary-foreground">Illustrative Lagos fleet data</p>
        <p className="mt-1 text-xs text-muted-foreground">Verify availability before dispatch.</p>
      </div>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({ searchQuery, onSearchChange, onAddDriverClick }) => {
  return (
    <header className="h-20 px-7 border-b border-border bg-card flex items-center justify-between sticky top-0 z-10">
      <div>
        <p className="text-xs text-muted-foreground">Resources / Drivers</p>
        <h1 className="mt-1 text-2xl font-heading font-bold text-foreground">Driver Directory</h1>
      </div>
      <div className="flex items-center gap-3">
        <div className="h-11 w-72 rounded-lg border border-input px-3 flex items-center gap-2 text-muted-foreground bg-background focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
          <Icon icon="lucide:search" className="w-4 h-4 shrink-0" />
          <Input
            type="text"
            placeholder="Search driver, ID or phone…"
            value={searchQuery}
            onChange={onSearchChange}
            className="text-sm bg-transparent border-none outline-none w-full text-foreground placeholder:text-muted-foreground"
          />
        </div>
        <button
          onClick={onAddDriverClick}
          className="min-h-11 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2 cursor-pointer"
        >
          <Icon icon="lucide:plus" className="w-4 h-4" />
          Add driver
        </button>
      </div>
    </header>
  );
};

const StatCard: React.FC<StatCardProps> = ({ icon, title, value, subtext, subtextColorClass = "text-muted-foreground", iconColorClass = "text-primary" }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm hover:shadow-md transition-shadow">
      <Icon icon={icon} className={`${iconColorClass} text-2xl`} />
      <p className="mt-4 text-xs font-semibold text-muted-foreground tracking-wider">{title}</p>
      <p className="mt-1 text-2xl font-heading font-bold text-foreground">{value}</p>
      <p className={`mt-2 text-xs ${subtextColorClass}`}>{subtext}</p>
    </div>
  );
};

const FilterBar: React.FC<FilterBarProps> = ({
  selectedZone,
  onZoneChange,
  selectedAvailability,
  onAvailabilityChange,
  selectedVerification,
  onVerificationChange,
  selectedVehicleClass,
  onVehicleClassChange,
  onResetFilters
}) => {
  return (
    <div className="p-5 border-b border-border flex flex-wrap gap-3 items-center bg-card">
      <div className="flex items-center gap-1">
        <span className="text-xs font-semibold text-muted-foreground mr-2">Zone:</span>
        <Select
          value={selectedZone}
          onChange={(e) => onZoneChange(e.target.value)}
          className="min-h-10 rounded-lg border border-input px-3 text-sm bg-background text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary cursor-pointer"
        >
          <option value="All">All zones</option>
          <option value="Lekki">Lekki</option>
          <option value="Yaba">Yaba</option>
          <option value="Ikeja">Ikeja</option>
          <option value="Surulere">Surulere</option>
          <option value="Victoria Island">Victoria Island</option>
        </Select>
      </div>

      <div className="flex items-center gap-1">
        <span className="text-xs font-semibold text-muted-foreground mr-2">Availability:</span>
        <Select
          value={selectedAvailability}
          onChange={(e) => onAvailabilityChange(e.target.value)}
          className="min-h-10 rounded-lg border border-input px-3 text-sm bg-background text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary cursor-pointer"
        >
          <option value="All">All availability</option>
          <option value="Available">Available</option>
          <option value="Assigned">Assigned</option>
          <option value="Off duty">Off duty</option>
          <option value="Unavailable">Unavailable</option>
        </Select>
      </div>

      <div className="flex items-center gap-1">
        <span className="text-xs font-semibold text-muted-foreground mr-2">Verification:</span>
        <Select
          value={selectedVerification}
          onChange={(e) => onVerificationChange(e.target.value)}
          className="min-h-10 rounded-lg border border-input px-3 text-sm bg-background text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary cursor-pointer"
        >
          <option value="All">All verification</option>
          <option value="Verified">Verified</option>
          <option value="Licence review">Licence review</option>
        </Select>
      </div>

      <div className="flex items-center gap-1">
        <span className="text-xs font-semibold text-muted-foreground mr-2">Vehicle Class:</span>
        <Select
          value={selectedVehicleClass}
          onChange={(e) => onVehicleClassChange(e.target.value)}
          className="min-h-10 rounded-lg border border-input px-3 text-sm bg-background text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary cursor-pointer"
        >
          <option value="All">All vehicle classes</option>
          <option value="Van">Van</option>
          <option value="Bike">Bike</option>
          <option value="Truck">Truck</option>
        </Select>
      </div>

      <button
        onClick={onResetFilters}
        className="ml-auto min-h-10 rounded-lg border border-border px-3 text-sm flex items-center gap-2 hover:bg-muted/50 transition-colors text-foreground cursor-pointer"
      >
        <Icon icon="lucide:rotate-ccw" className="w-4 h-4" />
        Reset Filters
      </button>
    </div>
  );
};

const DriverRow: React.FC<DriverRowProps> = ({ driver, onOpenDetails }) => {
  const getAvailabilityBadge = (status: Driver['availability']) => {
    switch (status) {
      case 'Available':
        return <Badge className="rounded-full bg-success/10 text-success px-2.5 py-1 text-xs font-semibold border border-success/20">Available</Badge>;
      case 'Assigned':
        return <Badge className="rounded-full bg-primary/10 text-primary px-2.5 py-1 text-xs font-semibold border border-primary/20">Assigned</Badge>;
      case 'Off duty':
        return <Badge className="rounded-full bg-muted text-muted-foreground px-2.5 py-1 text-xs font-semibold border border-border">Off duty</Badge>;
      case 'Unavailable':
        return <Badge className="rounded-full bg-destructive/10 text-destructive px-2.5 py-1 text-xs font-semibold border border-destructive/20">Unavailable</Badge>;
      default:
        return null;
    }
  };

  const getVerificationBadge = (status: Driver['verification']) => {
    switch (status) {
      case 'Verified':
        return <Badge className="rounded-full bg-success/10 text-success px-2.5 py-1 text-xs font-semibold border border-success/20">Verified</Badge>;
      case 'Licence review':
        return <Badge className="rounded-full bg-warning/10 text-warning px-2.5 py-1 text-xs font-semibold border border-warning/20">Licence review</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="grid grid-cols-12 gap-3 items-center px-5 py-4 border-t border-border text-sm hover:bg-muted/20 transition-colors">
      <div className="col-span-2 flex items-center gap-3">
        <img src={driver.avatar} alt={driver.name} className="h-10 w-10 rounded-full object-cover border border-border" />
        <div>
          <button onClick={() => onOpenDetails(driver.id)} className="font-semibold text-foreground hover:text-primary text-left transition-colors">
            {driver.name}
          </button>
          <p className="text-xs text-muted-foreground">{driver.id}</p>
        </div>
      </div>
      <span className="text-xs text-foreground font-mono">{driver.phone}</span>
      <span className="text-xs text-foreground">{driver.vehicle}</span>
      <span className="text-xs text-foreground">{driver.zone}</span>
      <div>{getAvailabilityBadge(driver.availability)}</div>
      <span className="font-semibold text-foreground">{driver.deliveries}</span>
      <span className="text-success font-semibold">{driver.onTime}%</span>
      <span className="col-span-2 text-xs text-muted-foreground truncate" title={driver.currentAssignment}>
        {driver.currentAssignment}
      </span>
      <div>{getVerificationBadge(driver.verification)}</div>
      <button
        onClick={() => onOpenDetails(driver.id)}
        className="text-primary font-semibold hover:text-primary/80 transition-colors text-left cursor-pointer"
      >
        Open
      </button>
    </div>
  );
};

const DriverTable: React.FC<DriverTableProps> = ({ drivers, onOpenDetails }) => {
  if (drivers.length === 0) {
    return (
      <div className="p-10 text-center">
        <Icon icon="lucide:users" className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
        <p className="text-base font-semibold text-foreground">No drivers found</p>
        <p className="text-sm text-muted-foreground mt-1">Try adjusting your filters or search query.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[1200px]">
        <div className="grid grid-cols-12 gap-3 bg-muted px-5 py-3 text-xs font-semibold text-muted-foreground">
          <span className="col-span-2">DRIVER PROFILE</span>
          <span>CONTACT</span>
          <span>VEHICLE</span>
          <span>ZONE / LOCATION</span>
          <span>AVAILABILITY</span>
          <span>DELIVERIES</span>
          <span>ON-TIME</span>
          <span className="col-span-2">CURRENT ASSIGNMENT</span>
          <span>STATUS</span>
          <span>ACTION</span>
        </div>
        <div>
          {drivers.map((driver) => (
            <DriverRow key={driver.id} driver={driver} onOpenDetails={onOpenDetails} />
          ))}
        </div>
      </div>
    </div>
  );
};

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange
}) => {
  const startRange = (currentPage - 1) * itemsPerPage + 1;
  const endRange = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="p-4 border-t border-border flex justify-between items-center text-sm text-muted-foreground bg-card">
      <span>
        Showing {totalItems === 0 ? 0 : startRange}–{endRange} of {totalItems} drivers
      </span>
      <div className="flex gap-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="h-9 px-3 rounded-lg border border-border hover:bg-muted/50 disabled:opacity-50 disabled:hover:bg-transparent transition-colors cursor-pointer"
        >
          Previous
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`h-9 px-3 rounded-lg transition-colors cursor-pointer ${
              currentPage === page
                ? 'bg-primary text-primary-foreground font-semibold'
                : 'border border-border hover:bg-muted/50'
            }`}
          >
            {page}
          </button>
        ))}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages || totalPages === 0}
          className="h-9 px-3 rounded-lg border border-border hover:bg-muted/50 disabled:opacity-50 disabled:hover:bg-transparent transition-colors cursor-pointer"
        >
          Next
        </button>
      </div>
    </div>
  );
};

// ==========================================
// MODALS
// ==========================================

const AddDriverModal: React.FC<AddDriverModalProps> = ({ isOpen, onClose, onAdd }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicleClass, setVehicleClass] = useState<'Van' | 'Bike' | 'Truck'>('Van');
  const [vehicle, setVehicle] = useState('');
  const [zone, setZone] = useState<'Lekki' | 'Yaba' | 'Ikeja' | 'Surulere' | 'Victoria Island'>('Lekki');
  const [availability, setAvailability] = useState<'Available' | 'Assigned' | 'Off duty' | 'Unavailable'>('Available');
  const [verification, setVerification] = useState<'Verified' | 'Licence review'>('Verified');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !vehicle) return;

    setIsLoading(true);
    setTimeout(() => {
      onAdd({
        name,
        avatar: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 1000000)}?auto=format&fit=crop&w=100&q=80`,
        phone,
        vehicleClass,
        vehicle,
        zone,
        availability,
        verification
      });
      setIsLoading(false);
      // Reset form
      setName('');
      setPhone('');
      setVehicleClass('Van');
      setVehicle('');
      setZone('Lekki');
      setAvailability('Available');
      setVerification('Verified');
      onClose();
    }, 1000);
  };

  return (
    <Modal onClose={onClose} label="Add New Driver">
      <div className="bg-card rounded-xl border border-border w-full max-w-md overflow-hidden shadow-theme">
        <div className="p-5 border-b border-border flex justify-between items-center">
          <h3 className="font-heading font-bold text-lg text-foreground">Add New Driver</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground cursor-pointer">
            <Icon icon="lucide:x" className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">Full Name</label>
            <Input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Babajide Sanwo"
              className="w-full min-h-10 rounded-lg border border-input px-3 text-sm bg-background text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">Phone Number</label>
            <Input
              type="text"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 0803 123 4567"
              className="w-full min-h-10 rounded-lg border border-input px-3 text-sm bg-background text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1">Vehicle Class</label>
              <Select
                value={vehicleClass}
                onChange={(e) => setVehicleClass(e.target.value as any)}
                className="w-full min-h-10 rounded-lg border border-input px-3 text-sm bg-background text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary cursor-pointer"
              >
                <option value="Van">Van</option>
                <option value="Bike">Bike</option>
                <option value="Truck">Truck</option>
              </Select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1">Vehicle Name/ID</label>
              <Input
                type="text"
                required
                value={vehicle}
                onChange={(e) => setVehicle(e.target.value)}
                placeholder="e.g. Van 15"
                className="w-full min-h-10 rounded-lg border border-input px-3 text-sm bg-background text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1">Zone</label>
              <Select
                value={zone}
                onChange={(e) => setZone(e.target.value as any)}
                className="w-full min-h-10 rounded-lg border border-input px-3 text-sm bg-background text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary cursor-pointer"
              >
                <option value="Lekki">Lekki</option>
                <option value="Yaba">Yaba</option>
                <option value="Ikeja">Ikeja</option>
                <option value="Surulere">Surulere</option>
                <option value="Victoria Island">Victoria Island</option>
              </Select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1">Availability</label>
              <Select
                value={availability}
                onChange={(e) => setAvailability(e.target.value as any)}
                className="w-full min-h-10 rounded-lg border border-input px-3 text-sm bg-background text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary cursor-pointer"
              >
                <option value="Available">Available</option>
                <option value="Assigned">Assigned</option>
                <option value="Off duty">Off duty</option>
                <option value="Unavailable">Unavailable</option>
              </Select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">Verification Status</label>
            <Select
              value={verification}
              onChange={(e) => setVerification(e.target.value as any)}
              className="w-full min-h-10 rounded-lg border border-input px-3 text-sm bg-background text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary cursor-pointer"
            >
              <option value="Verified">Verified</option>
              <option value="Licence review">Licence review</option>
            </Select>
          </div>
          <div className="pt-4 border-t border-border flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="min-h-10 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-muted/50 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="min-h-10 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              {isLoading && <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />}
              {isLoading ? 'Adding...' : 'Add Driver'}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

const DriverDetailsModal: React.FC<DriverDetailsModalProps> = ({
  driver,
  isOpen,
  onClose,
  onUpdateStatus,
  onUpdateVerification,
  onDelete
}) => {
  if (!isOpen || !driver) return null;

  return (
    <Modal onClose={onClose} label="Driver Profile Details">
      <div className="bg-card rounded-xl border border-border w-full max-w-lg overflow-hidden shadow-theme">
        <div className="p-5 border-b border-border flex justify-between items-center">
          <h3 className="font-heading font-bold text-lg text-foreground">Driver Profile Details</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground cursor-pointer">
            <Icon icon="lucide:x" className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 space-y-6">
          <div className="flex items-center gap-4">
            <img src={driver.avatar} alt={driver.name} className="h-16 w-16 rounded-full object-cover border-2 border-primary" />
            <div>
              <h4 className="font-heading font-bold text-xl text-foreground">{driver.name}</h4>
              <p className="text-sm text-muted-foreground">{driver.id}</p>
              <div className="flex gap-2 mt-2">
                <Badge className="rounded-full bg-secondary text-secondary-foreground px-2.5 py-0.5 text-xs font-semibold">
                  {driver.vehicleClass}
                </Badge>
                <Badge className="rounded-full bg-muted text-muted-foreground px-2.5 py-0.5 text-xs font-semibold">
                  {driver.zone}
                </Badge>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 bg-muted/50 p-4 rounded-xl border border-border">
            <div>
              <p className="text-xs font-semibold text-muted-foreground">Phone Number</p>
              <p className="text-sm font-semibold text-foreground mt-1">{driver.phone}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-muted-foreground">Assigned Vehicle</p>
              <p className="text-sm font-semibold text-foreground mt-1">{driver.vehicle}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-muted-foreground">Total Deliveries</p>
              <p className="text-sm font-semibold text-foreground mt-1">{driver.deliveries} trips</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-muted-foreground">On-Time Rate</p>
              <p className="text-sm font-semibold text-success mt-1">{driver.onTime}%</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-muted-foreground mb-2">Current Assignment</p>
            <div className="p-3 bg-background border border-border rounded-lg flex items-center gap-3">
              <Icon icon="lucide:truck" className="text-primary w-5 h-5" />
              <span className="text-sm text-foreground font-medium">{driver.currentAssignment}</span>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold text-muted-foreground">Quick Actions</p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-muted-foreground mb-1">Update Availability</label>
                <Select
                  value={driver.availability}
                  onChange={(e) => onUpdateStatus(driver.id, e.target.value as any)}
                  className="w-full min-h-10 rounded-lg border border-input px-3 text-sm bg-background text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary cursor-pointer"
                >
                  <option value="Available">Available</option>
                  <option value="Assigned">Assigned</option>
                  <option value="Off duty">Off duty</option>
                  <option value="Unavailable">Unavailable</option>
                </Select>
              </div>
              <div>
                <label className="block text-xs text-muted-foreground mb-1">Update Verification</label>
                <Select
                  value={driver.verification}
                  onChange={(e) => onUpdateVerification(driver.id, e.target.value as any)}
                  className="w-full min-h-10 rounded-lg border border-input px-3 text-sm bg-background text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary cursor-pointer"
                >
                  <option value="Verified">Verified</option>
                  <option value="Licence review">Licence review</option>
                </Select>
              </div>
            </div>
          </div>
        </div>
        <div className="p-5 border-t border-border bg-muted/20 flex justify-between items-center">
          <button
            onClick={() => {
              if (confirm('Are you sure you want to remove this driver?')) {
                onDelete(driver.id);
                onClose();
              }
            }}
            className="text-destructive hover:text-destructive/80 text-sm font-semibold flex items-center gap-1 cursor-pointer"
          >
            <Icon icon="lucide:trash-2" className="w-4 h-4" />
            Remove Driver
          </button>
          <button
            onClick={onClose}
            className="min-h-10 rounded-lg bg-primary text-primary-foreground px-5 text-sm font-semibold hover:bg-primary/90 transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </Modal>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const DriverDirectory: React.FC = () => {
  // State Variables
  const [activeTab, setActiveTab] = useState('Drivers');
  const [drivers, setDrivers] = useState<Driver[]>(INITIAL_DRIVERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedZone, setSelectedZone] = useState('All');
  const [selectedAvailability, setSelectedAvailability] = useState('All');
  const [selectedVerification, setSelectedVerification] = useState('All');
  const [selectedVehicleClass, setSelectedVehicleClass] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [isAddDriverModalOpen, setIsAddDriverModalOpen] = useState(false);
  const [selectedDriverId, setSelectedDriverId] = useState<string | null>(null);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  const itemsPerPage = 5;

  // Show temporary notification helper
  const showNotification = (message: string, type: 'success' | 'info' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // Event Handlers
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleAddDriverClick = () => {
    setIsAddDriverModalOpen(true);
  };

  const handleExportRoster = () => {
    showNotification('Exporting driver roster as CSV...', 'info');
    setTimeout(() => {
      const headers = 'ID,Name,Phone,Vehicle,VehicleClass,Zone,Availability,Deliveries,OnTime,Verification\n';
      const rows = drivers
        .map(
          (d) =>
            `"${d.id}","${d.name}","${d.phone}","${d.vehicle}","${d.vehicleClass}","${d.zone}","${d.availability}",${d.deliveries},${d.onTime},"${d.verification}"`
        )
        .join('\n');
      const blob = new Blob([headers + rows], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.setAttribute('href', url);
      a.setAttribute('download', `driver_roster_${new Date().toISOString().split('T')[0]}.csv`);
      a.click();
      showNotification('Roster exported successfully!');
    }, 1200);
  };

  const handleZoneFilterChange = (zone: string) => {
    setSelectedZone(zone);
    setCurrentPage(1);
  };

  const handleAvailabilityFilterChange = (availability: string) => {
    setSelectedAvailability(availability);
    setCurrentPage(1);
  };

  const handleVerificationFilterChange = (verification: string) => {
    setSelectedVerification(verification);
    setCurrentPage(1);
  };

  const handleVehicleClassFilterChange = (vehicleClass: string) => {
    setSelectedVehicleClass(vehicleClass);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSelectedZone('All');
    setSelectedAvailability('All');
    setSelectedVerification('All');
    setSelectedVehicleClass('All');
    setSearchQuery('');
    setCurrentPage(1);
    showNotification('Filters reset successfully!', 'info');
  };

  const handleOpenDriverDetails = (id: string) => {
    setSelectedDriverId(id);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleAddDriver = (newDriverData: Omit<Driver, 'id' | 'deliveries' | 'onTime' | 'currentAssignment'>) => {
    const newId = `DRV-LAG-0${Math.floor(100 + Math.random() * 900)}`;
    const newDriver: Driver = {
      ...newDriverData,
      id: newId,
      deliveries: 0,
      onTime: 100.0,
      currentAssignment: 'No assignment'
    };
    setDrivers((prev) => [newDriver, ...prev]);
    showNotification(`Driver ${newDriver.name} added successfully!`);
  };

  const handleUpdateStatus = (id: string, status: Driver['availability']) => {
    setDrivers((prev) =>
      prev.map((d) => (d.id === id ? { ...d, availability: status } : d))
    );
    showNotification('Driver availability updated!');
  };

  const handleUpdateVerification = (id: string, verification: Driver['verification']) => {
    setDrivers((prev) =>
      prev.map((d) => (d.id === id ? { ...d, verification } : d))
    );
    showNotification('Driver verification status updated!');
  };

  const handleDeleteDriver = (id: string) => {
    setDrivers((prev) => prev.filter((d) => d.id !== id));
    showNotification('Driver removed from roster.', 'info');
  };

  // Filtered & Paginated Drivers
  const filteredDrivers = useMemo(() => {
    return drivers.filter((driver) => {
      const matchesSearch =
        driver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        driver.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        driver.phone.includes(searchQuery);
      const matchesZone = selectedZone === 'All' || driver.zone === selectedZone;
      const matchesAvailability = selectedAvailability === 'All' || driver.availability === selectedAvailability;
      const matchesVerification = selectedVerification === 'All' || driver.verification === selectedVerification;
      const matchesVehicleClass = selectedVehicleClass === 'All' || driver.vehicleClass === selectedVehicleClass;

      return matchesSearch && matchesZone && matchesAvailability && matchesVerification && matchesVehicleClass;
    });
  }, [drivers, searchQuery, selectedZone, selectedAvailability, selectedVerification, selectedVehicleClass]);

  const totalPages = Math.ceil(filteredDrivers.length / itemsPerPage);
  const paginatedDrivers = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredDrivers.slice(start, start + itemsPerPage);
  }, [filteredDrivers, currentPage]);

  // Stats Calculations
  const stats = useMemo(() => {
    return {
      total: drivers.length,
      available: drivers.filter((d) => d.availability === 'Available').length,
      assigned: drivers.filter((d) => d.availability === 'Assigned').length,
      offDuty: drivers.filter((d) => d.availability === 'Off duty').length,
      unavailable: drivers.filter((d) => d.availability === 'Unavailable').length
    };
  }, [drivers]);

  const selectedDriver = useMemo(() => {
    return drivers.find((d) => d.id === selectedDriverId) || null;
  }, [drivers, selectedDriverId]);

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative text-foreground">
      {/* Toast Notification */}
      {notification && (
        <NotificationRegion className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-card border border-border rounded-lg p-4 shadow-theme animate-bounce">
          <Icon
            icon={notification.type === 'success' ? 'lucide:check-circle' : 'lucide:info'}
            className={`w-5 h-5 ${notification.type === 'success' ? 'text-success' : 'text-primary'}`}
          />
          <span className="text-sm font-semibold">{notification.message}</span>
        </NotificationRegion>
      )}

      <div className="flex flex-1">
        {/* Sidebar Component */}
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto">
          {/* Header Component */}
          <Header
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            onAddDriverClick={handleAddDriverClick}
          />

          <div className="p-7 max-w-[1600px] mx-auto">
            {/* Sub-header & Export Action */}
            <div className="flex items-end justify-between mb-6">
              <div>
                <p className="text-sm text-muted-foreground">
                  Dispatch-ready driver records with auditable operational availability.
                </p>
              </div>
              <button
                onClick={handleExportRoster}
                className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold flex items-center gap-2 hover:bg-muted/50 transition-colors cursor-pointer"
              >
                <Icon icon="lucide:download" className="w-4 h-4" />
                Export roster
              </button>
            </div>

            {/* Stats Section */}
            <section className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
              <StatCard
                icon="lucide:users"
                title="TOTAL DRIVERS"
                value={stats.total}
                subtext="Illustrative roster"
                iconColorClass="text-primary"
              />
              <StatCard
                icon="lucide:circle-check"
                title="AVAILABLE"
                value={stats.available}
                subtext="+5 since 08:00"
                subtextColorClass="text-success font-semibold"
                iconColorClass="text-success"
              />
              <StatCard
                icon="lucide:send"
                title="ON ASSIGNMENT"
                value={stats.assigned}
                subtext="12 closing before 15:00"
                iconColorClass="text-primary"
              />
              <StatCard
                icon="lucide:moon"
                title="OFF DUTY"
                value={stats.offDuty}
                subtext="Next roster: 14:00"
                iconColorClass="text-muted-foreground"
              />
              <StatCard
                icon="lucide:circle-alert"
                title="UNAVAILABLE"
                value={stats.unavailable}
                subtext="2 verification holds"
                subtextColorClass="text-destructive font-semibold"
                iconColorClass="text-destructive"
              />
            </section>

            {/* Filter & Table Section */}
            <section className="rounded-xl border border-border bg-card overflow-hidden shadow-sm">
              {/* Filter Bar Component */}
              <FilterBar
                selectedZone={selectedZone}
                onZoneChange={handleZoneFilterChange}
                selectedAvailability={selectedAvailability}
                onAvailabilityChange={handleAvailabilityFilterChange}
                selectedVerification={selectedVerification}
                onVerificationChange={handleVerificationFilterChange}
                selectedVehicleClass={selectedVehicleClass}
                onVehicleClassChange={handleVehicleClassFilterChange}
                onResetFilters={handleResetFilters}
              />

              {/* Driver Table Component */}
              <DriverTable drivers={paginatedDrivers} onOpenDetails={handleOpenDriverDetails} />

              {/* Pagination Component */}
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalItems={filteredDrivers.length}
                itemsPerPage={itemsPerPage}
                onPageChange={handlePageChange}
              />
            </section>
          </div>
        </main>
      </div>

      {/* Add Driver Modal */}
      <AddDriverModal
        isOpen={isAddDriverModalOpen}
        onClose={() => setIsAddDriverModalOpen(false)}
        onAdd={handleAddDriver}
      />

      {/* Driver Details Modal */}
      <DriverDetailsModal
        driver={selectedDriver}
        isOpen={selectedDriverId !== null}
        onClose={() => setSelectedDriverId(null)}
        onUpdateStatus={handleUpdateStatus}
        onUpdateVerification={handleUpdateVerification}
        onDelete={handleDeleteDriver}
      />
    </div>
  );
};

export default DriverDirectory;