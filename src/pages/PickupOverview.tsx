import { NotificationRegion } from '../components/ui';
import { Input } from '../components/ui';
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Icon } from '@iconify/react';
import { lagosToday, matchesSampleDay, type SampleDay } from '../operatingDate';

// ==========================================
// TYPES & INTERFACES
// ==========================================

interface PickupRequest {
  id: string;
  seller: string;
  address: string;
  orders: string;
  packages: number;
  weight: string;
  readiness: 'Ready' | 'Partial ready' | 'Weight review' | 'Pending';
  scheduledTime: string;
  driver: string;
  driverStatus: string;
  zone: string;
  status: 'Ready' | 'Scheduled' | 'Partial' | 'Exceptions';
  priority: 'High' | 'Standard';
  date: SampleDay;
}

interface SidebarProps {
  activeTab: string;
  onTabClick: (tab: string) => void;
}

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  onNotificationClick: () => void;
}

interface StatCardProps {
  icon: string;
  title: string;
  value: string;
  subtext: string;
  trend: string;
  trendColorClass?: string;
  isPrimary?: boolean;
}

interface StatsGridProps {
  stats: {
    queue: number;
    ready: number;
    today: number;
    collected: number;
    attention: number;
    failed: number;
  };
}

interface QueueFiltersProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  selectedDate: string;
  onDateChange: (val: string) => void;
  selectedZone: string;
  onZoneChange: (val: string) => void;
  selectedStatus: string;
  onStatusChange: (val: string) => void;
  selectedPriority: string;
  onPriorityChange: (val: string) => void;
  activeTab: string;
  onTabChange: (val: string) => void;
  counts: {
    all: number;
    ready: number;
    scheduled: number;
    partial: number;
    exceptions: number;
  };
}

interface PickupRowProps {
  pickup: PickupRequest;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onAction: (pickup: PickupRequest) => void;
}

interface PickupTableProps {
  pickups: PickupRequest[];
  selectedIds: string[];
  onSelectAll: (checked: boolean) => void;
  onSelectOne: (id: string) => void;
  onAction: (pickup: PickupRequest) => void;
}

interface PaginationProps {
  currentPage: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
}

// ==========================================
// MOCK DATA
// ==========================================

const INITIAL_PICKUPS: PickupRequest[] = [
  {
    id: 'PU-LAG-4052',
    seller: 'Okey Auto Parts',
    address: '12 Opebi Road, Ikeja',
    orders: 'SO-98421-A · 2 orders',
    packages: 6,
    weight: '52 kg',
    readiness: 'Ready',
    scheduledTime: '09:00–10:00',
    driver: 'Michael Eze',
    driverStatus: 'Van 12 · Scheduled',
    zone: 'Ikeja',
    status: 'Scheduled',
    priority: 'High',
    date: 'Today'
  },
  {
    id: 'PU-LAG-4059',
    seller: 'Rex Suspension Hub',
    address: '7 Diya Street, Gbagada',
    orders: 'SO-98421-B · 1 order',
    packages: 4,
    weight: '44 kg',
    readiness: 'Ready',
    scheduledTime: '10:15–11:00',
    driver: 'Michael Eze',
    driverStatus: 'Van 12 · En route',
    zone: 'Gbagada',
    status: 'Scheduled',
    priority: 'Standard',
    date: 'Today'
  },
  {
    id: 'PU-LAG-4064',
    seller: 'Yaba Battery & Filters',
    address: '31 Herbert Macaulay Way, Yaba',
    orders: 'SO-98421-C · 3 orders',
    packages: 8,
    weight: '30 kg',
    readiness: 'Partial ready',
    scheduledTime: '11:30–12:00',
    driver: 'Unassigned',
    driverStatus: '1 package pending count',
    zone: 'Yaba',
    status: 'Partial',
    priority: 'High',
    date: 'Today'
  },
  {
    id: 'PU-LAG-4068',
    seller: 'Ajah Engine Depot',
    address: '4 Ado Road, Ajah',
    orders: 'SO-98508-A · 1 order',
    packages: 1,
    weight: '146 kg',
    readiness: 'Weight review',
    scheduledTime: '14:00–15:00',
    driver: 'Kola Adeyemi',
    driverStatus: '1.5T van · Assigned',
    zone: 'Ajah',
    status: 'Exceptions',
    priority: 'Standard',
    date: 'Today'
  },
  {
    id: 'PU-LAG-4071',
    seller: 'Lekki Spares',
    address: '14 Admiralty Way, Lekki',
    orders: 'SO-98510-B · 4 orders',
    packages: 12,
    weight: '85 kg',
    readiness: 'Ready',
    scheduledTime: '15:30–16:30',
    driver: 'Unassigned',
    driverStatus: 'Pending assignment',
    zone: 'Lekki',
    status: 'Ready',
    priority: 'High',
    date: 'Today'
  },
  {
    id: 'PU-LAG-4075',
    seller: 'Surulere Radiators',
    address: '88 Adeniran Ogunsanya, Surulere',
    orders: 'SO-98512-C · 2 orders',
    packages: 5,
    weight: '40 kg',
    readiness: 'Pending',
    scheduledTime: '16:00–17:00',
    driver: 'Unassigned',
    driverStatus: 'Pending assignment',
    zone: 'Surulere',
    status: 'Exceptions',
    priority: 'Standard',
    date: 'Tomorrow'
  },
  {
    id: 'PU-LAG-4080',
    seller: 'Victoria Island Gears',
    address: '23 Adeola Odeku, VI',
    orders: 'SO-98515-D · 5 orders',
    packages: 15,
    weight: '110 kg',
    readiness: 'Ready',
    scheduledTime: '11:00–12:30',
    driver: 'Kola Adeyemi',
    driverStatus: '1.5T van · Scheduled',
    zone: 'VI',
    status: 'Scheduled',
    priority: 'High',
    date: 'Tomorrow'
  }
];

// ==========================================
// SUB-COMPONENTS
// ==========================================

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabClick }) => {
  const menuItems = [
    { name: 'Overview', icon: 'lucide:layout-dashboard', link: 'Logistics Overview' },
    { name: 'Orders & Shipments', icon: 'lucide:package', link: 'Orders & Shipments' },
    { name: 'Delivery Planning', icon: 'lucide:route', link: 'Delivery Planning Workspace' },
    { name: 'Pickup Management', icon: 'lucide:map-pin', link: 'Pickup Overview' },
    { name: 'Live Tracking', icon: 'lucide:activity', link: 'Live Tracking' },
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

      <nav className="space-y-5 text-sm flex-1">
        <div>
          <p className="px-3 mb-2 text-xs font-semibold text-muted-foreground tracking-wider">OPERATIONS</p>
          <div className="space-y-1">
            {menuItems.map((item) => {
              const isActive = activeTab === item.name;
              return (
                <button
                  key={item.name}
                  onClick={() => onTabClick(item.name)}
                  className={`w-full min-h-10 px-3 rounded-lg flex items-center gap-3 transition-colors text-left ${
                    isActive
                      ? 'bg-secondary text-secondary-foreground font-semibold'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <Icon icon={item.icon} className="text-lg shrink-0" />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="px-3 mb-2 text-xs font-semibold text-muted-foreground tracking-wider">RESOURCES</p>
          <div className="space-y-1">
            <button className="w-full min-h-10 px-3 rounded-lg flex items-center gap-3 text-muted-foreground hover:bg-muted hover:text-foreground text-left">
              <Icon icon="lucide:truck" className="text-lg shrink-0" />
              <span>Fleet Management</span>
            </button>
            <button className="w-full min-h-10 px-3 rounded-lg flex items-center gap-3 text-muted-foreground hover:bg-muted hover:text-foreground text-left">
              <Icon icon="lucide:scale" className="text-lg shrink-0" />
              <span>Weight &amp; Dimensions</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="mt-auto rounded-xl bg-secondary p-4">
        <p className="text-xs font-semibold text-secondary-foreground">PICKUP CONTROL</p>
        <p className="mt-1 text-lg font-heading font-bold text-secondary-foreground">16 seller windows today</p>
        <p className="mt-1 text-xs text-muted-foreground">3 require dispatch review</p>
      </div>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({ searchQuery, onSearchChange, onNotificationClick }) => {
  return (
    <header className="h-20 border-b border-border bg-card px-7 flex items-center justify-between sticky top-0 z-10">
      <div className="text-sm text-muted-foreground flex items-center gap-2">
        <span>Operations</span>
        <span className="text-border">/</span>
        <span className="font-medium text-foreground">Pickup management</span>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative w-80">
          <Icon icon="lucide:search" className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-lg" />
          <Input
            type="text"
            placeholder="Search pickup, seller, order…"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full h-11 pl-10 pr-4 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
        </div>

        <button
          onClick={onNotificationClick}
          className="h-11 w-11 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors relative"
        >
          <Icon icon="lucide:bell" className="text-xl text-foreground" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-destructive rounded-full"></span>
        </button>

        <div className="flex items-center gap-3 pl-2 border-l border-border">
          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt="Ada Okafor"
            className="h-9 w-9 rounded-full object-cover border border-border"
          />
          <div className="hidden md:block">
            <p className="text-xs font-semibold text-foreground">Ada Okafor</p>
            <p className="text-xs text-muted-foreground">Logistics Manager</p>
          </div>
        </div>
      </div>
    </header>
  );
};

const StatCard: React.FC<StatCardProps> = ({
  icon,
  title,
  value,
  subtext,
  trend,
  trendColorClass = 'text-primary',
  isPrimary = false,
}) => {
  if (isPrimary) {
    return (
      <div className="rounded-xl bg-primary text-primary-foreground p-4 shadow-md flex flex-col justify-between h-full">
        <div className="flex justify-between items-start">
          <Icon icon={icon} className="text-xl" />
          <span className="text-xs opacity-80">{title}</span>
        </div>
        <div>
          <p className="mt-4 text-2xl font-heading font-bold">{value}</p>
          <p className="mt-1 text-xs opacity-80">{subtext}</p>
          <p className="mt-2 text-xs opacity-90 font-semibold">{trend}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card p-4 flex flex-col justify-between h-full">
      <div className="flex justify-between items-start">
        <Icon icon={icon} className={`text-xl ${trendColorClass}`} />
        <span className="text-xs text-muted-foreground">{title}</span>
      </div>
      <div>
        <p className="mt-4 text-2xl font-heading font-bold text-foreground">{value}</p>
        <p className="mt-1 text-xs text-muted-foreground">{subtext}</p>
        <p className={`mt-2 text-xs font-semibold ${trendColorClass}`}>{trend}</p>
      </div>
    </div>
  );
};

const StatsGrid: React.FC<StatsGridProps> = ({ stats }) => {
  return (
    <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      <StatCard
        icon="lucide:inbox"
        title="Queue"
        value={stats.queue.toString()}
        subtext="Pending pickups"
        trend="+9 since yesterday"
        trendColorClass="text-primary"
      />
      <StatCard
        icon="lucide:circle-check"
        title="Ready"
        value={stats.ready.toString()}
        subtext="Ready for collection"
        trend="12 within next 2 hrs"
        trendColorClass="text-tertiary"
      />
      <StatCard
        icon="lucide:calendar"
        title="Today"
        value={stats.today.toString()}
        subtext="Scheduled pickups"
        trend="78% driver assigned"
        trendColorClass="text-primary"
      />
      <StatCard
        icon="lucide:package-check"
        title="18 Nov"
        value={stats.collected.toString()}
        subtext="Collected today"
        trend="+4 vs Tuesday"
        trendColorClass="text-tertiary"
      />
      <StatCard
        icon="lucide:clock"
        title="Attention"
        value={stats.attention.toString()}
        subtext="Overdue pickups"
        trend="2 need reschedule"
        trendColorClass="text-destructive"
      />
      <StatCard
        icon="lucide:circle-x"
        title="Today"
        value={stats.failed.toString()}
        subtext="Failed pickups"
        trend="Seller unavailable or refused"
        isPrimary
      />
    </section>
  );
};

const QueueFilters: React.FC<QueueFiltersProps> = ({
  searchQuery,
  onSearchChange,
  selectedDate,
  onDateChange,
  selectedZone,
  onZoneChange,
  selectedStatus,
  onStatusChange,
  selectedPriority,
  onPriorityChange,
  activeTab,
  onTabChange,
  counts,
}) => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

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

  const dateOptions = ['Today', 'Tomorrow', 'This Week'];
  const zoneOptions = ['All zones', 'Ikeja', 'Gbagada', 'Yaba', 'Ajah', 'Lekki', 'Surulere', 'VI'];
  const statusOptions = ['Any status', 'Ready', 'Scheduled', 'Partial', 'Exceptions'];
  const priorityOptions = ['Priority', 'High', 'Standard'];

  return (
    <div className="p-5 border-b border-border" ref={dropdownRef}>
      <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
        {/* Search Input */}
        <div className="col-span-1 md:col-span-2 relative">
          <Icon icon="lucide:search" className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Find pickup or seller"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full h-10 pl-10 pr-4 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
        </div>

        {/* Date Filter */}
        <div className="relative">
          <button
            onClick={() => toggleDropdown('date')}
            className="w-full h-10 rounded-lg border border-input px-3 text-sm text-left flex justify-between items-center bg-background hover:bg-muted transition-colors"
          >
            <span className="truncate">{selectedDate}</span>
            <Icon icon="lucide:calendar" className="text-muted-foreground shrink-0 ml-1" />
          </button>
          {activeDropdown === 'date' && (
            <div className="absolute left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-lg z-20 py-1">
              {dateOptions.map((opt) => (
                <button
                  key={opt}
                  onClick={() => {
                    onDateChange(opt);
                    setActiveDropdown(null);
                  }}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-muted transition-colors"
                >
                  {opt}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Zone Filter */}
        <div className="relative">
          <button
            onClick={() => toggleDropdown('zone')}
            className="w-full h-10 rounded-lg border border-input px-3 text-sm text-left flex justify-between items-center bg-background hover:bg-muted transition-colors"
          >
            <span className="truncate">{selectedZone}</span>
            <Icon icon="lucide:chevron-down" className="text-muted-foreground shrink-0 ml-1" />
          </button>
          {activeDropdown === 'zone' && (
            <div className="absolute left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-lg z-20 py-1 max-h-60 overflow-y-auto">
              {zoneOptions.map((opt) => (
                <button
                  key={opt}
                  onClick={() => {
                    onZoneChange(opt);
                    setActiveDropdown(null);
                  }}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-muted transition-colors"
                >
                  {opt}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Status Filter */}
        <div className="relative">
          <button
            onClick={() => toggleDropdown('status')}
            className="w-full h-10 rounded-lg border border-input px-3 text-sm text-left flex justify-between items-center bg-background hover:bg-muted transition-colors"
          >
            <span className="truncate">{selectedStatus}</span>
            <Icon icon="lucide:chevron-down" className="text-muted-foreground shrink-0 ml-1" />
          </button>
          {activeDropdown === 'status' && (
            <div className="absolute left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-lg z-20 py-1">
              {statusOptions.map((opt) => (
                <button
                  key={opt}
                  onClick={() => {
                    onStatusChange(opt);
                    setActiveDropdown(null);
                  }}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-muted transition-colors"
                >
                  {opt}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Priority Filter */}
        <div className="relative">
          <button
            onClick={() => toggleDropdown('priority')}
            className="w-full h-10 rounded-lg border border-input px-3 text-sm text-left flex justify-between items-center bg-background hover:bg-muted transition-colors"
          >
            <span className="truncate">{selectedPriority}</span>
            <Icon icon="lucide:funnel" className="text-muted-foreground shrink-0 ml-1" />
          </button>
          {activeDropdown === 'priority' && (
            <div className="absolute left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-lg z-20 py-1">
              {priorityOptions.map((opt) => (
                <button
                  key={opt}
                  onClick={() => {
                    onPriorityChange(opt);
                    setActiveDropdown(null);
                  }}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-muted transition-colors"
                >
                  {opt}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick Filter Tabs */}
      <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
        {[
          { label: 'All', count: counts.all },
          { label: 'Ready', count: counts.ready },
          { label: 'Scheduled', count: counts.scheduled },
          { label: 'Partial', count: counts.partial },
          { label: 'Exceptions', count: counts.exceptions },
        ].map((tab) => {
          const isActive = activeTab === tab.label;
          return (
            <button
              key={tab.label}
              onClick={() => onTabChange(tab.label)}
              className={`h-9 rounded-full px-4 text-xs font-semibold transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:bg-primary/10'
              }`}
            >
              {tab.label} {tab.count}
            </button>
          );
        })}
      </div>
    </div>
  );
};

const PickupRow: React.FC<PickupRowProps> = ({ pickup, isSelected, onSelect, onAction }) => {
  const getReadinessBadge = (readiness: string) => {
    switch (readiness) {
      case 'Ready':
        return <span className="rounded-full bg-tertiary text-tertiary-foreground px-2.5 py-1 font-semibold text-[10px]">Ready</span>;
      case 'Partial ready':
        return <span className="rounded-full bg-accent text-accent-foreground px-2.5 py-1 font-semibold text-[10px]">Partial ready</span>;
      case 'Weight review':
        return <span className="rounded-full bg-destructive/10 text-destructive px-2.5 py-1 font-semibold text-[10px]">Weight review</span>;
      default:
        return <span className="rounded-full bg-muted text-muted-foreground px-2.5 py-1 font-semibold text-[10px]">Pending</span>;
    }
  };

  const isUnassigned = pickup.driver === 'Unassigned';

  return (
    <div className="grid grid-cols-12 gap-3 items-center px-5 py-4 border-t border-border text-xs hover:bg-muted/30 transition-colors">
      <div className="col-span-2 flex gap-3 items-start">
        <Input
          type="checkbox"
          checked={isSelected}
          onChange={() => onSelect(pickup.id)}
          className="mt-1 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
        />
        <div>
          <p className="font-mono font-bold text-foreground">{pickup.id}</p>
          <p className="mt-1 font-semibold text-sm text-foreground">{pickup.seller}</p>
        </div>
      </div>

      <div className="col-span-2">
        <p className="text-foreground">{pickup.address}</p>
        <p className="mt-1 text-muted-foreground">{pickup.orders}</p>
      </div>

      <span className="text-foreground font-medium">{pickup.packages}</span>
      <span className="text-foreground font-medium">{pickup.weight}</span>
      <div>{getReadinessBadge(pickup.readiness)}</div>
      <span className="text-foreground font-medium">{pickup.date} · {pickup.scheduledTime}</span>

      <div className="col-span-2">
        <p className="font-semibold text-foreground">{pickup.driver}</p>
        <p className={`mt-1 ${isUnassigned ? 'text-destructive font-medium' : 'text-muted-foreground'}`}>
          {pickup.driverStatus}
        </p>
      </div>

      <div>
        <button
          onClick={() => onAction(pickup)}
          className="text-primary font-semibold hover:underline cursor-pointer"
        >
          {pickup.readiness === 'Partial ready' ? 'Review' : 'Open'}
        </button>
      </div>
    </div>
  );
};

const PickupTable: React.FC<PickupTableProps> = ({
  pickups,
  selectedIds,
  onSelectAll,
  onSelectOne,
  onAction,
}) => {
  const allVisibleSelected = pickups.length > 0 && pickups.every((p) => selectedIds.includes(p.id));

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[1000px]">
        {/* Table Header */}
        <div className="grid grid-cols-12 gap-3 bg-muted px-5 py-3 text-xs font-semibold text-muted-foreground border-b border-border">
          <div className="col-span-2 flex gap-3 items-center">
            <Input
              type="checkbox"
              checked={allVisibleSelected}
              onChange={(e) => onSelectAll(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
            />
            <span>PICKUP / SELLER</span>
          </div>
          <span className="col-span-2">ADDRESS / ORDERS</span>
          <span>PACKAGES</span>
          <span>WEIGHT</span>
          <span>READINESS</span>
          <span>SCHEDULED</span>
          <span className="col-span-2">DRIVER / STATUS</span>
          <span>ACTION</span>
        </div>

        {/* Table Body */}
        {pickups.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">
            No pickup requests match the selected filters.
          </div>
        ) : (
          pickups.map((pickup) => (
            <PickupRow
              key={pickup.id}
              pickup={pickup}
              isSelected={selectedIds.includes(pickup.id)}
              onSelect={onSelectOne}
              onAction={onAction}
            />
          ))
        )}
      </div>
    </div>
  );
};

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalItems,
  itemsPerPage,
  onPageChange,
}) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;

  return (
    <div className="p-4 border-t border-border flex items-center justify-between bg-card">
      <p className="text-sm text-muted-foreground">
        Showing {Math.min(itemsPerPage, totalItems)} of {totalItems} pickup requests
      </p>
      <div className="flex gap-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="h-9 px-3 rounded-lg border border-border text-xs font-semibold hover:bg-muted disabled:opacity-50 disabled:hover:bg-transparent transition-colors"
        >
          Previous
        </button>
        {Array.from({ length: totalPages }).map((_, idx) => {
          const pageNum = idx + 1;
          const isActive = currentPage === pageNum;
          return (
            <button
              key={pageNum}
              onClick={() => onPageChange(pageNum)}
              className={`h-9 px-3 rounded-lg text-xs font-semibold transition-colors ${
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'border border-border hover:bg-muted'
              }`}
            >
              {pageNum}
            </button>
          );
        })}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="h-9 px-3 rounded-lg border border-border text-xs font-semibold hover:bg-muted disabled:opacity-50 disabled:hover:bg-transparent transition-colors"
        >
          Next
        </button>
      </div>
    </div>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const PickupOverview: React.FC = () => {
  // State Variables
  const [activeSidebarTab, setActiveSidebarTab] = useState<string>('Pickup Management');
  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>('');
  const [queueSearchQuery, setQueueSearchQuery] = useState<string>('');
  const [selectedDateFilter, setSelectedDateFilter] = useState<string>('Today');
  const [selectedZoneFilter, setSelectedZoneFilter] = useState<string>('All zones');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('Any status');
  const [selectedPriorityFilter, setSelectedPriorityFilter] = useState<string>('Priority');
  const [activeQueueTab, setActiveQueueTab] = useState<string>('All');
  const [selectedPickupIds, setSelectedPickupIds] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);

  // UI Feedback States
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedPickupDetail, setSelectedPickupDetail] = useState<PickupRequest | null>(null);

  // Event Handlers
  const handleSidebarTabClick = (tab: string) => {
    setActiveSidebarTab(tab);
    showToast(`Navigated to ${tab}`);
  };

  const handleGlobalSearchChange = (val: string) => {
    setGlobalSearchQuery(val);
  };

  const handleQueueSearchChange = (val: string) => {
    setQueueSearchQuery(val);
    setCurrentPage(1);
  };

  const handleDateFilterClick = (val: string) => {
    setSelectedDateFilter(val);
    setSelectedPickupIds([]);
    setCurrentPage(1);
  };

  const handleZoneFilterClick = (val: string) => {
    setSelectedZoneFilter(val);
    setCurrentPage(1);
  };

  const handleStatusFilterClick = (val: string) => {
    setSelectedStatusFilter(val);
    setCurrentPage(1);
  };

  const handlePriorityFilterClick = (val: string) => {
    setSelectedPriorityFilter(val);
    setCurrentPage(1);
  };

  const handleQueueTabClick = (val: string) => {
    setActiveQueueTab(val);
    setCurrentPage(1);
  };

  const handleSelectPickup = (id: string) => {
    setSelectedPickupIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectAllPickups = (checked: boolean) => {
    if (checked) {
      const visibleIds = filteredPickups.map((p) => p.id);
      setSelectedPickupIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
    } else {
      const visibleIds = filteredPickups.map((p) => p.id);
      setSelectedPickupIds((prev) => prev.filter((id) => !visibleIds.includes(id)));
    }
  };

  const handleBulkAssign = () => {
    if (selectedPickupIds.length === 0) {
      showToast('Please select at least one pickup request to assign.');
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      showToast(`Successfully assigned ${selectedPickupIds.length} pickup requests to drivers.`);
      setSelectedPickupIds([]);
    }, 1200);
  };

  const handleExportQueue = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      showToast('Pickup queue exported successfully as CSV.');
    }, 1000);
  };

  const handleSchedulePickups = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      showToast('Opening pickup scheduling workspace...');
    }, 800);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const weekday = lagosToday().getDay();
  const datedPickups = useMemo(() =>
    INITIAL_PICKUPS.filter((pickup) => matchesSampleDay(pickup.date, selectedDateFilter, weekday)),
    [selectedDateFilter, weekday]
  );

  const filteredPickups = useMemo(() => {
    return datedPickups.filter((pickup) => {
      // Global Search
      if (globalSearchQuery) {
        const query = globalSearchQuery.toLowerCase();
        const matchesGlobal =
          pickup.id.toLowerCase().includes(query) ||
          pickup.seller.toLowerCase().includes(query) ||
          pickup.orders.toLowerCase().includes(query);
        if (!matchesGlobal) return false;
      }

      // Queue Search
      if (queueSearchQuery) {
        const query = queueSearchQuery.toLowerCase();
        const matchesQueue =
          pickup.id.toLowerCase().includes(query) ||
          pickup.seller.toLowerCase().includes(query);
        if (!matchesQueue) return false;
      }

      // Zone Filter
      if (selectedZoneFilter !== 'All zones' && pickup.zone !== selectedZoneFilter) {
        return false;
      }

      // Status Filter
      if (selectedStatusFilter !== 'Any status' && pickup.status !== selectedStatusFilter) {
        return false;
      }

      // Priority Filter
      if (selectedPriorityFilter !== 'Priority' && pickup.priority !== selectedPriorityFilter) {
        return false;
      }

      // Active Queue Tab (All, Ready, Scheduled, Partial, Exceptions)
      if (activeQueueTab !== 'All') {
        if (activeQueueTab === 'Ready' && pickup.status !== 'Ready') return false;
        if (activeQueueTab === 'Scheduled' && pickup.status !== 'Scheduled') return false;
        if (activeQueueTab === 'Partial' && pickup.status !== 'Partial') return false;
        if (activeQueueTab === 'Exceptions' && pickup.status !== 'Exceptions') return false;
      }

      return true;
    });
  }, [
    globalSearchQuery,
    queueSearchQuery,
    datedPickups,
    selectedZoneFilter,
    selectedStatusFilter,
    selectedPriorityFilter,
    activeQueueTab,
  ]);

  // Pagination Logic
  const itemsPerPage = 4;
  const paginatedPickups = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredPickups.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredPickups, currentPage]);

  // Dynamic Counts for Tabs
  const tabCounts = useMemo(() => {
    return {
      all: datedPickups.length,
      ready: datedPickups.filter((p) => p.status === 'Ready').length,
      scheduled: datedPickups.filter((p) => p.status === 'Scheduled').length,
      partial: datedPickups.filter((p) => p.status === 'Partial').length,
      exceptions: datedPickups.filter((p) => p.status === 'Exceptions').length,
    };
  }, [datedPickups]);

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative font-sans">
      {/* Toast Notification */}
      {toastMessage && (
        <NotificationRegion className="fixed bottom-5 right-5 bg-foreground text-background px-4 py-3 rounded-lg shadow-xl z-50 flex items-center gap-2 animate-bounce">
          <Icon icon="lucide:info" className="text-primary text-lg" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </NotificationRegion>
      )}

      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 bg-background/60 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <Icon icon="lucide:loader-2" className="text-primary text-4xl animate-spin" />
            <p className="text-sm font-semibold text-foreground">Processing request...</p>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {selectedPickupDetail && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setSelectedPickupDetail(null)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
            >
              <Icon icon="lucide:x" className="text-xl" />
            </button>
            <h3 className="text-lg font-heading font-bold text-foreground mb-4">Pickup Details</h3>
            <div className="space-y-3 text-sm">
              <div>
                <span className="text-muted-foreground block text-xs">Pickup ID</span>
                <span className="font-mono font-bold text-foreground">{selectedPickupDetail.id}</span>
              </div>
              <div>
                <span className="text-muted-foreground block text-xs">Seller</span>
                <span className="font-semibold text-foreground">{selectedPickupDetail.seller}</span>
              </div>
              <div>
                <span className="text-muted-foreground block text-xs">Address</span>
                <span className="text-foreground">{selectedPickupDetail.address}</span>
              </div>
              <div>
                <span className="text-muted-foreground block text-xs">Orders</span>
                <span className="text-foreground">{selectedPickupDetail.orders}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-muted-foreground block text-xs">Packages</span>
                  <span className="text-foreground font-medium">{selectedPickupDetail.packages}</span>
                </div>
                <div>
                  <span className="text-muted-foreground block text-xs">Weight</span>
                  <span className="text-foreground font-medium">{selectedPickupDetail.weight}</span>
                </div>
              </div>
              <div>
                <span className="text-muted-foreground block text-xs">Readiness</span>
                <span className="inline-block mt-1">{selectedPickupDetail.readiness}</span>
              </div>
              <div>
                <span className="text-muted-foreground block text-xs">Driver Assignment</span>
                <span className="text-foreground font-medium">{selectedPickupDetail.driver}</span>
                <span className="text-muted-foreground block text-xs mt-0.5">{selectedPickupDetail.driverStatus}</span>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setSelectedPickupDetail(null)}
                className="px-4 py-2 rounded-lg border border-border text-sm font-semibold hover:bg-muted"
              >
                Close
              </button>
              <button
                onClick={() => {
                  showToast(`Initiated dispatch review for ${selectedPickupDetail.id}`);
                  setSelectedPickupDetail(null);
                }}
                className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90"
              >
                Dispatch Review
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar activeTab={activeSidebarTab} onTabClick={handleSidebarTabClick} />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto h-screen">
          {/* Header */}
          <Header
            searchQuery={globalSearchQuery}
            onSearchChange={handleGlobalSearchChange}
            onNotificationClick={() => showToast('No new notifications')}
          />

          {/* Page Body */}
          <div className="p-7 max-w-[1600px] mx-auto space-y-6">
            {/* Page Title & Actions */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-primary tracking-wider">PICKUP MANAGEMENT / {selectedDateFilter.toUpperCase()}</p>
                <h1 className="mt-1 text-2xl font-heading font-bold text-foreground">Pickup Overview</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  Coordinate multi-seller collections across Lagos without losing pickup readiness or evidence context.
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleExportQueue}
                  className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold flex items-center gap-2 hover:bg-muted transition-colors"
                >
                  <Icon icon="lucide:download" className="text-lg" />
                  <span>Export queue</span>
                </button>
                <button
                  onClick={handleSchedulePickups}
                  className="min-h-11 rounded-lg bg-primary text-primary-foreground px-4 flex items-center gap-2 text-sm font-semibold shadow-md hover:opacity-90 transition-opacity"
                >
                  <Icon icon="lucide:calendar" className="text-lg" />
                  <span>Schedule pickups</span>
                </button>
              </div>
            </div>

            {/* Stats Grid */}
            <StatsGrid
              stats={{
                queue: 86,
                ready: 41,
                today: 29,
                collected: 17,
                attention: 6,
                failed: 3,
              }}
            />

            {/* Pickup Request Queue Section */}
            <section className="rounded-xl border border-border bg-card overflow-hidden shadow-sm">
              {/* Section Header & Filters */}
              <div className="p-5 border-b border-border flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-heading font-semibold text-foreground">Pickup request queue</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Readiness, assignment and collection status for seller collections.
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleBulkAssign}
                    className="h-10 px-4 rounded-lg border border-border text-sm font-semibold hover:bg-muted transition-colors"
                  >
                    Bulk assign
                  </button>
                  <button
                    onClick={handleExportQueue}
                    className="h-10 px-4 rounded-lg border border-border text-sm font-semibold hover:bg-muted transition-colors"
                  >
                    Export
                  </button>
                </div>
              </div>

              {/* Filters & Tabs */}
              <QueueFilters
                searchQuery={queueSearchQuery}
                onSearchChange={handleQueueSearchChange}
                selectedDate={selectedDateFilter}
                onDateChange={handleDateFilterClick}
                selectedZone={selectedZoneFilter}
                onZoneChange={handleZoneFilterClick}
                selectedStatus={selectedStatusFilter}
                onStatusChange={handleStatusFilterClick}
                selectedPriority={selectedPriorityFilter}
                onPriorityChange={handlePriorityFilterClick}
                activeTab={activeQueueTab}
                onTabChange={handleQueueTabClick}
                counts={tabCounts}
              />

              {/* Table */}
              <PickupTable
                pickups={paginatedPickups}
                selectedIds={selectedPickupIds}
                onSelectAll={handleSelectAllPickups}
                onSelectOne={handleSelectPickup}
                onAction={(pickup) => setSelectedPickupDetail(pickup)}
              />

              {/* Pagination */}
              <Pagination
                currentPage={currentPage}
                totalItems={filteredPickups.length}
                itemsPerPage={itemsPerPage}
                onPageChange={handlePageChange}
              />
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default PickupOverview;