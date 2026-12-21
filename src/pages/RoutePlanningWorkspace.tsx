import { Modal, NotificationRegion } from '../components/ui';
import { Input, Badge } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';

// --- TYPES & INTERFACES ---
interface Stop {
  id: string;
  sequence: number;
  time: string;
  name: string;
  type: 'Start' | 'Pickup' | 'Delivery';
  address: string;
  status: string;
  statusType: 'primary' | 'success' | 'danger' | 'warning' | '';
}

interface Plan {
  id: string;
  name: string;
  departure: string;
  deadline: string;
  vehicle: string;
  stopsCount: number;
  distance: string;
  duration: string;
  totalLoad: string;
  capacityUtilization: number;
  estimatedCost: string;
}

// --- SUB-COMPONENTS ---

// 1. Sidebar Component
interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { name: 'Overview', icon: 'lucide:layout-dashboard' },
    { name: 'Orders & Shipments', icon: 'lucide:package' },
    { name: 'Delivery Planning', icon: 'lucide:route' },
    { name: 'Pickup Management', icon: 'lucide:map-pin' },
    { name: 'Route Optimization', icon: 'lucide:map' },
    { name: 'Live Tracking', icon: 'lucide:activity' },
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

      <nav className="space-y-5 text-sm flex-1">
        <div>
          <p className="px-3 mb-2 text-xs font-semibold text-muted-foreground tracking-wider">OPERATIONS</p>
          <div className="space-y-1">
            {menuItems.map((item) => {
              const isActive = activeTab === item.name;
              return (
                <button
                  key={item.name}
                  onClick={() => setActiveTab(item.name)}
                  className={`w-full min-h-10 px-3 rounded-lg flex items-center gap-3 transition-colors text-left ${
                    isActive
                      ? 'bg-secondary text-secondary-foreground font-semibold'
                      : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                  }`}
                >
                  <Icon icon={item.icon} className="text-lg" />
                  {item.name}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <div className="mt-auto rounded-xl bg-secondary p-4">
        <p className="text-xs font-semibold text-secondary-foreground">ESTIMATE NOTICE</p>
        <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
          Map and traffic values are illustrative routing estimates.
        </p>
      </div>
    </aside>
  );
};

// 2. Header Component
interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onNotificationClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ searchQuery, onSearchChange, onNotificationClick }) => {
  return (
    <header className="h-20 border-b border-border bg-card px-7 flex items-center justify-between">
      <div className="text-sm text-muted-foreground">
        Operations <span className="px-2">/</span>
        <span className="font-medium text-foreground">Route optimization</span>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative h-11 w-80 rounded-lg border border-input bg-background px-3 flex items-center gap-2 text-sm text-muted-foreground focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
          <Icon icon="lucide:search" className="text-lg shrink-0" />
          <Input
            type="text"
            placeholder="Search route, stop, driver…"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground"
          />
        </div>

        <button
          onClick={onNotificationClick}
          className="h-11 w-11 rounded-lg border border-border flex items-center justify-center hover:bg-muted/50 transition-colors relative"
        >
          <Icon icon="lucide:bell" className="text-lg text-foreground" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-destructive rounded-full"></span>
        </button>

        <div className="flex items-center gap-2 pl-2 border-l border-border">
          <div className="h-9 w-9 rounded-full bg-accent flex items-center justify-center text-sm font-semibold text-accent-foreground">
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

// 3. RouteStopCard Component
interface RouteStopCardProps {
  stop: Stop;
  index: number;
  onDragStart: (e: React.DragEvent, index: number) => void;
  onDragOver: (e: React.DragEvent, index: number) => void;
  onDragEnd: () => void;
  draggedIndex: number | null;
}

const RouteStopCard: React.FC<RouteStopCardProps> = ({
  stop,
  index,
  onDragStart,
  onDragOver,
  onDragEnd,
  draggedIndex,
}) => {
  const getStatusColorClass = (type: string) => {
    switch (type) {
      case 'primary':
        return 'text-primary';
      case 'success':
        return 'text-success';
      case 'danger':
        return 'text-destructive';
      case 'warning':
        return 'text-warning';
      default:
        return 'text-muted-foreground';
    }
  };

  const isDragging = draggedIndex === index;

  return (
    <article
      draggable
      onDragStart={(e) => onDragStart(e, index)}
      onDragOver={(e) => onDragOver(e, index)}
      onDragEnd={onDragEnd}
      className={`rounded-lg border p-3 cursor-grab active:cursor-grabbing transition-all duration-200 ${
        isDragging
          ? 'border-primary bg-secondary/50 opacity-50 scale-95 shadow-inner'
          : 'border-border bg-card hover:border-primary/50 hover:shadow-sm'
      }`}
    >
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="cursor-move text-muted-foreground hover:text-foreground mr-1">
            <Icon icon="lucide:grip-vertical" className="w-4 h-4" />
          </span>
          <Badge
            className={`h-6 w-6 rounded-full text-xs flex items-center justify-center font-bold ${
              stop.type === 'Delivery'
                ? 'bg-success text-success-foreground'
                : 'bg-primary text-primary-foreground'
            }`}
          >
            {stop.sequence}
          </Badge>
          <span className="text-xs font-semibold px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
            {stop.type}
          </span>
        </div>
        <span className="text-xs text-muted-foreground font-mono">{stop.time}</span>
      </div>

      <p className="mt-2 text-sm font-semibold text-foreground">{stop.name}</p>
      <p className="mt-1 text-xs text-muted-foreground">{stop.address}</p>

      {stop.status && (
        <p className={`mt-2 text-xs font-semibold ${getStatusColorClass(stop.statusType)}`}>
          {stop.status}
        </p>
      )}
    </article>
  );
};

// 4. RouteStopsList Component
interface RouteStopsListProps {
  stops: Stop[];
  onReorder: (draggedIdx: number, targetIdx: number) => void;
}

const RouteStopsList: React.FC<RouteStopsListProps> = ({ stops, onReorder }) => {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;
    onReorder(draggedIndex, index);
    setDraggedIndex(index);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  return (
    <section className="col-span-12 lg:col-span-3 rounded-xl border border-border bg-card overflow-hidden flex flex-col h-[680px]">
      <div className="p-4 border-b border-border shrink-0">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-lg font-heading font-semibold text-foreground">Route stops</h2>
            <p className="text-xs text-muted-foreground">Drag handles to adjust sequence</p>
          </div>
          <Badge className="rounded-full bg-secondary text-secondary-foreground px-2.5 py-1 text-xs font-semibold">
            {stops.length} stops
          </Badge>
        </div>
      </div>
      <div className="p-3 space-y-3 overflow-y-auto flex-1 custom-scrollbar">
        {stops.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6">
            <Icon icon="lucide:map-pin-off" className="text-4xl text-muted-foreground mb-2" />
            <p className="text-sm font-medium text-muted-foreground">No stops match your search</p>
          </div>
        ) : (
          stops.map((stop, index) => (
            <RouteStopCard
              key={stop.id}
              stop={stop}
              index={index}
              onDragStart={handleDragStart}
              onDragOver={handleDragOver}
              onDragEnd={handleDragEnd}
              draggedIndex={draggedIndex}
            />
          ))
        )}
      </div>
    </section>
  );
};

// 5. RouteCanvas Component
interface RouteCanvasProps {
  zoomLevel: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
}

const RouteCanvas: React.FC<RouteCanvasProps> = ({ zoomLevel, onZoomIn, onZoomOut }) => {
  const [mapLayer, setMapLayer] = useState<'streets' | 'satellite' | 'terrain'>('streets');

  // Dynamic scaling factor based on zoom level
  const scale = zoomLevel / 12;

  return (
    <section className="col-span-12 lg:col-span-6 rounded-xl border border-border bg-card overflow-hidden flex flex-col h-[680px]">
      <div className="p-4 border-b border-border flex justify-between items-center shrink-0">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Lagos route canvas</h2>
          <p className="text-xs text-muted-foreground">
            Illustrative road-following route · Traffic refreshed just now
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onZoomOut}
            disabled={zoomLevel <= 8}
            className="h-9 w-9 rounded-lg border border-border flex items-center justify-center hover:bg-muted/50 disabled:opacity-50 transition-colors"
            title="Zoom Out"
          >
            <Icon icon="lucide:minus" />
          </button>
          <button
            onClick={onZoomIn}
            disabled={zoomLevel >= 18}
            className="h-9 w-9 rounded-lg border border-border flex items-center justify-center hover:bg-muted/50 disabled:opacity-50 transition-colors"
            title="Zoom In"
          >
            <Icon icon="lucide:plus" />
          </button>
          <button
            onClick={() =>
              setMapLayer((prev) =>
                prev === 'streets' ? 'satellite' : prev === 'satellite' ? 'terrain' : 'streets'
              )
            }
            className="h-9 w-9 rounded-lg border border-border flex items-center justify-center hover:bg-muted/50 transition-colors"
            title="Toggle Map Layer"
          >
            <Icon icon="lucide:layers" />
          </button>
        </div>
      </div>

      <div className="flex-1 bg-muted relative overflow-hidden select-none">
        {/* Map Background Grid / Satellite Simulation */}
        <div
          className="absolute inset-0 transition-all duration-500"
          style={{
            backgroundImage:
              mapLayer === 'satellite'
                ? 'radial-gradient(circle, #1e293b 10%, #0f172a 90%)'
                : mapLayer === 'terrain'
                ? 'radial-gradient(circle, #f1f5f9 10%, #cbd5e1 90%)'
                : 'radial-gradient(circle, #f8fafc 10%, #e2e8f0 90%)',
            transform: `scale(${scale})`,
            transformOrigin: 'center',
          }}
        >
          {/* Grid lines to simulate map coordinates */}
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        </div>

        {/* Interactive Route Paths */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none transition-transform duration-500"
          style={{
            transform: `scale(${scale})`,
            transformOrigin: 'center',
          }}
        >
          {/* Main Route Path */}
          <path
            d="M 100 120 Q 180 80 250 150 T 400 220 T 550 180 T 700 320"
            fill="none"
            stroke="var(--primary)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="8 4"
            className="animate-[dash_20s_linear_infinite]"
          />
          {/* Alternative Route Path */}
          <path
            d="M 100 120 Q 150 220 300 280 T 500 380 T 700 320"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="5 5"
            className="opacity-60"
          />
        </svg>

        {/* Map Markers (Positioned dynamically or statically to match the route) */}
        <div
          className="absolute inset-0 transition-transform duration-500"
          style={{
            transform: `scale(${scale})`,
            transformOrigin: 'center',
          }}
        >
          {/* Stop 0 */}
          <div className="absolute top-[100px] left-[80px] group">
            <div className="flex items-center gap-2 bg-primary text-primary-foreground px-3 py-1.5 rounded-full text-xs font-bold shadow-md hover:scale-105 transition-transform cursor-pointer">
              <span className="bg-white text-primary rounded-full w-4 h-4 flex items-center justify-center text-[10px]">0</span>
              <span>Ikeja Yard</span>
            </div>
          </div>

          {/* Stop 1 */}
          <div className="absolute top-[130px] left-[230px] group">
            <div className="flex items-center gap-2 bg-primary text-primary-foreground px-3 py-1.5 rounded-full text-xs font-bold shadow-md hover:scale-105 transition-transform cursor-pointer">
              <span className="bg-white text-primary rounded-full w-4 h-4 flex items-center justify-center text-[10px]">1</span>
              <span>Ikeja Parts</span>
            </div>
          </div>

          {/* Stop 2 */}
          <div className="absolute top-[200px] left-[380px] group">
            <div className="flex items-center gap-2 bg-primary text-primary-foreground px-3 py-1.5 rounded-full text-xs font-bold shadow-md hover:scale-105 transition-transform cursor-pointer">
              <span className="bg-white text-primary rounded-full w-4 h-4 flex items-center justify-center text-[10px]">2</span>
              <span>Maryland</span>
            </div>
          </div>

          {/* Stop 3 */}
          <div className="absolute top-[160px] left-[530px] group">
            <div className="flex items-center gap-2 bg-accent text-accent-foreground px-3 py-1.5 rounded-full text-xs font-bold shadow-md hover:scale-105 transition-transform cursor-pointer">
              <span className="bg-primary text-primary-foreground rounded-full w-4 h-4 flex items-center justify-center text-[10px]">3</span>
              <span>Gbagada</span>
            </div>
          </div>

          {/* Stop 4 */}
          <div className="absolute top-[300px] left-[650px] group">
            <div className="flex items-center gap-2 bg-success text-success-foreground px-3 py-1.5 rounded-full text-xs font-bold shadow-md hover:scale-105 transition-transform cursor-pointer">
              <span className="bg-white text-success rounded-full w-4 h-4 flex items-center justify-center text-[10px]">4</span>
              <span>Lekki Phase 1</span>
            </div>
          </div>
        </div>

        {/* Map Legend */}
        <div className="absolute bottom-4 left-4 rounded-lg bg-card border border-border p-3 shadow-md z-10">
          <p className="text-xs font-semibold text-foreground">Map legend</p>
          <div className="mt-2 flex flex-col gap-1.5 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-primary"></span>
              <span>Start / Pickup</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-success"></span>
              <span>Delivery</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-0.5 bg-primary border-t border-dashed border-primary"></span>
              <span>Est. road path</span>
            </div>
          </div>
        </div>

        {/* Map Alert Banner */}
        <div className="absolute top-4 right-4 rounded-lg bg-accent p-3 text-xs text-accent-foreground max-w-xs shadow-md flex items-start gap-2 z-10">
          <Icon icon="lucide:circle-alert" className="text-destructive text-base shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold">Oshodi–Lekki corridor</span> restricted 11:00–13:00
          </div>
        </div>
      </div>
    </section>
  );
};

// 6. DeliveryPlanDetails Component
interface DeliveryPlanDetailsProps {
  plan: Plan;
  onReviewDetails: () => void;
}

const DeliveryPlanDetails: React.FC<DeliveryPlanDetailsProps> = ({ plan, onReviewDetails }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <p className="text-xs font-semibold text-primary tracking-wider">SELECTED DELIVERY PLAN</p>
      <h2 className="mt-1 text-lg font-heading font-semibold text-foreground">
        {plan.id} · {plan.name}
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Departure {plan.departure} · Deadline {plan.deadline}
      </p>

      <div className="mt-5 space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Vehicle / driver</span>
          <span className="font-semibold text-foreground">{plan.vehicle}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Stops</span>
          <span className="font-semibold text-foreground">{plan.stopsCount}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Road distance</span>
          <span className="font-semibold text-foreground">{plan.distance}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Journey duration</span>
          <span className="font-semibold text-foreground">{plan.duration}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Total load</span>
          <span className="font-semibold text-foreground">{plan.totalLoad}</span>
        </div>
        <div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Capacity utilization</span>
            <span className="font-semibold text-foreground">{plan.capacityUtilization}%</span>
          </div>
          <div className="mt-2 h-2 rounded-full bg-muted overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${plan.capacityUtilization}%` }}
            ></div>
          </div>
        </div>
        <div className="flex justify-between border-t border-border pt-3">
          <span className="text-muted-foreground">Estimated route cost</span>
          <span className="font-bold text-foreground text-lg">{plan.estimatedCost}</span>
        </div>
      </div>

      <button
        onClick={onReviewDetails}
        className="mt-5 w-full min-h-11 rounded-lg bg-primary text-primary-foreground flex justify-center items-center text-sm font-semibold hover:bg-primary/90 transition-colors shadow-sm"
      >
        Review route details
      </button>
    </div>
  );
};

// 7. PlanningWarnings Component
const PlanningWarnings: React.FC = () => {
  return (
    <div className="rounded-xl bg-accent p-4 border border-accent-foreground/10">
      <div className="flex gap-2.5">
        <Icon icon="lucide:circle-alert" className="text-destructive text-xl shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-accent-foreground">Planning warnings</p>
          <ul className="mt-2 space-y-1.5 text-xs text-accent-foreground/90 list-disc pl-4">
            <li>Maryland traffic estimate is stale.</li>
            <li>Gbagada brake-disc weight is unverified.</li>
            <li>Restricted-road condition needs dispatcher review.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

// --- MODAL SUB-COMPONENTS ---

// 8. Compare Routes Modal
interface CompareRoutesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CompareRoutesModal: React.FC<CompareRoutesModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <Modal onClose={onClose} label="Compare Alternative Routes">
      <div className="bg-card rounded-xl border border-border max-w-2xl w-full p-6 shadow-xl">
        <div className="flex justify-between items-center border-b border-border pb-4">
          <h3 className="text-lg font-heading font-bold text-foreground">Compare Alternative Routes</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <Icon icon="lucide:x" className="text-xl" />
          </button>
        </div>

        <div className="mt-6 space-y-4">
          {/* Route Option 1 */}
          <div className="p-4 rounded-lg border-2 border-primary bg-secondary/30 flex justify-between items-center">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold bg-primary text-primary-foreground px-2 py-0.5 rounded">RECOMMENDED</span>
                <h4 className="font-semibold text-foreground">Route A (Oshodi Expressway)</h4>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Avoids major gridlock near Maryland. Smoother transit.</p>
              <div className="flex gap-4 mt-3 text-xs text-muted-foreground">
                <span>Distance: <strong className="text-foreground">46.8 km</strong></span>
                <span>Est. Time: <strong className="text-foreground">3h 35m</strong></span>
                <span>Cost: <strong className="text-foreground">₦21,400</strong></span>
              </div>
            </div>
            <button onClick={onClose} className="bg-primary text-primary-foreground px-3 py-1.5 rounded text-xs font-semibold hover:bg-primary/90">
              Selected
            </button>
          </div>

          {/* Route Option 2 */}
          <div className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors flex justify-between items-center">
            <div>
              <h4 className="font-semibold text-foreground">Route B (Ikorodu Road)</h4>
              <p className="text-xs text-muted-foreground mt-1">Shorter distance but high risk of traffic congestion.</p>
              <div className="flex gap-4 mt-3 text-xs text-muted-foreground">
                <span>Distance: <strong className="text-foreground">41.2 km</strong></span>
                <span>Est. Time: <strong className="text-foreground">4h 15m</strong></span>
                <span>Cost: <strong className="text-foreground">₦24,800</strong></span>
              </div>
            </div>
            <button onClick={onClose} className="border border-border text-foreground px-3 py-1.5 rounded text-xs font-semibold hover:bg-muted">
              Switch
            </button>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 rounded-lg border border-border text-sm font-semibold hover:bg-muted">
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
};

// 9. Review Details Modal
interface ReviewDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: Plan;
}

const ReviewDetailsModal: React.FC<ReviewDetailsModalProps> = ({ isOpen, onClose, plan }) => {
  if (!isOpen) return null;

  return (
    <Modal onClose={onClose} label="Route Details Breakdown">
      <div className="bg-card rounded-xl border border-border max-w-lg w-full p-6 shadow-xl">
        <div className="flex justify-between items-center border-b border-border pb-4">
          <h3 className="text-lg font-heading font-bold text-foreground">Route Details Breakdown</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <Icon icon="lucide:x" className="text-xl" />
          </button>
        </div>

        <div className="mt-6 space-y-4 text-sm">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground">Plan ID</p>
              <p className="font-semibold text-foreground mt-0.5">{plan.id}</p>
            </div>
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground">Driver</p>
              <p className="font-semibold text-foreground mt-0.5">{plan.vehicle}</p>
            </div>
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground">Total Distance</p>
              <p className="font-semibold text-foreground mt-0.5">{plan.distance}</p>
            </div>
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground">Total Duration</p>
              <p className="font-semibold text-foreground mt-0.5">{plan.duration}</p>
            </div>
          </div>

          <div className="border-t border-border pt-4">
            <h4 className="font-semibold text-foreground mb-2">Cost Breakdown</h4>
            <div className="space-y-2 text-xs text-muted-foreground">
              <div className="flex justify-between">
                <span>Fuel Estimate</span>
                <span className="font-semibold text-foreground">₦14,500</span>
              </div>
              <div className="flex justify-between">
                <span>Toll Gates (Lekki Link Bridge)</span>
                <span className="font-semibold text-foreground">₦1,200</span>
              </div>
              <div className="flex justify-between">
                <span>Driver Allowance</span>
                <span className="font-semibold text-foreground">₦5,700</span>
              </div>
              <div className="flex justify-between border-t border-border pt-2 text-sm font-bold text-foreground">
                <span>Total Estimated Cost</span>
                <span>{plan.estimatedCost}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button onClick={onClose} className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90">
            Done
          </button>
        </div>
      </div>
    </Modal>
  );
};

// --- MAIN COMPONENT ---
const RoutePlanningWorkspace: React.FC = () => {
  // State variables
  const [stops, setStops] = useState<Stop[]>([
    {
      id: '0',
      sequence: 0,
      time: '08:30',
      name: 'CADNA Ikeja dispatch yard',
      type: 'Start',
      address: '18 Acme Rd, Ogba',
      status: 'Van 12 position available',
      statusType: 'primary',
    },
    {
      id: '1',
      sequence: 1,
      time: '09:05–09:20',
      name: 'Ikeja Auto Parts Hub',
      type: 'Pickup',
      address: 'Chinedu Obi · +28.4 kg',
      status: 'Ready · 15 min service',
      statusType: 'success',
    },
    {
      id: '2',
      sequence: 2,
      time: '10:00–10:20',
      name: 'Maryland Motor Spares',
      type: 'Pickup',
      address: 'Kemi Eze · +45.6 kg',
      status: 'Traffic estimate stale 18 min',
      statusType: 'danger',
    },
    {
      id: '3',
      sequence: 3,
      time: '11:05–11:30',
      name: 'Gbagada Brake Centre',
      type: 'Pickup',
      address: 'Ayo Bello · +62.0 kg',
      status: 'Weight needs verification',
      statusType: 'warning',
    },
    {
      id: '4',
      sequence: 4,
      time: '13:15–13:30',
      name: 'Ifeanyi Okoro, Lekki Phase 1',
      type: 'Delivery',
      address: '−78.2 kg · Call ahead',
      status: '',
      statusType: '',
    },
  ]);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [zoomLevel, setZoomLevel] = useState<number>(12);
  const [selectedPlan] = useState<Plan>({
    id: 'PLAN-24019',
    name: 'Lekki run',
    departure: '08:30',
    deadline: '16:30',
    vehicle: '1.5T Van · Michael Eze',
    stopsCount: 6,
    distance: '46.8 km est.',
    duration: '3h 35m est.',
    totalLoad: '136.0 kg',
    capacityUtilization: 72,
    estimatedCost: '₦21,400',
  });

  const [activeTab, setActiveTab] = useState<string>('Route Optimization');

  // UI Feedback States
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isCompareOpen, setIsCompareOpen] = useState<boolean>(false);
  const [isReviewOpen, setIsReviewOpen] = useState<boolean>(false);

  // Toast helper
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Event Handlers
  const handleReorderStops = (draggedIdx: number, targetIdx: number) => {
    // Move only visible stops. Hidden stops keep their positions in the route.
    const visible = [...filteredStops];
    const [moved] = visible.splice(draggedIdx, 1);
    if (!moved) return;
    visible.splice(targetIdx, 0, moved);

    const visibleIds = new Set(visible.map((stop) => stop.id));
    let next = 0;
    setStops(stops.map((stop, sequence) =>
      visibleIds.has(stop.id) ? { ...visible[next++], sequence } : stop
    ));
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  const handleZoomIn = () => {
    if (zoomLevel < 18) setZoomLevel((prev) => prev + 1);
  };

  const handleZoomOut = () => {
    if (zoomLevel > 8) setZoomLevel((prev) => prev - 1);
  };

  const handleSaveRoute = () => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      showToast('Route sequence successfully saved and synced!');
    }, 1200);
  };

  const handleCompareRoutes = () => {
    setIsCompareOpen(true);
  };

  const handleReviewDetails = () => {
    setIsReviewOpen(true);
  };

  // Filtered stops based on search query
  const filteredStops = stops.filter(
    (stop) =>
      stop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stop.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stop.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative">
      {/* Toast Notification */}
      {toastMessage && (
        <NotificationRegion className="fixed bottom-5 right-5 bg-primary text-primary-foreground px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 z-50 animate-bounce">
          <Icon icon="lucide:check-circle" className="text-lg" />
          <span className="text-sm font-semibold">{toastMessage}</span>
        </NotificationRegion>
      )}

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Main Content Area */}
        <main className="flex-1 overflow-hidden flex flex-col">
          {/* Header */}
          <Header
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            onNotificationClick={() => showToast('No new notifications')}
          />

          {/* Workspace Body */}
          <div className="p-7 max-w-[1680px] w-full mx-auto flex-1 overflow-y-auto">
            {/* Page Title & Actions */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-sm text-primary font-semibold tracking-wider">
                  ROUTE OPTIMIZATION / REVIEW
                </p>
                <h1 className="mt-1 text-2xl font-heading font-bold text-foreground">
                  Route Planning Workspace
                </h1>
                <p className="mt-1 text-sm text-muted-foreground max-w-3xl">
                  Sequence Lagos multi-stop collections and deliveries. Road distance, timing and cost
                  are illustrative estimates for review.
                </p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={handleSaveRoute}
                  disabled={isSaving}
                  className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-muted transition-colors flex items-center gap-2 text-foreground disabled:opacity-50"
                >
                  {isSaving ? (
                    <>
                      <Icon icon="lucide:loader-2" className="animate-spin" />
                      Saving...
                    </>
                  ) : (
                    'Save route'
                  )}
                </button>
                <button
                  onClick={handleCompareRoutes}
                  className="min-h-11 rounded-lg bg-primary text-primary-foreground px-4 flex items-center gap-2 text-sm font-semibold shadow-md hover:bg-primary/90 transition-colors"
                >
                  Compare routes <Icon icon="lucide:arrow-right" />
                </button>
              </div>
            </div>

            {/* Workspace Grid */}
            <div className="grid grid-cols-12 gap-5">
              {/* Left Column: Route Stops List */}
              <RouteStopsList stops={filteredStops} onReorder={handleReorderStops} />

              {/* Middle Column: Lagos Route Canvas */}
              <RouteCanvas
                zoomLevel={zoomLevel}
                onZoomIn={handleZoomIn}
                onZoomOut={handleZoomOut}
              />

              {/* Right Column: Delivery Plan Details & Warnings */}
              <aside className="col-span-12 lg:col-span-3 space-y-4">
                <DeliveryPlanDetails plan={selectedPlan} onReviewDetails={handleReviewDetails} />
                <PlanningWarnings />
              </aside>
            </div>
          </div>
        </main>
      </div>

      {/* Modals */}
      <CompareRoutesModal isOpen={isCompareOpen} onClose={() => setIsCompareOpen(false)} />
      <ReviewDetailsModal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        plan={selectedPlan}
      />
    </div>
  );
};

export default RoutePlanningWorkspace;