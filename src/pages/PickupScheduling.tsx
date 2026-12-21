import { NotificationRegion, Modal } from '../components/ui';
import { Input, Badge } from '../components/ui';
import React, { useState, useCallback } from 'react';
import { Icon } from '@iconify/react';
import { addDays, format, parseISO, startOfWeek } from 'date-fns';
import { dateKey, lagosToday } from '../operatingDate';

// ==========================================
// TYPES & INTERFACES
// ==========================================

interface ScheduledPickup {
  id: string;
  title: string;
  time: string;
  startHour: number; // e.g. 9.0 for 09:00, 10.5 for 10:30
  durationHours: number;
  date: string;
  routeId: string; // 'r1' | 'r2' | 'r3'
  status: 'ready' | 'partial' | 'review' | 'assigned';
  details: string;
  color: 'primary' | 'secondary' | 'accent' | 'warning';
}

interface UnassignedPickup {
  id: string;
  title: string;
  time: string;
  details: string;
  status: 'unassigned' | 'partial';
  weight: number;
  volume: number;
}

interface RouteCapacity {
  id: string;
  name: string;
  percentage: number;
  weight: string;
  volume: string;
  driver: string;
}

interface ToastMessage {
  id: string;
  text: string;
  type: 'success' | 'info' | 'warning';
}

// ==========================================
// MOCK DATA
// ==========================================

const INITIAL_SCHEDULED_PICKUPS: ScheduledPickup[] = [
  {
    id: '1',
    title: 'Ikeja loop · Van 12',
    time: '09:00–10:30',
    startHour: 9.0,
    durationHours: 1.5,
    date: '2025-11-18',
    routeId: 'r1',
    status: 'assigned',
    details: '2 pickups',
    color: 'primary',
  },
  {
    id: '2',
    title: 'Gbagada · Michael E.',
    time: '10:30–11:15',
    startHour: 10.5,
    durationHours: 0.75,
    date: '2025-11-18',
    routeId: 'r1',
    status: 'ready',
    details: 'Ready',
    color: 'secondary',
  },
  {
    id: '3',
    title: 'Yaba Battery & Filters',
    time: '11:30–12:00',
    startHour: 11.5,
    durationHours: 0.5,
    date: '2025-11-18',
    routeId: 'r2',
    status: 'partial',
    details: 'Partial',
    color: 'accent',
  },
  {
    id: '4',
    title: 'Ajah Engine Depot',
    time: '14:00–15:00',
    startHour: 14.0,
    durationHours: 1.0,
    date: '2025-11-18',
    routeId: 'r2',
    status: 'review',
    details: 'Weight review',
    color: 'warning',
  },
  {
    id: '5',
    title: 'Lekki Phase 1 Hub',
    time: '08:30–10:00',
    startHour: 8.5,
    durationHours: 1.5,
    date: '2025-11-19',
    routeId: 'r2',
    status: 'ready',
    details: 'Ready',
    color: 'secondary',
  },
  {
    id: '6',
    title: 'Surulere Spares',
    time: '13:00–14:00',
    startHour: 13.0,
    durationHours: 1.0,
    date: '2025-11-20',
    routeId: 'r3',
    status: 'assigned',
    details: '1 pickup',
    color: 'primary',
  }
];

const INITIAL_UNASSIGNED_PICKUPS: UnassignedPickup[] = [
  {
    id: 'u1',
    title: 'Surulere Brake Centre',
    time: '12:30–13:15',
    details: '38 kg · 3 packages',
    status: 'unassigned',
    weight: 38,
    volume: 0.15,
  },
  {
    id: 'u2',
    title: 'Yaba Battery & Filters',
    time: 'Awaiting confirmation',
    details: '1 package count awaiting confirmation',
    status: 'partial',
    weight: 12,
    volume: 0.05,
  },
  {
    id: 'u3',
    title: 'Victoria Island Auto Parts',
    time: '15:00-16:00',
    details: '85 kg · 8 packages',
    status: 'unassigned',
    weight: 85,
    volume: 0.45,
  }
];

const INITIAL_ROUTE_CAPACITIES: RouteCapacity[] = [
  {
    id: 'r1',
    name: 'Van 12 · Ikeja / Yaba',
    percentage: 61,
    weight: '202 kg',
    volume: '0.76 m³',
    driver: 'Michael Eze',
  },
  {
    id: 'r2',
    name: '1.5T Van · Ajah',
    percentage: 38,
    weight: '146 kg',
    volume: '0.52 m³',
    driver: 'Kola Adeyemi',
  },
  {
    id: 'r3',
    name: '2T Truck · Surulere',
    percentage: 15,
    weight: '50 kg',
    volume: '0.20 m³',
    driver: 'Chidi Okafor',
  }
];

function calendarWeek(date: Date) {
  const monday = startOfWeek(date, { weekStartsOn: 1 });
  return Array.from({ length: 7 }, (_, i) => addDays(monday, i));
}

const HOURS = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00'];

// ==========================================
// SUB-COMPONENTS
// ==========================================

// --- SIDEBAR COMPONENT ---
interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'overview', label: 'Overview', icon: 'lucide:layout-dashboard' },
    { id: 'orders', label: 'Orders & Shipments', icon: 'lucide:package' },
    { id: 'delivery', label: 'Delivery Planning', icon: 'lucide:route' },
    { id: 'pickup', label: 'Pickup Management', icon: 'lucide:map-pin' },
    { id: 'tracking', label: 'Live Tracking', icon: 'lucide:activity' },
  ];

  return (
    <aside className="w-64 shrink-0 border-r border-border bg-card p-4 flex flex-col justify-between h-screen sticky top-0">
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

        <nav className="space-y-5 text-sm">
          <div>
            <p className="px-3 mb-2 text-xs font-semibold text-muted-foreground tracking-wider">OPERATIONS</p>
            <div className="space-y-1">
              {menuItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full min-h-10 px-3 rounded-lg flex items-center gap-3 transition-colors text-left ${
                      isActive
                        ? 'bg-secondary text-secondary-foreground font-semibold'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    <Icon icon={item.icon} className="text-lg" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="px-3 mb-2 text-xs font-semibold text-muted-foreground tracking-wider">RESOURCES</p>
            <button className="w-full min-h-10 px-3 rounded-lg flex items-center gap-3 text-muted-foreground hover:bg-muted hover:text-foreground text-left">
              <Icon icon="lucide:truck" className="text-lg" />
              Fleet Management
            </button>
          </div>
        </nav>
      </div>

      <div className="rounded-xl bg-secondary p-4 mt-auto">
        <p className="text-xs font-semibold text-secondary-foreground">CAPACITY SIGNAL</p>
        <p className="mt-1 text-lg font-heading font-bold text-secondary-foreground">7 drivers free</p>
        <p className="mt-1 text-xs text-muted-foreground">4 vehicles ready now</p>
      </div>
    </aside>
  );
};

// --- HEADER COMPONENT ---
interface HeaderProps {
  searchQuery: string;
  onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Header: React.FC<HeaderProps> = ({ searchQuery, onSearchChange }) => {
  return (
    <header className="h-20 border-b border-border bg-card px-7 flex items-center justify-between">
      <div className="text-sm text-muted-foreground flex items-center gap-2">
        <span className="text-primary font-medium cursor-pointer hover:underline">Pickup management</span>
        <span>/</span>
        <span className="font-medium text-foreground">Scheduling</span>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative w-80">
          <Icon icon="lucide:search" className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search seller or route group..."
            value={searchQuery}
            onChange={onSearchChange}
            className="w-full h-11 rounded-lg border border-input pl-10 pr-4 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
        </div>

        <button className="h-11 w-11 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors relative">
          <Icon icon="lucide:bell" className="text-xl text-foreground" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-destructive rounded-full"></span>
        </button>

        <div className="flex items-center gap-3 border-l border-border pl-4">
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100"
            alt="Ada Okafor"
            className="h-9 w-9 rounded-full object-cover"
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

// --- SCHEDULER HEADER COMPONENT ---
interface SchedulerHeaderProps {
  currentDate: Date;
  viewMode: 'day' | 'week';
  setViewMode: (mode: 'day' | 'week') => void;
  onPrevDate: () => void;
  onNextDate: () => void;
  onToday: () => void;
  totalScheduled: number;
}

const SchedulerHeader: React.FC<SchedulerHeaderProps> = ({
  currentDate,
  viewMode,
  setViewMode,
  onPrevDate,
  onNextDate,
  onToday,
  totalScheduled,
}) => {
  const week = calendarWeek(currentDate);
  const heading = viewMode === 'week'
    ? `${format(week[0], 'd MMM yyyy')} – ${format(week[6], 'd MMM yyyy')}`
    : format(currentDate, 'EEEE, d MMMM yyyy');

  return (
    <div className="p-5 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-card">
      <div className="flex items-center gap-3">
        <button
          onClick={onPrevDate}
          className="h-10 w-10 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors"
          title="Previous"
        >
          <Icon icon="lucide:chevron-left" className="text-lg" />
        </button>
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">
            {heading}
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Lagos pickup operations · {totalScheduled} scheduled collections
          </p>
        </div>
        <button
          onClick={onNextDate}
          className="h-10 w-10 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors"
          title="Next"
        >
          <Icon icon="lucide:chevron-right" className="text-lg" />
        </button>
      </div>

      <div className="flex gap-1 bg-muted p-1 rounded-lg self-start sm:self-auto">
        <button
          onClick={() => setViewMode('day')}
          className={`h-8 px-4 text-xs font-semibold rounded-md transition-all ${
            viewMode === 'day'
              ? 'bg-card text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          Day View
        </button>
        <button
          onClick={() => setViewMode('week')}
          className={`h-8 px-4 text-xs font-semibold rounded-md transition-all ${
            viewMode === 'week'
              ? 'bg-card text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          Week View
        </button>
        <button
          onClick={onToday}
          className="h-8 px-4 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
        >
          Today
        </button>
      </div>
    </div>
  );
};

// --- PICKUP BLOCK COMPONENT ---
interface PickupBlockProps {
  pickup: ScheduledPickup;
  onDragStart: (e: React.DragEvent, id: string) => void;
  onClickBlock?: (pickup: ScheduledPickup) => void;
}

const PickupBlock: React.FC<PickupBlockProps> = ({ pickup, onDragStart, onClickBlock }) => {
  // Calculate absolute positioning based on startHour (grid starts at 8:00, each hour is 80px)
  const startOffset = pickup.startHour - 8;
  const topPosition = startOffset * 80;
  const heightPosition = pickup.durationHours * 80;

  const colorClasses = {
    primary: 'bg-primary text-primary-foreground shadow-md',
    secondary: 'bg-secondary text-secondary-foreground border border-border',
    accent: 'bg-accent text-accent-foreground border border-pink-200',
    warning: 'bg-amber-50 text-amber-900 border border-amber-200',
  };

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, pickup.id)}
      onClick={() => onClickBlock?.(pickup)}
      style={{
        top: `${topPosition}px`,
        height: `${heightPosition - 4}px`, // slight gap between blocks
      }}
      className={`absolute left-2 right-2 rounded-lg p-2.5 text-xs cursor-grab active:cursor-grabbing transition-all hover:shadow-lg overflow-hidden flex flex-col justify-between ${
        colorClasses[pickup.color] || colorClasses.secondary
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-1">
          <p className="font-semibold truncate">{pickup.title}</p>
          <Icon icon="lucide:grip-vertical" className="shrink-0 opacity-60 text-sm" />
        </div>
        <p className="mt-0.5 opacity-90 font-mono text-[10px]">{pickup.time}</p>
      </div>
      <div className="flex items-center justify-between mt-1 pt-1 border-t border-current/10">
        <span className="text-[10px] font-medium opacity-90">{pickup.details}</span>
        <span className="px-1.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-current/10">
          {pickup.status}
        </span>
      </div>
    </div>
  );
};

// --- ROUTE CAPACITY WIDGET ---
interface RouteCapacityWidgetProps {
  capacities: RouteCapacity[];
}

const RouteCapacityWidget: React.FC<RouteCapacityWidgetProps> = ({ capacities }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-base font-heading font-semibold text-foreground">Route capacity</h2>
          <p className="text-xs text-muted-foreground">Active assignments</p>
        </div>
        <div className="p-2 bg-primary/10 rounded-lg text-primary">
          <Icon icon="lucide:truck" className="text-xl" />
        </div>
      </div>

      <div className="space-y-4">
        {capacities.map((route) => {
          // Determine color based on capacity percentage
          let progressColor = 'bg-primary';
          let textColor = 'text-primary';
          if (route.percentage > 80) {
            progressColor = 'bg-destructive';
            textColor = 'text-destructive';
          } else if (route.percentage > 50) {
            progressColor = 'bg-primary';
            textColor = 'text-primary';
          } else {
            progressColor = 'bg-emerald-500';
            textColor = 'text-emerald-600';
          }

          return (
            <div key={route.id} className="p-3 rounded-lg border border-border/50 hover:border-border transition-colors">
              <div className="flex justify-between text-sm mb-1.5">
                <span className="font-semibold text-foreground">{route.name}</span>
                <span className={`font-bold ${textColor}`}>{route.percentage}%</span>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${progressColor}`}
                  style={{ width: `${route.percentage}%` }}
                ></div>
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
                <span>{route.weight} · {route.volume}</span>
                <span className="font-medium text-foreground/80">{route.driver}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// --- UNASSIGNED WINDOWS WIDGET ---
interface UnassignedWindowsWidgetProps {
  pickups: UnassignedPickup[];
  selectedIds: string[];
  onToggleSelect: (id: string) => void;
  onFindDriver: (pickup: UnassignedPickup) => void;
}

const UnassignedWindowsWidget: React.FC<UnassignedWindowsWidgetProps> = ({
  pickups,
  selectedIds,
  onToggleSelect,
  onFindDriver,
}) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-heading font-semibold text-foreground">Unassigned windows</h2>
          <p className="text-xs text-muted-foreground">Pending driver assignment</p>
        </div>
        <Badge className="px-2 py-0.5 text-xs font-bold bg-amber-100 text-amber-800 rounded-full">
          {pickups.length} pending
        </Badge>
      </div>

      <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
        {pickups.length === 0 ? (
          <div className="text-center py-6 text-muted-foreground text-sm">
            <Icon icon="lucide:check-circle" className="text-3xl text-emerald-500 mx-auto mb-2" />
            All pickups assigned!
          </div>
        ) : (
          pickups.map((pickup) => {
            const isSelected = selectedIds.includes(pickup.id);
            const isPartial = pickup.status === 'partial';

            return (
              <div
                key={pickup.id}
                className={`rounded-lg p-3.5 transition-all border ${
                  isSelected
                    ? 'border-primary bg-primary/5'
                    : isPartial
                    ? 'border-pink-200 bg-pink-50/30'
                    : 'border-border bg-muted/50 hover:bg-muted'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <button
                    onClick={() => onToggleSelect(pickup.id)}
                    className={`mt-0.5 h-4 w-4 rounded border flex items-center justify-center transition-colors ${
                      isSelected
                        ? 'bg-primary border-primary text-primary-foreground'
                        : 'border-input bg-card hover:border-primary'
                    }`}
                  >
                    {isSelected && <Icon icon="lucide:check" className="text-xs stroke-[3]" />}
                  </button>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">{pickup.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground flex items-center gap-1">
                      <Icon icon="lucide:clock" className="text-xs" />
                      {pickup.time}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground flex items-center gap-1">
                      <Icon icon="lucide:package" className="text-xs" />
                      {pickup.details}
                    </p>

                    <div className="mt-3 flex items-center gap-2">
                      {isPartial ? (
                        <button className="text-xs font-semibold text-primary hover:underline flex items-center gap-1">
                          Review readiness <Icon icon="lucide:arrow-right" className="text-xs" />
                        </button>
                      ) : (
                        <button
                          onClick={() => onFindDriver(pickup)}
                          className="text-xs font-semibold text-primary hover:text-primary/80 flex items-center gap-1 bg-primary/10 px-2.5 py-1 rounded-md transition-colors"
                        >
                          <Icon icon="lucide:user-plus" className="text-xs" />
                          Find driver
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const PickupScheduling: React.FC = () => {
  // State Variables
  const [activeTab, setActiveTab] = useState<string>('pickup');
  const [currentDate, setCurrentDate] = useState<Date>(() => parseISO(INITIAL_SCHEDULED_PICKUPS[0].date));
  const [viewMode, setViewMode] = useState<'day' | 'week'>('day');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [scheduledPickups, setScheduledPickups] = useState<ScheduledPickup[]>(INITIAL_SCHEDULED_PICKUPS);
  const [unassignedPickups, setUnassignedPickups] = useState<UnassignedPickup[]>(INITIAL_UNASSIGNED_PICKUPS);
  const [routeCapacities, setRouteCapacities] = useState<RouteCapacity[]>(INITIAL_ROUTE_CAPACITIES);
  const [selectedPickupIds, setSelectedPickupIds] = useState<string[]>([]);
  const [isOptimising, setIsOptimising] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Modal State for "Find Driver"
  const [activeAssignPickup, setActiveAssignPickup] = useState<UnassignedPickup | null>(null);

  // Helper to add toast notifications
  const addToast = useCallback((text: string, type: 'success' | 'info' | 'warning' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  // Event Handlers
  const step = viewMode === 'day' ? 1 : 7;
  const handlePrevDate = () => setCurrentDate((date) => addDays(date, -step));
  const handleNextDate = () => setCurrentDate((date) => addDays(date, step));
  const handleToday = () => setCurrentDate(lagosToday());

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleOptimiseRoutes = () => {
    setIsOptimising(true);
    addToast('Running route optimization algorithm...', 'info');

    setTimeout(() => {
      // Simulate optimization by balancing capacities slightly
      const optimizedCapacities = routeCapacities.map((route) => ({
        ...route,
        percentage: Math.min(85, Math.max(30, route.percentage + Math.floor(Math.random() * 15) - 7)),
      }));
      setRouteCapacities(optimizedCapacities);
      setIsOptimising(false);
      addToast('Routes optimized successfully based on live fleet capacity!', 'success');
    }, 1500);
  };

  const handleAssignSelected = () => {
    if (selectedPickupIds.length === 0) {
      addToast('Please select at least one unassigned pickup window.', 'warning');
      return;
    }

    const toAssign = unassignedPickups.filter((p) => selectedPickupIds.includes(p.id));
    
    // Move to scheduled
    const newScheduled: ScheduledPickup[] = toAssign.map((p, index) => {
      // Distribute across routes and times
      const route = routeCapacities[index % routeCapacities.length];
      const startHour = 12.0 + (index * 0.5);
      const endHour = startHour + 1.0;
      
      return {
        id: p.id,
        title: p.title,
        time: `${Math.floor(startHour)}:00–${Math.floor(endHour)}:00`,
        startHour,
        durationHours: 1.0,
        date: selectedDate,
        routeId: route.id,
        status: 'assigned',
        details: p.details,
        color: 'primary',
      };
    });

    setScheduledPickups((prev) => [...prev, ...newScheduled]);
    setUnassignedPickups((prev) => prev.filter((p) => !selectedPickupIds.includes(p.id)));
    setSelectedPickupIds([]);
    
    // Update route capacities
    setRouteCapacities((prev) =>
      prev.map((route, idx) => ({
        ...route,
        percentage: Math.min(100, route.percentage + (idx === 0 ? 12 : 8)),
      }))
    );

    addToast(`Successfully assigned ${toAssign.length} pickups to active routes!`, 'success');
  };

  const handleToggleSelectPickup = (id: string) => {
    setSelectedPickupIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Drag and Drop Handlers
  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('text/plain', id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, targetDay: string, targetRouteId?: string) => {
    e.preventDefault();
    const pickupId = e.dataTransfer.getData('text/plain');
    
    // Find the pickup being dragged
    const pickup = scheduledPickups.find((p) => p.id === pickupId);
    if (!pickup) return;

    // Calculate drop hour based on vertical position in the grid column
    const rect = e.currentTarget.getBoundingClientRect();
    const y = e.clientY - rect.top;
    let hour = 8 + y / 80; // 80px per hour
    // Round to nearest 30 mins (0.5)
    hour = Math.max(8, Math.min(14, Math.round(hour * 2) / 2));

    const endHour = hour + pickup.durationHours;
    const formatTime = (h: number) => {
      const mins = h % 1 === 0 ? '00' : '30';
      return `${Math.floor(h)}:${mins}`;
    };

    // Update scheduled pickup
    setScheduledPickups((prev) =>
      prev.map((p) => {
        if (p.id === pickupId) {
          return {
            ...p,
            date: targetDay,
            routeId: targetRouteId ?? p.routeId,
            startHour: hour,
            time: `${formatTime(hour)}–${formatTime(endHour)}`,
          };
        }
        return p;
      })
    );

    addToast(`Rescheduled "${pickup.title}" to ${formatTime(hour)} on ${format(parseISO(targetDay), 'd MMM yyyy')}`, 'success');
  };

  const handleFindDriver = (pickup: UnassignedPickup) => {
    setActiveAssignPickup(pickup);
  };

  const executeManualAssignment = (routeId: string) => {
    if (!activeAssignPickup) return;

    const route = routeCapacities.find((r) => r.id === routeId);
    if (!route) return;

    const newScheduled: ScheduledPickup = {
      id: activeAssignPickup.id,
      title: activeAssignPickup.title,
      time: '13:00–14:00',
      startHour: 13.0,
      durationHours: 1.0,
      date: selectedDate,
      routeId: route.id,
      status: 'assigned',
      details: activeAssignPickup.details,
      color: 'primary',
    };

    setScheduledPickups((prev) => [...prev, newScheduled]);
    setUnassignedPickups((prev) => prev.filter((p) => p.id !== activeAssignPickup.id));
    
    // Update route capacity
    setRouteCapacities((prev) =>
      prev.map((r) => {
        if (r.id === routeId) {
          return { ...r, percentage: Math.min(100, r.percentage + 15) };
        }
        return r;
      })
    );

    addToast(`Assigned "${activeAssignPickup.title}" to ${route.driver}`, 'success');
    setActiveAssignPickup(null);
  };

  const selectedDate = dateKey(currentDate);
  const daysOfWeek = calendarWeek(currentDate).map((day) => ({
    date: dateKey(day),
    label: format(day, 'EEE d MMM'),
  }));
  const filteredScheduled = scheduledPickups.filter((pickup) => {
    const inView = viewMode === 'day'
      ? pickup.date === selectedDate
      : daysOfWeek.some((day) => day.date === pickup.date);
    const query = searchQuery.toLowerCase();
    return inView && (pickup.title.toLowerCase().includes(query) || pickup.details.toLowerCase().includes(query));
  });

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative text-foreground">
      {/* Toast Notifications */}
      <NotificationRegion className="fixed top-5 right-5 z-50 space-y-2">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`p-4 rounded-lg shadow-lg flex items-center gap-3 text-sm font-medium animate-slide-in ${
              toast.type === 'success'
                ? 'bg-emerald-500 text-white'
                : toast.type === 'warning'
                ? 'bg-amber-500 text-white'
                : 'bg-blue-600 text-white'
            }`}
          >
            <Icon
              icon={
                toast.type === 'success'
                  ? 'lucide:check-circle'
                  : toast.type === 'warning'
                  ? 'lucide:alert-triangle'
                  : 'lucide:info'
              }
              className="text-lg shrink-0"
            />
            <span>{toast.text}</span>
          </div>
        ))}
      </NotificationRegion>

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto">
          <Header searchQuery={searchQuery} onSearchChange={handleSearchChange} />

          <div className="p-7 max-w-[1600px] mx-auto">
            {/* Page Title & Actions */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-bold text-primary tracking-wider uppercase">
                  PICKUP MANAGEMENT / SCHEDULING
                </p>
                <h1 className="mt-1 text-2xl font-heading font-bold text-balance">
                  Pickup Scheduling
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  Balance seller availability, collection windows, route grouping and live fleet capacity.
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleOptimiseRoutes}
                  disabled={isOptimising}
                  className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold flex items-center gap-2 hover:bg-muted transition-colors disabled:opacity-50"
                >
                  <Icon icon="lucide:refresh-cw" className={isOptimising ? 'animate-spin' : ''} />
                  {isOptimising ? 'Optimising...' : 'Optimise route groups'}
                </button>
                <button
                  onClick={handleAssignSelected}
                  className="min-h-11 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-semibold shadow-md hover:bg-primary/90 transition-colors"
                >
                  Assign selected pickups
                </button>
              </div>
            </div>

            {/* Main Grid Layout */}
            <div className="grid grid-cols-12 gap-5">
              {/* Scheduler Grid Section */}
              <section className="col-span-12 lg:col-span-9 rounded-xl border border-border bg-card overflow-hidden shadow-sm">
                <SchedulerHeader
                  currentDate={currentDate}
                  viewMode={viewMode}
                  setViewMode={setViewMode}
                  onPrevDate={handlePrevDate}
                  onNextDate={handleNextDate}
                  onToday={handleToday}
                  totalScheduled={filteredScheduled.length}
                />

                {/* Calendar Grid */}
                {viewMode === 'week' ? (
                  // WEEK VIEW
                  <div className="overflow-x-auto">
                    <div className="min-w-[800px]">
                      {/* Week Header */}
                      <div className="grid grid-cols-[76px_repeat(7,minmax(0,1fr))] border-b border-border bg-muted text-xs font-semibold text-muted-foreground">
                        <div className="p-3">WAT</div>
                        {daysOfWeek.map((day) => {
                          const isSelectedDay = day.date === selectedDate;
                          return (
                            <div
                              key={day.date}
                              className={`p-3 border-l border-border text-center ${
                                isSelectedDay ? 'text-primary bg-primary/5 font-bold' : ''
                              }`}
                            >
                              {day.label}
                            </div>
                          );
                        })}
                      </div>

                      {/* Week Body */}
                      <div className="grid grid-cols-[76px_repeat(7,minmax(0,1fr))] h-[560px] overflow-y-auto text-xs relative">
                        {/* Time Column */}
                        <div className="bg-muted text-muted-foreground sticky left-0 z-10">
                          {HOURS.map((hour) => (
                            <div key={hour} className="h-20 p-3 border-b border-border font-mono">
                              {hour}
                            </div>
                          ))}
                        </div>

                        {/* Day Columns */}
                        {daysOfWeek.map((day) => {
                          const dayPickups = filteredScheduled.filter((p) => p.date === day.date);
                          return (
                            <div
                              key={day.date}
                              onDragOver={handleDragOver}
                              onDrop={(e) => handleDrop(e, day.date)}
                              className="border-l border-border relative min-h-full bg-card/50 hover:bg-muted/10 transition-colors"
                            >
                              {/* Hour Grid Lines */}
                              {HOURS.map((hour) => (
                                <div key={hour} className="h-20 border-b border-border"></div>
                              ))}

                              {/* Absolute Positioned Pickup Blocks */}
                              {dayPickups.map((pickup) => (
                                <PickupBlock
                                  key={pickup.id}
                                  pickup={pickup}
                                  onDragStart={handleDragStart}
                                />
                              ))}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ) : (
                  // DAY VIEW (Shows Route Columns for the selected day)
                  <div className="overflow-x-auto">
                    <div className="min-w-[800px]">
                      {/* Day Header with Route Columns */}
                      <div className="grid grid-cols-[76px_repeat(3,minmax(0,1fr))] border-b border-border bg-muted text-xs font-semibold text-muted-foreground">
                        <div className="p-3">WAT</div>
                        {routeCapacities.map((route) => (
                          <div key={route.id} className="p-3 border-l border-border text-center">
                            {route.name} ({route.driver})
                          </div>
                        ))}
                      </div>

                      {/* Day Body */}
                      <div className="grid grid-cols-[76px_repeat(3,minmax(0,1fr))] h-[560px] overflow-y-auto text-xs relative">
                        {/* Time Column */}
                        <div className="bg-muted text-muted-foreground sticky left-0 z-10">
                          {HOURS.map((hour) => (
                            <div key={hour} className="h-20 p-3 border-b border-border font-mono">
                              {hour}
                            </div>
                          ))}
                        </div>

                        {/* Route Columns */}
                        {routeCapacities.map((route) => {
                          const routePickups = filteredScheduled.filter(
                            (p) => p.routeId === route.id
                          );
                          return (
                            <div
                              key={route.id}
                              onDragOver={handleDragOver}
                              onDrop={(e) => handleDrop(e, selectedDate, route.id)}
                              className="border-l border-border relative min-h-full bg-card/50 hover:bg-muted/10 transition-colors"
                            >
                              {/* Hour Grid Lines */}
                              {HOURS.map((hour) => (
                                <div key={hour} className="h-20 border-b border-border"></div>
                              ))}

                              {/* Absolute Positioned Pickup Blocks */}
                              {routePickups.map((pickup) => (
                                <PickupBlock
                                  key={pickup.id}
                                  pickup={pickup}
                                  onDragStart={handleDragStart}
                                />
                              ))}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </section>

              {/* Sidebar Widgets */}
              <aside className="col-span-12 lg:col-span-3 space-y-5">
                {/* Route Capacity Widget */}
                <RouteCapacityWidget capacities={routeCapacities} />

                {/* Unassigned Windows Widget */}
                <UnassignedWindowsWidget
                  pickups={unassignedPickups}
                  selectedIds={selectedPickupIds}
                  onToggleSelect={handleToggleSelectPickup}
                  onFindDriver={handleFindDriver}
                />

                {/* Info Alert */}
                <div className="rounded-xl bg-secondary p-4 border border-primary/10">
                  <div className="flex gap-2.5">
                    <Icon icon="lucide:info" className="text-primary text-lg shrink-0 mt-0.5" />
                    <p className="text-xs text-secondary-foreground leading-relaxed">
                      Drag-and-reschedule actions automatically preserve seller availability and route capacity constraints.
                    </p>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </main>
      </div>

      {/* Find Driver Modal */}
      {activeAssignPickup && (
        <Modal onClose={() => setActiveAssignPickup(null)} label="Assign Driver">
          <div className="bg-card rounded-xl border border-border p-6 max-w-md w-full shadow-2xl animate-scale-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-heading font-bold text-foreground">Assign Driver</h3>
              <button
                onClick={() => setActiveAssignPickup(null)}
                className="p-1 rounded-lg hover:bg-muted text-muted-foreground transition-colors"
              >
                <Icon icon="lucide:x" className="text-xl" />
              </button>
            </div>

            <div className="mb-5">
              <p className="text-sm font-semibold text-foreground">{activeAssignPickup.title}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {activeAssignPickup.time} · {activeAssignPickup.details}
              </p>
            </div>

            <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wider">
              Available Routes & Drivers
            </p>
            <div className="space-y-2">
              {routeCapacities.map((route) => (
                <button
                  key={route.id}
                  onClick={() => executeManualAssignment(route.id)}
                  className="w-full p-3 rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition-all text-left flex items-center justify-between"
                >
                  <div>
                    <p className="text-sm font-semibold text-foreground">{route.driver}</p>
                    <p className="text-xs text-muted-foreground">{route.name}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-primary">{route.percentage}% Cap</span>
                    <p className="text-[10px] text-muted-foreground mt-0.5">Select to assign</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default PickupScheduling;