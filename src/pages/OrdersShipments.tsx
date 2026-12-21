import { Input, Badge } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import { isValid, parseISO } from 'date-fns';

// --- TYPES & INTERFACES ---

interface Shipment {
  id: string;
  date: string;
  orderId: string;
  customerName: string;
  customerLocation: string;
  sellersCount: number;
  itemsCount: number;
  packedWeight: string;
  volume: string;
  destination: string;
  method: string;
  driver: string;
  eta: string;
  status: 'In transit' | 'Awaiting pickup' | 'Delayed' | 'Ready for dispatch' | 'Awaiting planning' | 'Delivered' | 'Failed' | 'Cancelled';
  priority: 'High' | 'Normal';
  multiSeller: boolean;
  pickupOverdue: boolean;
}

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

interface HeaderProps {
  globalSearchQuery: string;
  onGlobalSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isProfileDropdownOpen: boolean;
  onToggleProfileDropdown: () => void;
}

interface ShipmentTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  counts: Record<string, number>;
}

interface ShipmentFiltersProps {
  tableSearchQuery: string;
  onTableSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  selectedSeller: string | null;
  onSellerChange: (seller: string | null) => void;
  selectedZone: string | null;
  onZoneChange: (zone: string | null) => void;
  selectedPriority: string | null;
  onPriorityChange: (priority: string | null) => void;
  activeQuickFilters: string[];
  onQuickFilterToggle: (filter: string) => void;
  dateRange: { start: string; end: string };
  onDateRangeChange: (range: { start: string; end: string }) => void;
}

interface BulkActionBannerProps {
  selectedCount: number;
  onBulkPlan: () => void;
  onClearSelection: () => void;
}

interface ShipmentTableProps {
  shipments: Shipment[];
  selectedShipmentIds: string[];
  onSelectShipment: (id: string) => void;
  onSelectAllShipments: (checked: boolean) => void;
}

interface ShipmentRowProps {
  shipment: Shipment;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
}

interface StatusCardsProps {
  onRetrySync: () => void;
  isSyncing: boolean;
}

// --- MOCK DATA ---

const MOCK_SHIPMENTS: Shipment[] = [
  {
    id: 'CM-LAG-2184',
    date: '2024-11-18',
    orderId: '#CM-98421',
    customerName: 'Chinwe Nwosu',
    customerLocation: 'Lekki Phase 1',
    sellersCount: 3,
    itemsCount: 14,
    packedWeight: '126 kg',
    volume: '0.82 m³',
    destination: 'Lekki',
    method: 'Consolidated',
    driver: 'Michael Eze',
    eta: '12:45',
    status: 'In transit',
    priority: 'High',
    multiSeller: true,
    pickupOverdue: false,
  },
  {
    id: 'CM-LAG-2191',
    date: '2024-11-18',
    orderId: '#CM-98438',
    customerName: 'Oluwaseun Ajayi',
    customerLocation: 'Yaba',
    sellersCount: 2,
    itemsCount: 8,
    packedWeight: '48 kg',
    volume: '0.31 m³',
    destination: 'Yaba',
    method: 'Bike express',
    driver: 'Unassigned',
    eta: '13:10',
    status: 'Awaiting pickup',
    priority: 'Normal',
    multiSeller: true,
    pickupOverdue: true,
  },
  {
    id: 'CM-LAG-2197',
    date: '2024-11-19',
    orderId: '#CM-98465',
    customerName: 'Ifunanya Obi',
    customerLocation: 'Ajah',
    sellersCount: 4,
    itemsCount: 19,
    packedWeight: '214 kg',
    volume: '1.24 m³',
    destination: 'Ajah',
    method: 'Consolidated',
    driver: 'Tunde Musa',
    eta: '14:20',
    status: 'Delayed',
    priority: 'High',
    multiSeller: true,
    pickupOverdue: false,
  },
  {
    id: 'CM-LAG-2203',
    date: '2024-11-20',
    orderId: '#CM-98472',
    customerName: 'Emeka Ezenwa',
    customerLocation: 'Surulere',
    sellersCount: 3,
    itemsCount: 11,
    packedWeight: '96 kg',
    volume: '0.64 m³',
    destination: 'Surulere',
    method: 'Scheduled van',
    driver: 'Chidera Okoro',
    eta: '15:30',
    status: 'Ready for dispatch',
    priority: 'Normal',
    multiSeller: true,
    pickupOverdue: false,
  },
  {
    id: 'CM-LAG-2209',
    date: '2024-11-21',
    orderId: '#CM-98491',
    customerName: 'Tosin Adejumo',
    customerLocation: 'Maryland',
    sellersCount: 1,
    itemsCount: 3,
    packedWeight: '22 kg',
    volume: '0.16 m³',
    destination: 'Maryland',
    method: 'Bike express',
    driver: 'Unassigned',
    eta: '16:10',
    status: 'Awaiting planning',
    priority: 'Normal',
    multiSeller: false,
    pickupOverdue: false,
  },
  {
    id: 'CM-LAG-2215',
    date: '2024-11-22',
    orderId: '#CM-98502',
    customerName: 'Fatima Bello',
    customerLocation: 'Ikeja',
    sellersCount: 2,
    itemsCount: 6,
    packedWeight: '35 kg',
    volume: '0.25 m³',
    destination: 'Ikeja',
    method: 'Bike express',
    driver: 'Abubakar Sani',
    eta: '11:15',
    status: 'Delivered',
    priority: 'Normal',
    multiSeller: true,
    pickupOverdue: false,
  },
  {
    id: 'CM-LAG-2220',
    date: '2024-11-23',
    orderId: '#CM-98515',
    customerName: 'Chidi Anozie',
    customerLocation: 'Victoria Island',
    sellersCount: 5,
    itemsCount: 25,
    packedWeight: '310 kg',
    volume: '1.85 m³',
    destination: 'Victoria Island',
    method: 'Consolidated',
    driver: 'Unassigned',
    eta: '17:00',
    status: 'Awaiting planning',
    priority: 'High',
    multiSeller: true,
    pickupOverdue: false,
  },
  {
    id: 'CM-LAG-2231',
    date: '2024-11-24',
    orderId: '#CM-98540',
    customerName: 'Amina Yusuf',
    customerLocation: 'Ikoyi',
    sellersCount: 1,
    itemsCount: 4,
    packedWeight: '15 kg',
    volume: '0.12 m³',
    destination: 'Ikoyi',
    method: 'Bike express',
    driver: 'Unassigned',
    eta: '10:30',
    status: 'Failed',
    priority: 'Normal',
    multiSeller: false,
    pickupOverdue: false,
  },
  {
    id: 'CM-LAG-2245',
    date: '2024-11-24',
    orderId: '#CM-98560',
    customerName: 'Kelechi Okafor',
    customerLocation: 'Apapa',
    sellersCount: 2,
    itemsCount: 12,
    packedWeight: '140 kg',
    volume: '0.95 m³',
    destination: 'Apapa',
    method: 'Scheduled van',
    driver: 'Unassigned',
    eta: '14:45',
    status: 'Cancelled',
    priority: 'Normal',
    multiSeller: true,
    pickupOverdue: false,
  }
];

// --- SUB-COMPONENTS ---

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, onToggle }) => {
  return (
    <aside className={`${isCollapsed ? 'w-20' : 'w-72'} shrink-0 border-r border-border bg-card px-4 py-5 flex flex-col transition-all duration-300`}>
      <div className="flex items-center gap-3 px-2 mb-8">
        <div className="h-10 w-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-heading font-bold text-lg shadow-md shrink-0">
          C
        </div>
        {!isCollapsed && (
          <div>
            <p className="font-heading font-bold tracking-tight text-foreground">CADNA MART</p>
            <p className="text-xs text-muted-foreground">Logistics Portal</p>
          </div>
        )}
        <button 
          onClick={onToggle}
          className="ml-auto h-9 w-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors"
        >
          <Icon icon={isCollapsed ? "lucide:panel-left-open" : "lucide:panel-left-close"} className="text-lg" />
        </button>
      </div>

      <nav className="space-y-6 text-sm flex-1 overflow-y-auto">
        <div>
          {!isCollapsed && <p className="px-3 mb-2 text-xs font-semibold tracking-wider text-muted-foreground">OPERATIONS</p>}
          <div className="space-y-1">
            <a href="#" className="min-h-10 px-3 flex items-center gap-3 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors">
              <Icon icon="lucide:layout-dashboard" className="text-lg shrink-0" />
              {!isCollapsed && <span>Overview</span>}
            </a>
            <a href="#" className="min-h-11 rounded-lg bg-secondary text-secondary-foreground px-3 flex items-center gap-3 font-semibold">
              <Icon icon="lucide:package" className="text-lg shrink-0" />
              {!isCollapsed && <span>Orders &amp; Shipments</span>}
            </a>
            <a href="#" className="min-h-10 px-3 flex items-center gap-3 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors">
              <Icon icon="lucide:calendar" className="text-lg shrink-0" />
              {!isCollapsed && <span>Delivery Planning</span>}
            </a>
            <a href="#" className="min-h-10 px-3 flex items-center gap-3 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors">
              <Icon icon="lucide:map-pin" className="text-lg shrink-0" />
              {!isCollapsed && <span>Pickup Management</span>}
            </a>
            <a href="#" className="min-h-10 px-3 flex items-center gap-3 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors">
              <Icon icon="lucide:route" className="text-lg shrink-0" />
              {!isCollapsed && <span>Route Optimization</span>}
            </a>
            <a href="#" className="min-h-10 px-3 flex items-center gap-3 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors">
              <Icon icon="lucide:send" className="text-lg shrink-0" />
              {!isCollapsed && <span>Dispatch Management</span>}
            </a>
            <a href="#" className="min-h-10 px-3 flex items-center gap-3 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors">
              <Icon icon="lucide:activity" className="text-lg shrink-0" />
              {!isCollapsed && <span>Live Tracking</span>}
            </a>
          </div>
        </div>

        <div>
          {!isCollapsed && <p className="px-3 mb-2 text-xs font-semibold tracking-wider text-muted-foreground">RESOURCES</p>}
          <div className="space-y-1 text-muted-foreground">
            <a href="#" className="min-h-10 px-3 flex items-center gap-3 hover:text-foreground rounded-lg hover:bg-muted transition-colors">
              <Icon icon="lucide:user" className="text-lg shrink-0" />
              {!isCollapsed && <span>Drivers</span>}
            </a>
            <a href="#" className="min-h-10 px-3 flex items-center gap-3 hover:text-foreground rounded-lg hover:bg-muted transition-colors">
              <Icon icon="lucide:truck" className="text-lg shrink-0" />
              {!isCollapsed && <span>Fleet Management</span>}
            </a>
          </div>
        </div>

        <div>
          {!isCollapsed && <p className="px-3 mb-2 text-xs font-semibold tracking-wider text-muted-foreground">SERVICE MANAGEMENT</p>}
          <div className="space-y-1 text-muted-foreground">
            <a href="#" className="min-h-10 px-3 flex items-center gap-3 hover:text-foreground rounded-lg hover:bg-muted transition-colors">
              <Icon icon="lucide:circle-alert" className="text-lg shrink-0" />
              {!isCollapsed && <span>Delivery Exceptions</span>}
            </a>
            <a href="#" className="min-h-10 px-3 flex items-center gap-3 hover:text-foreground rounded-lg hover:bg-muted transition-colors">
              <Icon icon="lucide:refresh-cw" className="text-lg shrink-0" />
              {!isCollapsed && <span>Returns &amp; Reverse Logistics</span>}
            </a>
          </div>
        </div>
      </nav>

      {!isCollapsed && (
        <div className="mt-auto rounded-xl bg-secondary p-4">
          <p className="text-xs text-secondary-foreground font-semibold">PLANNING WINDOW</p>
          <p className="font-heading text-lg font-bold text-secondary-foreground mt-1">Closes in 2h 18m</p>
          <button className="mt-3 text-sm font-semibold text-primary flex items-center gap-1 hover:underline">
            View capacity <Icon icon="lucide:arrow-right" className="text-base" />
          </button>
        </div>
      )}
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({
  globalSearchQuery,
  onGlobalSearchChange,
  isProfileDropdownOpen,
  onToggleProfileDropdown,
}) => {
  return (
    <header className="h-20 px-8 border-b border-border bg-card flex items-center gap-6 relative z-10">
      <div className="text-sm text-muted-foreground flex items-center gap-2">
        <span>Operations</span>
        <span className="text-border">/</span>
        <span className="text-foreground font-medium">Orders &amp; Shipments</span>
      </div>

      <div className="ml-auto w-80 h-11 rounded-lg border border-input px-3 flex items-center gap-2 text-muted-foreground focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
        <Icon icon="lucide:search" className="text-lg shrink-0" />
        <Input
          type="text"
          placeholder="Search shipments, orders, customers…"
          value={globalSearchQuery}
          onChange={onGlobalSearchChange}
          className="w-full bg-transparent border-none outline-none text-sm text-foreground placeholder:text-muted-foreground"
        />
      </div>

      <button className="h-11 w-11 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors">
        <Icon icon="lucide:circle-help" className="text-xl" />
      </button>

      <button className="h-11 w-11 rounded-lg border border-border flex items-center justify-center text-muted-foreground relative hover:bg-muted transition-colors">
        <Icon icon="lucide:bell" className="text-xl" />
        <span className="absolute top-2 right-2 h-2 w-2 bg-destructive rounded-full"></span>
      </button>

      <div className="relative">
        <button 
          onClick={onToggleProfileDropdown}
          className="h-11 px-3 rounded-lg border border-border flex items-center gap-2 hover:bg-muted transition-colors"
        >
          <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Ada Okafor" className="h-7 w-7 rounded-full object-cover" />
          <div className="text-left hidden md:block">
            <p className="text-xs font-semibold text-foreground">Ada Okafor</p>
            <p className="text-xs text-muted-foreground">Logistics Manager</p>
          </div>
          <Icon icon="lucide:chevron-down" className="text-muted-foreground" />
        </button>

        {isProfileDropdownOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg py-1 text-sm text-foreground z-50">
            <a href="#" className="block px-4 py-2 hover:bg-muted">My Profile</a>
            <a href="#" className="block px-4 py-2 hover:bg-muted">Settings</a>
            <hr className="border-border my-1" />
            <a href="#" className="block px-4 py-2 text-destructive hover:bg-muted">Sign Out</a>
          </div>
        )}
      </div>
    </header>
  );
};

const ShipmentTabs: React.FC<ShipmentTabsProps> = ({ activeTab, onTabChange, counts }) => {
  const tabs = [
    { id: 'all', label: 'All shipments', count: counts.all },
    { id: 'awaiting_planning', label: 'Awaiting planning', count: counts.awaiting_planning },
    { id: 'awaiting_pickup', label: 'Awaiting pickup', count: counts.awaiting_pickup },
    { id: 'ready_for_dispatch', label: 'Ready for dispatch', count: counts.ready_for_dispatch },
    { id: 'in_transit', label: 'In transit', count: counts.in_transit },
    { id: 'delivered', label: 'Delivered', count: counts.delivered },
    { id: 'failed', label: 'Failed', count: counts.failed },
    { id: 'cancelled', label: 'Cancelled', count: counts.cancelled },
  ];

  return (
    <div className="px-6 pt-5 border-b border-border bg-card">
      <div className="flex items-center gap-6 overflow-x-auto text-sm whitespace-nowrap scrollbar-none">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`pb-4 border-b-2 transition-all font-medium flex items-center gap-1.5 ${
                isActive 
                  ? 'border-primary text-primary font-semibold' 
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab.label}
              <Badge className={`rounded-full px-2 py-0.5 text-xs ${
                isActive ? 'bg-secondary text-secondary-foreground font-semibold' : 'bg-muted text-muted-foreground'
              }`}>
                {tab.count}
              </Badge>
            </button>
          );
        })}
      </div>
    </div>
  );
};

const ShipmentFilters: React.FC<ShipmentFiltersProps> = ({
  tableSearchQuery,
  onTableSearchChange,
  selectedSeller,
  onSellerChange,
  selectedZone,
  onZoneChange,
  selectedPriority,
  onPriorityChange,
  activeQuickFilters,
  onQuickFilterToggle,
  dateRange,
  onDateRangeChange,
}) => {
  const [isSellerOpen, setIsSellerOpen] = useState(false);
  const [isZoneOpen, setIsZoneOpen] = useState(false);
  const [isPriorityOpen, setIsPriorityOpen] = useState(false);

  const sellers = ['All Sellers', 'Seller A', 'Seller B', 'Seller C'];
  const zones = ['All Zones', 'Lekki', 'Yaba', 'Ajah', 'Surulere', 'Maryland', 'Ikeja', 'Victoria Island', 'Ikoyi', 'Apapa'];
  const priorities = ['All Priorities', 'High', 'Normal'];

  return (
    <div className="p-5 border-b border-border bg-card">
      <div className="flex flex-col lg:flex-row gap-3">
        <div className="h-11 flex-1 rounded-lg border border-input px-3 flex items-center gap-2 text-muted-foreground focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
          <Icon icon="lucide:search" className="text-lg shrink-0" />
          <Input
            type="text"
            placeholder="Search shipment ID, parent order, customer or phone"
            value={tableSearchQuery}
            onChange={onTableSearchChange}
            className="w-full bg-transparent border-none outline-none text-sm text-foreground placeholder:text-muted-foreground"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {/* Date Range Selector */}
          <button 
            onClick={() => {
              const start = prompt("Enter start date (YYYY-MM-DD):", dateRange.start);
              if (start === null) return;
              const end = prompt("Enter end date (YYYY-MM-DD):", dateRange.end);
              if (end === null) return;
              const validDate = (value: string) => /^\d{4}-\d{2}-\d{2}$/.test(value) && isValid(parseISO(value));
              if (!validDate(start) || !validDate(end) || start > end) {
                alert('Enter valid dates in YYYY-MM-DD format with the start on or before the end.');
                return;
              }
              onDateRangeChange({ start, end });
            }}
            className="h-11 px-3 rounded-lg border border-border text-sm flex items-center gap-2 hover:bg-muted transition-colors text-foreground"
          >
            {dateRange.start} – {dateRange.end} <Icon icon="lucide:calendar" className="text-lg text-muted-foreground" />
          </button>

          {/* Seller Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setIsSellerOpen(!isSellerOpen)}
              className="h-11 px-3 rounded-lg border border-border text-sm flex items-center gap-2 hover:bg-muted transition-colors text-foreground"
            >
              {selectedSeller || 'Seller'} <Icon icon="lucide:chevron-down" className="text-lg text-muted-foreground" />
            </button>
            {isSellerOpen && (
              <div className="absolute left-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg py-1 text-sm text-foreground z-20">
                {sellers.map((seller) => (
                  <button
                    key={seller}
                    onClick={() => {
                      onSellerChange(seller === 'All Sellers' ? null : seller);
                      setIsSellerOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-muted"
                  >
                    {seller}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Zone Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setIsZoneOpen(!isZoneOpen)}
              className="h-11 px-3 rounded-lg border border-border text-sm flex items-center gap-2 hover:bg-muted transition-colors text-foreground"
            >
              {selectedZone || 'Zone'} <Icon icon="lucide:chevron-down" className="text-lg text-muted-foreground" />
            </button>
            {isZoneOpen && (
              <div className="absolute left-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg py-1 text-sm text-foreground z-20">
                {zones.map((zone) => (
                  <button
                    key={zone}
                    onClick={() => {
                      onZoneChange(zone === 'All Zones' ? null : zone);
                      setIsZoneOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-muted"
                  >
                    {zone}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Priority Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setIsPriorityOpen(!isPriorityOpen)}
              className="h-11 px-3 rounded-lg border border-border text-sm flex items-center gap-2 hover:bg-muted transition-colors text-foreground"
            >
              {selectedPriority || 'Priority'} <Icon icon="lucide:chevron-down" className="text-lg text-muted-foreground" />
            </button>
            {isPriorityOpen && (
              <div className="absolute left-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg py-1 text-sm text-foreground z-20">
                {priorities.map((priority) => (
                  <button
                    key={priority}
                    onClick={() => {
                      onPriorityChange(priority === 'All Priorities' ? null : priority);
                      setIsPriorityOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-muted"
                  >
                    {priority}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button className="h-11 px-3 rounded-lg border border-border text-sm flex items-center gap-2 hover:bg-muted transition-colors text-foreground">
            <Icon icon="lucide:filter" className="text-lg text-muted-foreground" /> Status
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3 flex-wrap">
        <span className="text-xs text-muted-foreground">Quick filters:</span>
        {[
          { id: 'high_priority', label: 'High priority' },
          { id: 'multi_seller', label: 'Multi-seller' },
          { id: 'unassigned_driver', label: 'Unassigned driver' },
          { id: 'pickup_overdue', label: 'Pickup overdue' },
        ].map((filter) => {
          const isActive = activeQuickFilters.includes(filter.id);
          return (
            <button
              key={filter.id}
              onClick={() => onQuickFilterToggle(filter.id)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                isActive 
                  ? 'bg-secondary text-secondary-foreground' 
                  : 'bg-muted text-muted-foreground hover:bg-border'
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

const BulkActionBanner: React.FC<BulkActionBannerProps> = ({
  selectedCount,
  onBulkPlan,
  onClearSelection,
}) => {
  if (selectedCount === 0) return null;

  return (
    <div className="mx-5 mt-5 rounded-lg bg-secondary px-4 py-3 flex items-center gap-3 animate-fade-in">
      <Input 
        type="checkbox" 
        checked={true} 
        readOnly 
        className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" 
      />
      <p className="text-sm text-secondary-foreground">
        <span className="font-semibold">{selectedCount} shipments selected.</span> All are eligible for the Lekki afternoon consolidation wave.
      </p>
      <div className="ml-auto flex gap-2">
        <button 
          onClick={onBulkPlan}
          className="h-9 rounded-lg bg-primary text-primary-foreground px-3 text-sm font-semibold hover:bg-primary/90 transition-colors"
        >
          Bulk plan
        </button>
        <button 
          onClick={onClearSelection}
          className="h-9 rounded-lg border border-border bg-card px-3 text-sm font-semibold hover:bg-muted transition-colors text-foreground"
        >
          Clear
        </button>
      </div>
    </div>
  );
};

const ShipmentRow: React.FC<ShipmentRowProps> = ({ shipment, isSelected, onSelect }) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'In transit':
        return <span className="mt-1 inline-block rounded-full bg-secondary text-secondary-foreground px-2 py-1 font-semibold">In transit</span>;
      case 'Awaiting pickup':
        return <span className="mt-1 inline-block rounded-full bg-accent text-accent-foreground px-2 py-1 font-semibold">Awaiting pickup</span>;
      case 'Delayed':
        return <span className="mt-1 inline-block rounded-full bg-destructive text-destructive-foreground px-2 py-1 font-semibold">Delayed</span>;
      case 'Ready for dispatch':
        return <span className="mt-1 inline-block rounded-full bg-secondary text-secondary-foreground px-2 py-1 font-semibold">Ready for dispatch</span>;
      case 'Awaiting planning':
        return <span className="mt-1 inline-block rounded-full bg-muted text-muted-foreground px-2 py-1 font-semibold">Awaiting planning</span>;
      default:
        return <span className="mt-1 inline-block rounded-full bg-muted text-muted-foreground px-2 py-1 font-semibold">{status}</span>;
    }
  };

  return (
    <div className="grid grid-cols-12 gap-3 items-center px-5 py-4 text-xs border-t border-border hover:bg-muted/50 transition-colors">
      <span>
        <Input 
          type="checkbox" 
          checked={isSelected}
          onChange={() => onSelect(shipment.id)}
          className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" 
        />
      </span>
      <div>
        <a href="#" className="font-semibold text-primary hover:underline">{shipment.id}</a>
        <p className="mt-1 text-muted-foreground">{shipment.orderId}</p>
        <p className="text-muted-foreground">{shipment.date}</p>
      </div>
      <div>
        <p className="font-medium text-foreground">{shipment.customerName}</p>
        <p className="mt-1 text-muted-foreground">{shipment.customerLocation}</p>
      </div>
      <span className="text-foreground">{shipment.sellersCount}</span>
      <span className="text-foreground">{shipment.itemsCount}</span>
      <span className="text-foreground">{shipment.packedWeight}</span>
      <span className="text-foreground">{shipment.volume}</span>
      <span className="text-foreground">{shipment.destination}</span>
      <span className="text-foreground">{shipment.method}</span>
      <span className="text-foreground">{shipment.driver}</span>
      <div>
        <p className="text-foreground">{shipment.eta}</p>
        {getStatusBadge(shipment.status)}
      </div>
      <div className="text-right">
        <button 
          onClick={() => alert(`Opening shipment details for ${shipment.id}`)}
          className="text-primary font-semibold hover:underline"
        >
          Open
        </button>
      </div>
    </div>
  );
};

const ShipmentTable: React.FC<ShipmentTableProps> = ({
  shipments,
  selectedShipmentIds,
  onSelectShipment,
  onSelectAllShipments,
}) => {
  const allSelected = shipments.length > 0 && shipments.every(s => selectedShipmentIds.includes(s.id));

  return (
    <div className="mt-5 overflow-x-auto border-t border-border">
      <div className="min-w-[1000px]">
        <div className="grid grid-cols-12 gap-3 bg-muted px-5 py-3 text-xs font-semibold text-muted-foreground">
          <span>
            <Input 
              type="checkbox" 
              checked={allSelected}
              onChange={(e) => onSelectAllShipments(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" 
            />
          </span>
          <span>SHIPMENT / ORDER</span>
          <span>CUSTOMER</span>
          <span>SELLERS</span>
          <span>ITEMS</span>
          <span>PACKED WT.</span>
          <span>VOLUME</span>
          <span>DESTINATION</span>
          <span>METHOD</span>
          <span>DRIVER</span>
          <span>ETA / STATUS</span>
          <span className="text-right">ACTIONS</span>
        </div>

        {shipments.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">
            No shipments found matching the criteria.
          </div>
        ) : (
          shipments.map((shipment) => (
            <ShipmentRow
              key={shipment.id}
              shipment={shipment}
              isSelected={selectedShipmentIds.includes(shipment.id)}
              onSelect={onSelectShipment}
            />
          ))
        )}
      </div>
    </div>
  );
};

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
}) => {
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="p-5 border-t border-border flex items-center justify-between bg-card">
      <p className="text-sm text-muted-foreground">
        Showing {totalItems === 0 ? 0 : startItem}–{endItem} of {totalItems} shipments
      </p>
      <div className="flex gap-2">
        <button 
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="h-9 px-3 rounded-lg border border-border text-sm font-semibold hover:bg-muted disabled:opacity-50 disabled:hover:bg-transparent transition-colors text-foreground"
        >
          Previous
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`h-9 w-9 rounded-lg text-sm font-semibold transition-colors ${
              currentPage === page 
                ? 'bg-primary text-primary-foreground' 
                : 'border border-border hover:bg-muted text-foreground'
            }`}
          >
            {page}
          </button>
        ))}
        <button 
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="h-9 px-3 rounded-lg border border-border text-sm font-semibold hover:bg-muted disabled:opacity-50 disabled:hover:bg-transparent transition-colors text-foreground"
        >
          Next
        </button>
      </div>
    </div>
  );
};

const StatusCards: React.FC<StatusCardsProps> = ({ onRetrySync, isSyncing }) => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
      <div className="rounded-xl border border-border bg-card p-5 flex flex-col justify-between">
        <div>
          <div className="h-9 w-9 rounded-lg bg-muted flex items-center justify-center">
            <Icon icon="lucide:loader" className="text-primary text-lg animate-spin" />
          </div>
          <h2 className="mt-4 text-lg font-heading font-semibold text-foreground">Loading state</h2>
          <p className="mt-1 text-sm text-muted-foreground">Refreshing carrier scans and pickup readiness.</p>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-5 flex flex-col justify-between">
        <div>
          <div className="h-9 w-9 rounded-lg bg-accent flex items-center justify-center">
            <Icon icon="lucide:circle-alert" className="text-destructive text-lg" />
          </div>
          <h2 className="mt-4 text-lg font-heading font-semibold text-foreground">Sync issue</h2>
          <p className="mt-1 text-sm text-muted-foreground">Driver assignment data is delayed for 3 shipments.</p>
        </div>
        <button 
          onClick={onRetrySync}
          disabled={isSyncing}
          className="mt-4 text-sm font-semibold text-primary hover:underline self-start flex items-center gap-1"
        >
          {isSyncing ? 'Syncing...' : 'Retry sync'}
        </button>
      </div>

      <div className="rounded-xl border border-border bg-card p-5 flex flex-col justify-between">
        <div>
          <div className="h-9 w-9 rounded-lg bg-secondary flex items-center justify-center">
            <Icon icon="lucide:lock" className="text-primary text-lg" />
          </div>
          <h2 className="mt-4 text-lg font-heading font-semibold text-foreground">Restricted actions</h2>
          <p className="mt-1 text-sm text-muted-foreground">Only route planners can confirm a bulk route release.</p>
        </div>
      </div>
    </section>
  );
};

// --- MAIN COMPONENT ---

const OrdersShipments: React.FC = () => {
  // State Variables
  const [activeTab, setActiveTab] = useState<string>('all');
  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>('');
  const [tableSearchQuery, setTableSearchQuery] = useState<string>('');
  const [selectedShipmentIds, setSelectedShipmentIds] = useState<string[]>([]);
  const [dateRange, setDateRange] = useState<{ start: string; end: string }>({ start: '2024-11-18', end: '2024-11-24' });
  const [selectedSeller, setSelectedSeller] = useState<string | null>(null);
  const [selectedZone, setSelectedZone] = useState<string | null>(null);
  const [selectedPriority, setSelectedPriority] = useState<string | null>(null);
  const [activeQuickFilters, setActiveQuickFilters] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState<boolean>(false);

  // Simulated Async States
  const [isPlanning, setIsPlanning] = useState<boolean>(false);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);

  const itemsPerPage = 5;

  // Event Handlers
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  const handleGlobalSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setGlobalSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleTableSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTableSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleSelectShipment = (id: string) => {
    setSelectedShipmentIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectAllShipments = (checked: boolean) => {
    if (checked) {
      const currentPageIds = paginatedShipments.map((s) => s.id);
      setSelectedShipmentIds((prev) => Array.from(new Set([...prev, ...currentPageIds])));
    } else {
      const currentPageIds = paginatedShipments.map((s) => s.id);
      setSelectedShipmentIds((prev) => prev.filter((id) => !currentPageIds.includes(id)));
    }
  };

  const handleBulkPlan = () => {
    setIsPlanning(true);
    setTimeout(() => {
      alert(`Successfully planned ${selectedShipmentIds.length} shipments!`);
      setSelectedShipmentIds([]);
      setIsPlanning(false);
    }, 1200);
  };

  const handleClearSelection = () => {
    setSelectedShipmentIds([]);
  };

  const handleQuickFilterToggle = (filter: string) => {
    setActiveQuickFilters((prev) =>
      prev.includes(filter) ? prev.filter((f) => f !== filter) : [...prev, filter]
    );
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleExport = () => {
    alert('Exporting shipment data to CSV...');
  };

  const handlePlanEligible = () => {
    setIsPlanning(true);
    setTimeout(() => {
      alert('Planning workflow triggered for all eligible shipments.');
      setIsPlanning(false);
    }, 1500);
  };

  const handleRetrySync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      alert('Driver assignment data successfully synchronized.');
      setIsSyncing(false);
    }, 1500);
  };

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const toggleProfileDropdown = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  // Filter Logic
  const datedShipments = MOCK_SHIPMENTS.filter((shipment) =>
    shipment.date >= dateRange.start && shipment.date <= dateRange.end
  );
  const filteredShipments = datedShipments.filter((shipment) => {
    // Tab Filter
    if (activeTab !== 'all') {
      const tabStatusMap: Record<string, string> = {
        awaiting_planning: 'Awaiting planning',
        awaiting_pickup: 'Awaiting pickup',
        ready_for_dispatch: 'Ready for dispatch',
        in_transit: 'In transit',
        delivered: 'Delivered',
        failed: 'Failed',
        cancelled: 'Cancelled',
      };
      if (shipment.status !== tabStatusMap[activeTab]) return false;
    }

    // Global Search Filter
    if (globalSearchQuery) {
      const query = globalSearchQuery.toLowerCase();
      const matchesGlobal =
        shipment.id.toLowerCase().includes(query) ||
        shipment.orderId.toLowerCase().includes(query) ||
        shipment.customerName.toLowerCase().includes(query) ||
        shipment.customerLocation.toLowerCase().includes(query);
      if (!matchesGlobal) return false;
    }

    // Table Search Filter
    if (tableSearchQuery) {
      const query = tableSearchQuery.toLowerCase();
      const matchesTable =
        shipment.id.toLowerCase().includes(query) ||
        shipment.orderId.toLowerCase().includes(query) ||
        shipment.customerName.toLowerCase().includes(query) ||
        shipment.customerLocation.toLowerCase().includes(query);
      if (!matchesTable) return false;
    }

    // Dropdown Filters
    if (selectedSeller && !shipment.customerName.includes(selectedSeller)) {
      // Mocking seller filter matching customer name for demo purposes
      return false;
    }
    if (selectedZone && shipment.destination !== selectedZone) {
      return false;
    }
    if (selectedPriority && shipment.priority !== selectedPriority) {
      return false;
    }

    // Quick Filters
    if (activeQuickFilters.includes('high_priority') && shipment.priority !== 'High') {
      return false;
    }
    if (activeQuickFilters.includes('multi_seller') && !shipment.multiSeller) {
      return false;
    }
    if (activeQuickFilters.includes('unassigned_driver') && shipment.driver !== 'Unassigned') {
      return false;
    }
    if (activeQuickFilters.includes('pickup_overdue') && !shipment.pickupOverdue) {
      return false;
    }

    return true;
  });

  // Tab Counts
  const getTabCounts = () => {
    const counts: Record<string, number> = {
      all: datedShipments.length,
      awaiting_planning: 0,
      awaiting_pickup: 0,
      ready_for_dispatch: 0,
      in_transit: 0,
      delivered: 0,
      failed: 0,
      cancelled: 0,
    };

    datedShipments.forEach((s) => {
      if (s.status === 'Awaiting planning') counts.awaiting_planning++;
      if (s.status === 'Awaiting pickup') counts.awaiting_pickup++;
      if (s.status === 'Ready for dispatch') counts.ready_for_dispatch++;
      if (s.status === 'In transit') counts.in_transit++;
      if (s.status === 'Delivered') counts.delivered++;
      if (s.status === 'Failed') counts.failed++;
      if (s.status === 'Cancelled') counts.cancelled++;
    });

    return counts;
  };

  // Pagination Logic
  const totalItems = filteredShipments.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const paginatedShipments = filteredShipments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative text-foreground">
      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar isCollapsed={isSidebarCollapsed} onToggle={toggleSidebar} />

        {/* Main Content Area */}
        <main className="flex-1 overflow-hidden flex flex-col">
          {/* Header */}
          <Header
            globalSearchQuery={globalSearchQuery}
            onGlobalSearchChange={handleGlobalSearchChange}
            isProfileDropdownOpen={isProfileDropdownOpen}
            onToggleProfileDropdown={toggleProfileDropdown}
          />

          {/* Content Body */}
          <div className="p-8 max-w-[1440px] w-full mx-auto overflow-y-auto flex-1">
            {/* Page Title & Actions */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
              <div>
                <p className="text-sm text-primary font-semibold">FULFILMENT CONTROL</p>
                <h1 className="mt-1 text-2xl font-heading font-bold text-balance">Orders &amp; Shipments</h1>
                <p className="mt-2 text-sm text-muted-foreground">
                  Plan, collect and deliver multi-vendor customer orders across Lagos.
                </p>
              </div>
              <div className="flex gap-3">
                <button 
                  onClick={handleExport}
                  className="min-h-11 px-4 rounded-lg border border-border text-sm font-semibold flex items-center gap-2 hover:bg-muted transition-colors text-foreground"
                >
                  <Icon icon="lucide:download" className="text-lg" />
                  Export
                </button>
                <button 
                  onClick={handlePlanEligible}
                  disabled={isPlanning}
                  className="min-h-11 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-semibold shadow-md flex items-center gap-2 hover:bg-primary/90 transition-colors disabled:opacity-50"
                >
                  <Icon icon="lucide:route" className="text-lg" />
                  {isPlanning ? 'Planning...' : 'Plan eligible shipments'}
                </button>
              </div>
            </div>

            {/* Main Table Section */}
            <section className="rounded-xl border border-border bg-card overflow-hidden shadow-sm">
              {/* Tabs */}
              <ShipmentTabs
                activeTab={activeTab}
                onTabChange={handleTabChange}
                counts={getTabCounts()}
              />

              {/* Filters */}
              <ShipmentFilters
                tableSearchQuery={tableSearchQuery}
                onTableSearchChange={handleTableSearchChange}
                selectedSeller={selectedSeller}
                onSellerChange={setSelectedSeller}
                selectedZone={selectedZone}
                onZoneChange={setSelectedZone}
                selectedPriority={selectedPriority}
                onPriorityChange={setSelectedPriority}
                activeQuickFilters={activeQuickFilters}
                onQuickFilterToggle={handleQuickFilterToggle}
                dateRange={dateRange}
                onDateRangeChange={(range) => {
                  setDateRange(range);
                  setCurrentPage(1);
                  setSelectedShipmentIds([]);
                }}
              />

              {/* Bulk Action Banner */}
              <BulkActionBanner
                selectedCount={selectedShipmentIds.length}
                onBulkPlan={handleBulkPlan}
                onClearSelection={handleClearSelection}
              />

              {/* Table */}
              <ShipmentTable
                shipments={paginatedShipments}
                selectedShipmentIds={selectedShipmentIds}
                onSelectShipment={handleSelectShipment}
                onSelectAllShipments={handleSelectAllShipments}
              />

              {/* Pagination */}
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalItems={totalItems}
                itemsPerPage={itemsPerPage}
                onPageChange={handlePageChange}
              />
            </section>

            {/* Status Cards */}
            <StatusCards onRetrySync={handleRetrySync} isSyncing={isSyncing} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default OrdersShipments;