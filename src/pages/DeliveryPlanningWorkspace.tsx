import { Input, Badge } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';

// ==========================================
// TYPES & INTERFACES
// ==========================================

interface Order {
  id: string;
  customer: string;
  location: string;
  sellersCount: number;
  itemsCount: number;
  weight: number; // in kg
  volume: number; // in m³
  statusText: string;
  statusType: 'ready' | 'priority' | 'warning';
  timeText: string;
}

interface SidebarProps {
  activeItem: string;
  onItemSelect: (item: string) => void;
}

interface HeaderProps {
  globalSearchQuery: string;
  onGlobalSearchChange: (query: string) => void;
  onNotificationClick: () => void;
}

interface OrderCardProps {
  order: Order;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

interface EligibleOrdersListProps {
  orders: Order[];
  selectedOrderId: string;
  onOrderSelect: (id: string) => void;
  filterQuery: string;
  onFilterChange: (query: string) => void;
  visibleCount: number;
  onLoadMore: () => void;
  totalCount: number;
}

interface RoutingCanvasProps {
  zoomLevel: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  selectedOrder: Order | undefined;
}

interface ScenarioDetailsProps {
  selectedOrder: Order | undefined;
  onBuildPlan: () => void;
  isBuilding: boolean;
  planBuilt: boolean;
}

interface WarningBannerProps {
  message: string;
}

// ==========================================
// MOCK DATA
// ==========================================

const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-78421',
    customer: 'Ifeanyi Okoro',
    location: 'Lekki Phase 1',
    sellersCount: 3,
    itemsCount: 7,
    weight: 42.8,
    volume: 0.31,
    statusText: 'All pickups ready',
    statusType: 'ready',
    timeText: 'Today, 18:00',
  },
  {
    id: 'ORD-78436',
    customer: 'Mariam Bello',
    location: 'Ajah',
    sellersCount: 2,
    itemsCount: 4,
    weight: 68.4,
    volume: 0.45,
    statusText: 'One pickup clears at 14:30',
    statusType: 'priority',
    timeText: 'Today, 19:00',
  },
  {
    id: 'ORD-78441',
    customer: 'Tunde Adebayo',
    location: 'Surulere',
    sellersCount: 4,
    itemsCount: 12,
    weight: 91.2,
    volume: 0.62,
    statusText: 'Brake disc weight needs review',
    statusType: 'warning',
    timeText: 'Today, 17:30',
  },
  {
    id: 'ORD-78450',
    customer: 'Chioma Nwachukwu',
    location: 'Ikeja',
    sellersCount: 1,
    itemsCount: 3,
    weight: 15.5,
    volume: 0.12,
    statusText: 'All pickups ready',
    statusType: 'ready',
    timeText: 'Today, 15:00',
  },
  {
    id: 'ORD-78462',
    customer: 'Babajide Sanwo',
    location: 'Victoria Island',
    sellersCount: 5,
    itemsCount: 18,
    weight: 110.2,
    volume: 0.85,
    statusText: 'All pickups ready',
    statusType: 'ready',
    timeText: 'Today, 20:00',
  },
  {
    id: 'ORD-78477',
    customer: 'Efe Omowole',
    location: 'Yaba',
    sellersCount: 2,
    itemsCount: 5,
    weight: 28.0,
    volume: 0.18,
    statusText: 'One pickup clears at 16:00',
    statusType: 'priority',
    timeText: 'Today, 18:30',
  },
];

// ==========================================
// SUB-COMPONENTS
// ==========================================

const Sidebar: React.FC<SidebarProps> = ({ activeItem, onItemSelect }) => {
  const navItems = [
    { name: 'Overview', icon: 'lucide:layout-dashboard' },
    { name: 'Orders & Shipments', icon: 'lucide:package' },
    { name: 'Delivery Planning', icon: 'lucide:route' },
    { name: 'Pickup Management', icon: 'lucide:map-pin' },
    { name: 'Live Tracking', icon: 'lucide:activity' },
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
            {navItems.map((item) => {
              const isActive = activeItem === item.name;
              return (
                <button
                  key={item.name}
                  onClick={() => onItemSelect(item.name)}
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
          <button
            onClick={() => onItemSelect('Fleet Management')}
            className={`w-full min-h-10 px-3 rounded-lg flex items-center gap-3 transition-colors text-left ${
              activeItem === 'Fleet Management'
                ? 'bg-secondary text-secondary-foreground font-semibold'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            }`}
          >
            <Icon icon="lucide:truck" className="text-lg shrink-0" />
            <span>Fleet Management</span>
          </button>
        </div>
      </nav>

      <div className="mt-auto rounded-xl bg-secondary p-4 border border-primary/10">
        <p className="text-xs font-semibold text-secondary-foreground flex items-center gap-1.5">
          <Icon icon="lucide:shield-alert" className="text-primary text-sm" />
          Planning guardrail
        </p>
        <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
          Recommendations require operational review.
        </p>
      </div>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({
  globalSearchQuery,
  onGlobalSearchChange,
  onNotificationClick,
}) => {
  return (
    <header className="h-20 px-7 border-b border-border bg-card flex items-center justify-between sticky top-0 z-10">
      <div className="text-sm text-muted-foreground flex items-center gap-2">
        <span>Operations</span>
        <span className="text-border">/</span>
        <span className="font-medium text-foreground">Delivery planning</span>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative w-80">
          <Icon
            icon="lucide:search"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-lg"
          />
          <Input
            type="text"
            placeholder="Search orders, plans, routes..."
            value={globalSearchQuery}
            onChange={(e) => onGlobalSearchChange(e.target.value)}
            className="w-full h-11 pl-10 pr-4 rounded-lg border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
        </div>

        <button
          onClick={onNotificationClick}
          className="h-11 w-11 rounded-lg border border-border flex items-center justify-center hover:bg-muted text-foreground transition-colors relative"
          aria-label="Notifications"
        >
          <Icon icon="lucide:bell" className="text-xl" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-destructive rounded-full"></span>
        </button>

        <div className="flex items-center gap-3 pl-2 border-l border-border">
          <div className="h-9 w-9 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-sm font-semibold">
            AO
          </div>
          <div className="hidden md:block">
            <p className="text-xs font-semibold text-foreground">Ada Okafor</p>
            <p className="text-xs text-muted-foreground">Logistics Manager</p>
          </div>
        </div>
      </div>
    </header>
  );
};

const OrderCard: React.FC<OrderCardProps> = ({ order, isSelected, onSelect }) => {
  const getStatusBadge = () => {
    switch (order.statusType) {
      case 'priority':
        return (
          <span className="rounded-full bg-accent text-accent-foreground px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider">
            Priority
          </span>
        );
      case 'warning':
        return (
          <span className="rounded-full bg-destructive/10 text-destructive px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider">
            Review
          </span>
        );
      default:
        return (
          <span className="rounded-full bg-secondary text-primary px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider">
            Ready
          </span>
        );
    }
  };

  return (
    <article
      onClick={() => onSelect(order.id)}
      className={`rounded-lg p-4 cursor-pointer transition-all border-2 text-left ${
        isSelected
          ? 'border-primary bg-secondary/50 shadow-sm'
          : 'border-border bg-card hover:border-muted-foreground/30'
      }`}
    >
      <div className="flex justify-between items-start">
        <p className="font-mono text-xs font-bold text-foreground">{order.id}</p>
        <div className="flex items-center gap-1.5">
          {getStatusBadge()}
          {isSelected && (
            <span className="text-xs font-semibold text-primary flex items-center gap-0.5">
              <Icon icon="lucide:check-circle-2" className="text-sm" />
              Selected
            </span>
          )}
        </div>
      </div>

      <p className="mt-2 text-sm font-semibold text-foreground">
        {order.customer} · {order.location}
      </p>

      <p className="mt-1.5 text-xs text-muted-foreground">
        {order.sellersCount} {order.sellersCount === 1 ? 'seller' : 'sellers'} · {order.itemsCount} items · {order.weight} kg · {order.volume} m³
      </p>

      <div className="mt-3 pt-3 border-t border-border/50 flex justify-between items-center text-xs">
        <span
          className={`font-semibold ${
            order.statusType === 'warning' ? 'text-destructive' : 'text-tertiary'
          }`}
        >
          {order.statusText}
        </span>
        <span className="text-muted-foreground">{order.timeText}</span>
      </div>
    </article>
  );
};

const EligibleOrdersList: React.FC<EligibleOrdersListProps> = ({
  orders,
  selectedOrderId,
  onOrderSelect,
  filterQuery,
  onFilterChange,
  visibleCount,
  onLoadMore,
  totalCount,
}) => {
  return (
    <section className="rounded-xl border border-border bg-card overflow-hidden flex flex-col h-full">
      <div className="p-4 border-b border-border bg-card">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-heading font-semibold text-foreground">Eligible orders</h2>
          <Badge className="rounded-full bg-secondary text-secondary-foreground px-2.5 py-1 text-xs font-semibold">
            {totalCount} ready
          </Badge>
        </div>
        <div className="mt-3 relative">
          <Icon
            icon="lucide:search"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            type="text"
            placeholder="Filter orders..."
            value={filterQuery}
            onChange={(e) => onFilterChange(e.target.value)}
            className="w-full h-10 pl-9 pr-4 rounded-lg border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
        </div>
      </div>

      <div className="p-3 space-y-3 overflow-y-auto flex-1 max-h-[480px]">
        {orders.length > 0 ? (
          orders.slice(0, visibleCount).map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              isSelected={order.id === selectedOrderId}
              onSelect={onOrderSelect}
            />
          ))
        ) : (
          <div className="py-8 text-center text-muted-foreground text-sm">
            No orders match your filter.
          </div>
        )}
      </div>

      {visibleCount < orders.length && (
        <div className="p-3 border-t border-border bg-card">
          <button
            onClick={onLoadMore}
            className="w-full min-h-11 rounded-lg border border-border text-sm font-semibold text-foreground hover:bg-muted transition-colors"
          >
            View {orders.length - visibleCount} more orders
          </button>
        </div>
      )}
    </section>
  );
};

const RoutingCanvas: React.FC<RoutingCanvasProps> = ({
  zoomLevel,
  onZoomIn,
  onZoomOut,
  selectedOrder,
}) => {
  return (
    <section className="rounded-xl border border-border bg-card overflow-hidden flex flex-col h-full">
      <div className="p-4 border-b border-border flex items-center justify-between bg-card">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Lagos routing canvas</h2>
          <p className="text-xs text-muted-foreground">Illustrative road distance and travel-time estimates</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onZoomOut}
            className="h-9 w-9 rounded-lg border border-border flex items-center justify-center hover:bg-muted text-foreground transition-colors"
            aria-label="Zoom out"
          >
            <Icon icon="lucide:minus" />
          </button>
          <button
            onClick={onZoomIn}
            className="h-9 w-9 rounded-lg border border-border flex items-center justify-center hover:bg-muted text-foreground transition-colors"
            aria-label="Zoom in"
          >
            <Icon icon="lucide:plus" />
          </button>
        </div>
      </div>

      <div className="h-[540px] bg-muted relative overflow-hidden flex items-center justify-center">
        {/* Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40"></div>

        {/* Interactive Map Container */}
        <div
          className="absolute inset-0 transition-transform duration-300 ease-out"
          style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'center' }}
        >
          {/* Lagos Lagoon / Waterbody representation */}
          <div className="absolute bottom-0 right-0 w-1/2 h-1/3 bg-blue-50/50 rounded-tl-[120px] border-t border-l border-blue-100"></div>

          {/* Route Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {/* Ikeja to Maryland */}
            <path
              d="M 120 100 Q 180 120 240 180"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="3"
              strokeDasharray="6,6"
              className="animate-[dash_20s_linear_infinite]"
            />
            {/* Maryland to Lekki */}
            <path
              d="M 240 180 Q 380 200 480 140"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="3"
              strokeDasharray="6,6"
            />
            {/* Maryland to Ajah */}
            <path
              d="M 240 180 Q 350 300 460 380"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="3"
              strokeDasharray="6,6"
            />
          </svg>

          {/* Map Markers */}
          {/* Ikeja Hub */}
          <div className="absolute top-16 left-16 group">
            <div className="rounded-full bg-primary text-primary-foreground px-3 py-2 text-xs font-semibold shadow-md flex items-center gap-1.5 hover:scale-105 transition-transform cursor-pointer">
              <Icon icon="lucide:warehouse" />
              <span>Ikeja · Seller hub</span>
            </div>
          </div>

          {/* Maryland Pickup */}
          <div className="absolute top-40 left-48 group">
            <div className="rounded-full bg-accent text-accent-foreground px-3 py-2 text-xs font-semibold shadow-md flex items-center gap-1.5 hover:scale-105 transition-transform cursor-pointer border border-primary/20">
              <Icon icon="lucide:package-open" className="text-primary" />
              <span>Maryland · Pickup</span>
            </div>
          </div>

          {/* Lekki Destination */}
          <div className="absolute top-24 right-20 group">
            <div className="rounded-full bg-tertiary text-white px-3 py-2 text-xs font-semibold shadow-md flex items-center gap-1.5 hover:scale-105 transition-transform cursor-pointer">
              <Icon icon="lucide:map-pin" />
              <span>Lekki · Destination</span>
            </div>
            {selectedOrder?.location.includes('Lekki') && (
              <span className="absolute -top-2 -right-2 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
              </span>
            )}
          </div>

          {/* Ajah Destination */}
          <div className="absolute bottom-24 right-12 group">
            <div className="rounded-full bg-accent text-accent-foreground px-3 py-2 text-xs font-semibold shadow-md flex items-center gap-1.5 hover:scale-105 transition-transform cursor-pointer border border-primary/20">
              <Icon icon="lucide:map-pin" className="text-primary" />
              <span>Ajah · Destination</span>
            </div>
            {selectedOrder?.location.includes('Ajah') && (
              <span className="absolute -top-2 -right-2 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
              </span>
            )}
          </div>

          {/* Active Vehicle */}
          <div className="absolute bottom-16 left-28 group">
            <div className="rounded-full bg-primary text-primary-foreground px-3 py-2 text-xs font-semibold shadow-md flex items-center gap-1.5 hover:scale-105 transition-transform cursor-pointer">
              <Icon icon="lucide:truck" />
              <span>Van 12 · Available</span>
            </div>
          </div>
        </div>

        {/* Map Legend */}
        <div className="absolute bottom-4 left-4 flex flex-wrap gap-2 z-10">
          <Badge className="rounded-full bg-card border border-border px-3 py-1.5 text-xs font-semibold text-foreground flex items-center gap-1.5 shadow-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-accent border border-primary/30"></span>
            Pickup
          </Badge>
          <Badge className="rounded-full bg-card border border-border px-3 py-1.5 text-xs font-semibold text-foreground flex items-center gap-1.5 shadow-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-tertiary"></span>
            Delivery
          </Badge>
          <Badge className="rounded-full bg-card border border-border px-3 py-1.5 text-xs font-semibold text-foreground flex items-center gap-1.5 shadow-sm">
            <span className="w-5 h-0.5 border-t-2 border-dashed border-primary"></span>
            Proposed route
          </Badge>
        </div>
      </div>
    </section>
  );
};

const ScenarioDetails: React.FC<ScenarioDetailsProps> = ({
  selectedOrder,
  onBuildPlan,
  isBuilding,
  planBuilt,
}) => {
  // Calculate dynamic values based on selected order or fallback to defaults
  const weight = selectedOrder ? selectedOrder.weight : 202.4;
  const cost = selectedOrder ? Math.round(selectedOrder.weight * 120 + 12000) : 18600;
  const charges = selectedOrder ? Math.round(selectedOrder.weight * 180 + 15000) : 24500;
  const savings = charges - cost;

  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-xs font-semibold text-primary tracking-wider uppercase">RECOMMENDED SCENARIO</p>
          <h2 className="mt-1 text-lg font-heading font-semibold text-foreground">Consolidate 3 pickups</h2>
        </div>
        <Badge className="rounded-full bg-secondary text-primary px-2.5 py-1 text-xs font-semibold">
          Estimate
        </Badge>
      </div>

      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
        One afternoon route via Ikeja, Maryland, and Gbagada to {selectedOrder ? selectedOrder.location : 'Lekki'}.
      </p>

      <div className="grid grid-cols-2 gap-3 mt-5 text-sm">
        <div className="rounded-lg bg-muted p-3">
          <p className="text-xs text-muted-foreground">Shipments</p>
          <p className="mt-1 font-heading font-bold text-foreground">3</p>
        </div>
        <div className="rounded-lg bg-muted p-3">
          <p className="text-xs text-muted-foreground">Pickup stops</p>
          <p className="mt-1 font-heading font-bold text-foreground">3</p>
        </div>
        <div className="rounded-lg bg-muted p-3">
          <p className="text-xs text-muted-foreground">Road distance</p>
          <p className="mt-1 font-heading font-bold text-foreground">38.6 km</p>
        </div>
        <div className="rounded-lg bg-muted p-3">
          <p className="text-xs text-muted-foreground">Travel time</p>
          <p className="mt-1 font-heading font-bold text-foreground">2h 45m</p>
        </div>
      </div>

      <div className="mt-5 space-y-2.5 text-sm border-t border-border pt-4">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Packed weight</span>
          <span className="font-semibold text-foreground">{weight.toFixed(1)} kg</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Vehicle / utilization</span>
          <span className="font-semibold text-foreground">1.5T van · {Math.min(Math.round((weight / 1500) * 100) + 40, 95)}%</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Operating cost</span>
          <span className="font-semibold text-foreground">₦{cost.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Customer charges</span>
          <span className="font-semibold text-foreground">₦{charges.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-tertiary pt-1.5 border-t border-border/50">
          <span className="font-semibold">Estimated savings</span>
          <span className="font-bold">₦{savings.toLocaleString()}</span>
        </div>
      </div>

      <button
        onClick={onBuildPlan}
        disabled={isBuilding || planBuilt}
        className={`mt-5 w-full min-h-11 rounded-lg flex items-center justify-center text-sm font-semibold transition-all ${
          planBuilt
            ? 'bg-tertiary text-white cursor-default'
            : 'bg-primary text-primary-foreground hover:bg-primary/90 active:scale-[0.98]'
        }`}
      >
        {isBuilding ? (
          <span className="flex items-center gap-2">
            <Icon icon="lucide:loader-2" className="animate-spin text-lg" />
            Building plan...
          </span>
        ) : planBuilt ? (
          <span className="flex items-center gap-2">
            <Icon icon="lucide:check" className="text-lg" />
            Plan Created Successfully
          </span>
        ) : (
          'Build delivery plan'
        )}
      </button>
    </div>
  );
};

const WarningBanner: React.FC<WarningBannerProps> = ({ message }) => {
  return (
    <div className="rounded-xl bg-accent p-4 border border-primary/10 shadow-sm">
      <div className="flex gap-3">
        <Icon icon="lucide:circle-alert" className="text-destructive text-xl shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-foreground">Review before confirmation</p>
          <p className="mt-1 text-xs text-accent-foreground leading-relaxed">{message}</p>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const DeliveryPlanningWorkspace: React.FC = () => {
  // State variables
  const [selectedOrderId, setSelectedOrderId] = useState<string>('ORD-78421');
  const [orderFilterQuery, setOrderFilterQuery] = useState<string>('');
  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>('');
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [activeSidebarItem, setActiveSidebarItem] = useState<string>('Delivery Planning');
  const [visibleOrdersCount, setVisibleOrdersCount] = useState<number>(3);

  // Action states
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);
  const [isBuildingPlan, setIsBuildingPlan] = useState<boolean>(false);
  const [planBuilt, setPlanBuilt] = useState<boolean>(false);

  // Handlers
  const handleOrderSelect = (id: string) => {
    setSelectedOrderId(id);
    // Reset plan built state when switching orders
    setPlanBuilt(false);
  };

  const handleOrderFilterChange = (query: string) => {
    setOrderFilterQuery(query);
  };

  const handleGlobalSearch = (query: string) => {
    setGlobalSearchQuery(query);
  };

  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(prev + 0.15, 1.6));
  };

  const handleZoomOut = () => {
    setZoomLevel((prev) => Math.max(prev - 0.15, 0.7));
  };

  const handleSaveSelection = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }, 1200);
  };

  const handleBuildDeliveryPlan = () => {
    setIsBuildingPlan(true);
    setTimeout(() => {
      setIsBuildingPlan(false);
      setPlanBuilt(true);
    }, 1500);
  };

  const handleLoadMoreOrders = () => {
    setVisibleOrdersCount((prev) => Math.min(prev + 3, MOCK_ORDERS.length));
  };

  // Filter orders based on search query
  const filteredOrders = MOCK_ORDERS.filter((order) => {
    const searchLower = orderFilterQuery.toLowerCase();
    return (
      order.id.toLowerCase().includes(searchLower) ||
      order.customer.toLowerCase().includes(searchLower) ||
      order.location.toLowerCase().includes(searchLower)
    );
  });

  const selectedOrder = MOCK_ORDERS.find((o) => o.id === selectedOrderId);

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative">
      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar activeItem={activeSidebarItem} onItemSelect={setActiveSidebarItem} />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto">
          {/* Header */}
          <Header
            globalSearchQuery={globalSearchQuery}
            onGlobalSearchChange={handleGlobalSearch}
            onNotificationClick={() => alert('No new notifications')}
          />

          {/* Workspace Container */}
          <div className="p-7 max-w-[1600px] mx-auto">
            {/* Page Title & Actions */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs text-primary font-bold tracking-wider uppercase">PLANNING / LIVE WORKSPACE</p>
                <h1 className="mt-1 text-2xl font-heading font-bold text-foreground">
                  Delivery Planning Workspace
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  Evaluate eligible multi-vendor orders and review routing estimates before creating a plan.
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleSaveSelection}
                  disabled={isSaving}
                  className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold text-foreground hover:bg-muted transition-all flex items-center gap-2 active:scale-[0.98]"
                >
                  {isSaving ? (
                    <>
                      <Icon icon="lucide:loader-2" className="animate-spin" />
                      Saving...
                    </>
                  ) : saveSuccess ? (
                    <>
                      <Icon icon="lucide:check" className="text-tertiary" />
                      Saved!
                    </>
                  ) : (
                    'Save selection'
                  )}
                </button>
                <button
                  onClick={() => alert('Navigating to Strategy Comparison...')}
                  className="min-h-11 rounded-lg bg-primary text-primary-foreground px-4 flex items-center gap-2 text-sm font-semibold shadow-md hover:bg-primary/90 active:scale-[0.98] transition-all"
                >
                  Compare strategies
                  <Icon icon="lucide:arrow-right" className="text-lg" />
                </button>
              </div>
            </div>

            {/* Workspace Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column: Eligible Orders */}
              <div className="lg:col-span-3">
                <EligibleOrdersList
                  orders={filteredOrders}
                  selectedOrderId={selectedOrderId}
                  onOrderSelect={handleOrderSelect}
                  filterQuery={orderFilterQuery}
                  onFilterChange={handleOrderFilterChange}
                  visibleCount={visibleOrdersCount}
                  onLoadMore={handleLoadMoreOrders}
                  totalCount={MOCK_ORDERS.length}
                />
              </div>

              {/* Middle Column: Routing Canvas */}
              <div className="lg:col-span-6">
                <RoutingCanvas
                  zoomLevel={zoomLevel}
                  onZoomIn={handleZoomIn}
                  onZoomOut={handleZoomOut}
                  selectedOrder={selectedOrder}
                />
              </div>

              {/* Right Column: Scenario Details & Warnings */}
              <aside className="lg:col-span-3 space-y-4">
                <ScenarioDetails
                  selectedOrder={selectedOrder}
                  onBuildPlan={handleBuildDeliveryPlan}
                  isBuilding={isBuildingPlan}
                  planBuilt={planBuilt}
                />

                <WarningBanner
                  message={
                    selectedOrder?.statusType === 'warning'
                      ? 'This order contains items with unverified weights. Please confirm physical measurements before dispatch.'
                      : 'One brake-disc weight is system estimated. Confirm the pickup measurement before assignment.'
                  }
                />
              </aside>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default DeliveryPlanningWorkspace;