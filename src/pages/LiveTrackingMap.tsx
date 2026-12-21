import { Modal } from '../components/ui';
import { Select } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';

// --- TYPES & INTERFACES ---

interface Shipment {
  id: string;
  driverName: string;
  vehicle: string;
  zone: string;
  route: string;
  priority: 'high' | 'medium' | 'low';
  status: 'LIVE' | 'LAST KNOWN' | 'DELAYED' | 'UNAVAILABLE';
  currentStop: string;
  remainingStops: number;
  eta: string;
  lastUpdate: string;
  description: string;
  // Map positioning (percentages for illustrative map)
  mapX: number;
  mapY: number;
  routePoints?: { x: number; y: number }[];
}

interface SidebarProps {
  activeNavigation: string;
  onNavigationClick: (nav: string) => void;
}

interface HeaderProps {
  lastRefresh: string;
  onRefresh: () => void;
  onOpenExceptions: () => void;
  isRefreshing: boolean;
}

interface MapFiltersProps {
  driverFilter: string;
  vehicleFilter: string;
  zoneFilter: string;
  routeFilter: string;
  priorityFilter: string;
  onFilterChange: (filterType: string, value: string) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  zoomLevel: number;
}

interface LiveMapProps {
  shipments: Shipment[];
  selectedShipmentId: string;
  onShipmentSelect: (id: string) => void;
  zoomLevel: number;
}

interface ShipmentCardProps {
  shipment: Shipment;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

interface ActiveShipmentsListProps {
  shipments: Shipment[];
  selectedShipmentId: string;
  onShipmentSelect: (id: string) => void;
}

interface ExceptionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  exceptions: Shipment[];
  onSelectShipment: (id: string) => void;
}

// --- MOCK DATA ---

const MOCK_SHIPMENTS: Shipment[] = [
  {
    id: 'CM-LAG-2184',
    driverName: 'Michael Eze',
    vehicle: 'Van 12',
    zone: 'Lekki',
    route: 'Lekki-Ajah',
    priority: 'high',
    status: 'LIVE',
    currentStop: 'Admiralty Way',
    remainingStops: 1,
    eta: '12:45',
    lastUpdate: '10:24 WAT',
    description: 'Lekki Phase 1',
    mapX: 35,
    mapY: 38,
    routePoints: [
      { x: 15, y: 20 },
      { x: 35, y: 38 },
      { x: 50, y: 45 }
    ]
  },
  {
    id: 'CM-LAG-2212',
    driverName: 'Amina Bello',
    vehicle: 'Bike 07',
    zone: 'Mainland',
    route: 'Yaba-Surulere',
    priority: 'medium',
    status: 'LAST KNOWN',
    currentStop: 'Ojuelegba',
    remainingStops: 2,
    eta: '13:15',
    lastUpdate: '24 min ago',
    description: 'Yaba → Surulere',
    mapX: 75,
    mapY: 28,
    routePoints: [
      { x: 60, y: 15 },
      { x: 75, y: 28 },
      { x: 85, y: 40 }
    ]
  },
  {
    id: 'CM-LAG-2196',
    driverName: 'Tunde Lawal',
    vehicle: 'Van 04',
    zone: 'Lekki',
    route: 'Lekki-Ajah',
    priority: 'high',
    status: 'DELAYED',
    currentStop: 'Lekki toll corridor',
    remainingStops: 1,
    eta: 'ETA at risk',
    lastUpdate: '10:15 WAT',
    description: 'Ajah',
    mapX: 88,
    mapY: 75,
    routePoints: [
      { x: 70, y: 50 },
      { x: 88, y: 75 }
    ]
  },
  {
    id: 'CM-LAG-2227',
    driverName: 'Ngozi Eze',
    vehicle: 'Van 09',
    zone: 'Ikeja',
    route: 'Ikeja-Maryland',
    priority: 'low',
    status: 'UNAVAILABLE',
    currentStop: 'Maryland',
    remainingStops: 0,
    eta: 'N/A',
    lastUpdate: 'Location unavailable',
    description: 'Maryland',
    mapX: 25,
    mapY: 78,
    routePoints: [
      { x: 10, y: 60 },
      { x: 25, y: 78 }
    ]
  },
  {
    id: 'CM-LAG-2301',
    driverName: 'Babajide Sanwo',
    vehicle: 'Van 02',
    zone: 'Ikeja',
    route: 'Ikeja-Maryland',
    priority: 'medium',
    status: 'LIVE',
    currentStop: 'Ikeja City Mall',
    remainingStops: 3,
    eta: '14:00',
    lastUpdate: 'Just now',
    description: 'Ikeja GRA',
    mapX: 18,
    mapY: 15,
    routePoints: [
      { x: 5, y: 10 },
      { x: 18, y: 15 }
    ]
  },
  {
    id: 'CM-LAG-2405',
    driverName: 'Chioma Nwachukwu',
    vehicle: 'Bike 03',
    zone: 'Mainland',
    route: 'Gbagada-Yaba',
    priority: 'low',
    status: 'LIVE',
    currentStop: 'Gbagada Phase 2',
    remainingStops: 1,
    eta: '11:30',
    lastUpdate: '2 min ago',
    description: 'Gbagada',
    mapX: 48,
    mapY: 52,
    routePoints: [
      { x: 30, y: 40 },
      { x: 48, y: 52 }
    ]
  }
];

// --- SUB-COMPONENTS ---

const Sidebar: React.FC<SidebarProps> = ({ activeNavigation, onNavigationClick }) => {
  const navItems = [
    { name: 'Overview', icon: 'lucide:layout-dashboard', link: 'Logistics Overview' },
    { name: 'Dispatch Management', icon: 'lucide:send', link: 'Dispatch Board' },
    { name: 'Live Tracking', icon: 'lucide:activity', link: 'Live Tracking Map' },
    { name: 'Route Optimization', icon: 'lucide:map', link: 'Route Planning Workspace' },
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
          const isActive = activeNavigation === item.link;
          return (
            <button
              key={item.name}
              onClick={() => onNavigationClick(item.link)}
              className={`w-full min-h-11 rounded-lg px-3 flex items-center gap-3 font-semibold transition-colors text-left ${
                isActive
                  ? 'bg-secondary text-secondary-foreground'
                  : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
              }`}
            >
              <Icon icon={item.icon} className="w-5 h-5" />
              {item.name}
            </button>
          );
        })}
      </nav>
      <div className="mt-auto rounded-xl bg-secondary p-4">
        <p className="text-xs font-semibold text-secondary-foreground">LOCATION POLICY</p>
        <p className="mt-1 text-sm font-heading font-bold text-secondary-foreground">Illustrative states only</p>
        <p className="mt-1 text-xs text-muted-foreground">No GPS feed connected to this prototype.</p>
      </div>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({ lastRefresh, onRefresh, onOpenExceptions, isRefreshing }) => {
  return (
    <header className="h-20 border-b border-border bg-card px-7 flex items-center justify-between">
      <div>
        <p className="text-xs text-muted-foreground">Operations / Live tracking</p>
        <h1 className="text-2xl font-heading font-bold mt-1 text-foreground">Live Tracking Map</h1>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={onRefresh}
          disabled={isRefreshing}
          className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold flex items-center gap-2 hover:bg-muted/50 transition-colors disabled:opacity-50"
        >
          <Icon icon="lucide:refresh-cw" className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          {isRefreshing ? 'Refreshing...' : `Last refresh: ${lastRefresh}`}
        </button>
        <button
          onClick={onOpenExceptions}
          className="min-h-11 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-semibold hover:bg-primary/90 transition-colors"
        >
          Open exceptions
        </button>
      </div>
    </header>
  );
};

const MapFilters: React.FC<MapFiltersProps> = ({
  driverFilter,
  vehicleFilter,
  zoneFilter,
  routeFilter,
  priorityFilter,
  onFilterChange,
  onZoomIn,
  onZoomOut,
  zoomLevel
}) => {
  return (
    <div className="p-4 border-b border-border flex flex-wrap gap-3 items-center bg-card">
      {/* Driver Filter */}
      <div className="relative">
        <Select
          value={driverFilter}
          onChange={(e) => onFilterChange('driver', e.target.value)}
          className="appearance-none min-h-10 rounded-lg bg-secondary text-secondary-foreground pl-3 pr-8 text-sm font-semibold border-none focus:ring-2 focus:ring-primary cursor-pointer"
        >
          <option value="all">All drivers</option>
          <option value="Michael Eze">Michael Eze</option>
          <option value="Amina Bello">Amina Bello</option>
          <option value="Tunde Lawal">Tunde Lawal</option>
          <option value="Ngozi Eze">Ngozi Eze</option>
          <option value="Babajide Sanwo">Babajide Sanwo</option>
          <option value="Chioma Nwachukwu">Chioma Nwachukwu</option>
        </Select>
        <Icon icon="lucide:chevron-down" className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-secondary-foreground w-4 h-4" />
      </div>

      {/* Vehicle Filter */}
      <div className="relative">
        <Select
          value={vehicleFilter}
          onChange={(e) => onFilterChange('vehicle', e.target.value)}
          className="appearance-none min-h-10 rounded-lg border border-border pl-3 pr-8 text-sm font-semibold bg-card text-foreground focus:ring-2 focus:ring-primary cursor-pointer"
        >
          <option value="all">All vehicles</option>
          <option value="Van 12">Van 12</option>
          <option value="Bike 07">Bike 07</option>
          <option value="Van 04">Van 04</option>
          <option value="Van 09">Van 09</option>
          <option value="Van 02">Van 02</option>
          <option value="Bike 03">Bike 03</option>
        </Select>
        <Icon icon="lucide:chevron-down" className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground w-4 h-4" />
      </div>

      {/* Zone Filter */}
      <div className="relative">
        <Select
          value={zoneFilter}
          onChange={(e) => onFilterChange('zone', e.target.value)}
          className="appearance-none min-h-10 rounded-lg border border-border pl-3 pr-8 text-sm font-semibold bg-card text-foreground focus:ring-2 focus:ring-primary cursor-pointer"
        >
          <option value="all">All Lagos zones</option>
          <option value="Lekki">Lekki</option>
          <option value="Mainland">Mainland</option>
          <option value="Ikeja">Ikeja</option>
        </Select>
        <Icon icon="lucide:chevron-down" className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground w-4 h-4" />
      </div>

      {/* Route Filter */}
      <div className="relative">
        <Select
          value={routeFilter}
          onChange={(e) => onFilterChange('route', e.target.value)}
          className="appearance-none min-h-10 rounded-lg border border-border pl-3 pr-8 text-sm font-semibold bg-card text-foreground focus:ring-2 focus:ring-primary cursor-pointer"
        >
          <option value="all">Active routes</option>
          <option value="Lekki-Ajah">Lekki-Ajah</option>
          <option value="Yaba-Surulere">Yaba-Surulere</option>
          <option value="Ikeja-Maryland">Ikeja-Maryland</option>
          <option value="Gbagada-Yaba">Gbagada-Yaba</option>
        </Select>
        <Icon icon="lucide:chevron-down" className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground w-4 h-4" />
      </div>

      {/* Priority Filter */}
      <div className="relative">
        <Select
          value={priorityFilter}
          onChange={(e) => onFilterChange('priority', e.target.value)}
          className="appearance-none min-h-10 rounded-lg border border-border pl-3 pr-8 text-sm font-semibold bg-card text-foreground focus:ring-2 focus:ring-primary cursor-pointer"
        >
          <option value="all">Priority: all</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </Select>
        <Icon icon="lucide:chevron-down" className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground w-4 h-4" />
      </div>

      {/* Zoom Controls */}
      <div className="ml-auto flex gap-1 items-center">
        <span className="text-xs text-muted-foreground mr-2">Zoom: {zoomLevel}%</span>
        <button
          onClick={onZoomIn}
          className="h-10 w-10 rounded-lg border border-border font-bold flex items-center justify-center hover:bg-muted/50 transition-colors"
          title="Zoom In"
        >
          +
        </button>
        <button
          onClick={onZoomOut}
          className="h-10 w-10 rounded-lg border border-border font-bold flex items-center justify-center hover:bg-muted/50 transition-colors"
          title="Zoom Out"
        >
          −
        </button>
      </div>
    </div>
  );
};

const LiveMap: React.FC<LiveMapProps> = ({ shipments, selectedShipmentId, onShipmentSelect, zoomLevel }) => {
  // Calculate scale based on zoom level (100% is base)
  const scale = zoomLevel / 100;

  return (
    <div className="h-[620px] bg-muted relative overflow-hidden flex items-center justify-center">
      {/* Map Container with Zoom Scale */}
      <div
        className="absolute inset-0 transition-transform duration-300 ease-out origin-center"
        style={{ transform: `scale(${scale})` }}
      >
        {/* Simulated Map Background Grid/Lines */}
        <div className="absolute inset-7 rounded-xl border border-border bg-card shadow-inner overflow-hidden">
          {/* Grid lines */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

          {/* Simulated Lagos Lagoon / Water Body */}
          <div className="absolute bottom-0 right-0 w-[40%] h-[35%] bg-blue-50/50 rounded-tl-[120px] border-l border-t border-blue-100 flex items-center justify-center">
            <span className="text-[10px] text-blue-300 font-semibold tracking-widest uppercase">Lagos Lagoon</span>
          </div>

          {/* Render Route Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {shipments.map((shipment) => {
              if (!shipment.routePoints || shipment.routePoints.length < 2) return null;
              const isSelected = shipment.id === selectedShipmentId;

              // Build SVG path
              const pathData = shipment.routePoints
                .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${(p.x / 100) * 800} ${(p.y / 100) * 500}`)
                .join(' ');

              let strokeColor = 'var(--primary)';
              if (shipment.status === 'DELAYED') strokeColor = 'var(--destructive)';
              if (shipment.status === 'LAST KNOWN') strokeColor = 'var(--secondary-text)';
              if (shipment.status === 'UNAVAILABLE') strokeColor = 'var(--border)';

              return (
                <g key={`route-${shipment.id}`}>
                  <path
                    d={pathData}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth={isSelected ? 5 : 3}
                    strokeDasharray={shipment.status === 'LAST KNOWN' ? '5,5' : 'none'}
                    className="transition-all duration-300"
                    opacity={isSelected ? 1 : 0.4}
                  />
                  {/* Pulse effect for selected active route */}
                  {isSelected && shipment.status === 'LIVE' && (
                    <path
                      d={pathData}
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth={10}
                      className="animate-pulse"
                      opacity={0.2}
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* Render Interactive Markers */}
          {shipments.map((shipment) => {
            const isSelected = shipment.id === selectedShipmentId;

            // Status styling
            let badgeBg = 'bg-secondary text-secondary-foreground';
            let iconName = 'lucide:truck';

            if (shipment.status === 'LIVE') {
              badgeBg = 'bg-primary text-primary-foreground';
            } else if (shipment.status === 'LAST KNOWN') {
              badgeBg = 'bg-secondary text-secondary-foreground';
              iconName = 'lucide:map-pin';
            } else if (shipment.status === 'DELAYED') {
              badgeBg = 'bg-destructive text-destructive-foreground';
              iconName = 'lucide:circle-alert';
            } else if (shipment.status === 'UNAVAILABLE') {
              badgeBg = 'bg-muted text-muted-foreground border border-border';
              iconName = 'lucide:help-circle';
            }

            return (
              <button
                key={shipment.id}
                onClick={() => onShipmentSelect(shipment.id)}
                className={`absolute transition-all duration-300 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10 ${
                  isSelected ? 'scale-110 z-20' : 'hover:scale-105'
                }`}
                style={{ left: `${shipment.mapX}%`, top: `${shipment.mapY}%` }}
              >
                {/* Tooltip / Label */}
                <div className={`rounded-full px-3 py-1.5 text-xs font-bold shadow-md flex items-center gap-1.5 whitespace-nowrap ${badgeBg} ${
                  isSelected ? 'ring-4 ring-primary/30' : ''
                }`}>
                  <Icon icon={iconName} className="w-3.5 h-3.5" />
                  <span>{shipment.driverName.split(' ')[0]} ({shipment.vehicle})</span>
                </div>

                {/* Small indicator dot below label */}
                <div className={`w-3 h-3 rounded-full border-2 border-white shadow-sm mt-1 ${
                  shipment.status === 'LIVE' ? 'bg-primary' :
                  shipment.status === 'DELAYED' ? 'bg-destructive' :
                  shipment.status === 'LAST KNOWN' ? 'bg-secondary-text' : 'bg-muted-foreground'
                }`} />
              </button>
            );
          })}
        </div>
      </div>

      {/* Map Legend */}
      <div className="absolute bottom-5 left-5 rounded-lg bg-card border border-border p-3 text-xs shadow-md z-10">
        <div className="flex gap-3">
          <span className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-primary"></span>Active route
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-secondary-text"></span>Last Known
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-destructive"></span>Delayed
          </span>
        </div>
        <p className="mt-1 text-muted-foreground">Route shapes are illustrative, not verified road telemetry.</p>
      </div>
    </div>
  );
};

const ShipmentCard: React.FC<ShipmentCardProps> = ({ shipment, isSelected, onSelect }) => {
  let statusBadgeColor = 'text-muted-foreground';
  if (shipment.status === 'LIVE') statusBadgeColor = 'text-tertiary';
  if (shipment.status === 'LAST KNOWN') statusBadgeColor = 'text-primary';
  if (shipment.status === 'DELAYED') statusBadgeColor = 'text-destructive';

  return (
    <button
      onClick={() => onSelect(shipment.id)}
      className={`w-full text-left block rounded-xl p-4 transition-all duration-200 border ${
        isSelected
          ? 'bg-secondary border-primary/30 shadow-sm'
          : 'border-border bg-card hover:bg-muted/30'
      }`}
    >
      <div className="flex justify-between items-start">
        <p className={`text-sm font-semibold ${isSelected ? 'text-secondary-foreground' : 'text-foreground'}`}>
          {shipment.driverName} · {shipment.vehicle}
        </p>
        <span className={`text-xs font-bold ${statusBadgeColor}`}>{shipment.status}</span>
      </div>
      <p className={`mt-1 text-xs ${isSelected ? 'text-secondary-foreground/80' : 'text-muted-foreground'}`}>
        {shipment.id} · {shipment.description}
      </p>

      <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
        <div>
          <p className="text-muted-foreground">Current stop</p>
          <p className="font-semibold text-foreground truncate">{shipment.currentStop}</p>
        </div>
        <div>
          <p className="text-muted-foreground">Remaining</p>
          <p className="font-semibold text-foreground">
            {shipment.remainingStops > 0 ? `${shipment.remainingStops} stop${shipment.remainingStops > 1 ? 's' : ''} · ETA ${shipment.eta}` : 'Completed'}
          </p>
        </div>
      </div>

      <p className={`mt-3 text-xs ${isSelected ? 'text-secondary-foreground/70' : 'text-muted-foreground'}`}>
        Illustrative location state · reported {shipment.lastUpdate}
      </p>
    </button>
  );
};

const ActiveShipmentsList: React.FC<ActiveShipmentsListProps> = ({
  shipments,
  selectedShipmentId,
  onShipmentSelect
}) => {
  return (
    <aside className="col-span-3 rounded-xl border border-border bg-card overflow-hidden flex flex-col h-[680px]">
      <div className="p-5 border-b border-border shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-heading font-semibold text-foreground">Active shipments</h2>
            <p className="text-xs text-muted-foreground mt-1">Driver &amp; route rail · {shipments.length} shown</p>
          </div>
          <button className="h-9 w-9 rounded-lg bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors">
            <Icon icon="lucide:chevron-right" className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </div>
      <div className="p-3 space-y-3 overflow-y-auto flex-1">
        {shipments.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground text-sm">
            No active shipments match the selected filters.
          </div>
        ) : (
          shipments.map((shipment) => (
            <ShipmentCard
              key={shipment.id}
              shipment={shipment}
              isSelected={shipment.id === selectedShipmentId}
              onSelect={onShipmentSelect}
            />
          ))
        )}
      </div>
    </aside>
  );
};

const ExceptionsModal: React.FC<ExceptionsModalProps> = ({ isOpen, onClose, exceptions, onSelectShipment }) => {
  if (!isOpen) return null;

  return (
    <Modal onClose={onClose} label=" Active Exceptions &amp; Delays">
      <div className="bg-card rounded-xl border border-border max-w-2xl w-full overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-border flex justify-between items-center">
          <div>
            <h3 className="text-lg font-heading font-bold text-foreground flex items-center gap-2">
              <Icon icon="lucide:alert-triangle" className="text-destructive w-5 h-5" />
              Active Exceptions &amp; Delays
            </h3>
            <p className="text-xs text-muted-foreground mt-1">
              These shipments require immediate operational attention or driver contact.
            </p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-muted transition-colors">
            <Icon icon="lucide:x" className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
        <div className="p-6 space-y-4 max-h-[400px] overflow-y-auto">
          {exceptions.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">No active exceptions found.</p>
          ) : (
            exceptions.map((shipment) => (
              <div
                key={shipment.id}
                className="p-4 rounded-lg border border-destructive/20 bg-destructive/5 flex justify-between items-start gap-4"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold bg-destructive text-destructive-foreground px-2 py-0.5 rounded">
                      {shipment.status}
                    </span>
                    <span className="font-semibold text-sm text-foreground">
                      {shipment.driverName} ({shipment.vehicle})
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    ID: {shipment.id} · Route: {shipment.route}
                  </p>
                  <p className="text-sm text-foreground mt-2 font-medium">
                    Current Stop: {shipment.currentStop}
                  </p>
                  <p className="text-xs text-destructive mt-1">
                    {shipment.status === 'DELAYED'
                      ? 'ETA is currently at risk due to corridor congestion.'
                      : 'GPS signal lost. Driver contact required.'}
                  </p>
                </div>
                <button
                  onClick={() => {
                    onSelectShipment(shipment.id);
                    onClose();
                  }}
                  className="shrink-0 px-3 py-1.5 bg-card border border-border rounded-lg text-xs font-semibold hover:bg-muted transition-colors"
                >
                  Locate on Map
                </button>
              </div>
            ))
          )}
        </div>
        <div className="p-4 bg-muted/50 border-t border-border flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors"
          >
            Close Panel
          </button>
        </div>
      </div>
    </Modal>
  );
};

// --- MAIN COMPONENT ---

const LiveTrackingMap: React.FC = () => {
  // State variables
  const [selectedShipmentId, setSelectedShipmentId] = useState<string>('CM-LAG-2184');
  const [driverFilter, setDriverFilter] = useState<string>('all');
  const [vehicleFilter, setVehicleFilter] = useState<string>('all');
  const [zoneFilter, setZoneFilter] = useState<string>('all');
  const [routeFilter, setRouteFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [isExceptionsModalOpen, setIsExceptionsModalOpen] = useState<boolean>(false);
  const [activeNavigation, setActiveNavigation] = useState<string>('Live Tracking Map');
  const [lastRefresh, setLastRefresh] = useState<string>('10:24 WAT');
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  // Event Handlers
  const handleShipmentSelect = (id: string) => {
    setSelectedShipmentId(id);
  };

  const handleFilterChange = (filterType: string, value: string) => {
    if (filterType === 'driver') setDriverFilter(value);
    if (filterType === 'vehicle') setVehicleFilter(value);
    if (filterType === 'zone') setZoneFilter(value);
    if (filterType === 'route') setRouteFilter(value);
    if (filterType === 'priority') setPriorityFilter(value);
  };

  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(prev + 10, 150));
  };

  const handleZoomOut = () => {
    setZoomLevel((prev) => Math.max(prev - 10, 70));
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      const now = new Date();
      const timeString = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }) + ' WAT';
      setLastRefresh(timeString);
      setIsRefreshing(false);
    }, 1200);
  };

  const handleOpenExceptions = () => {
    setIsExceptionsModalOpen(true);
  };

  const handleNavigationClick = (nav: string) => {
    setActiveNavigation(nav);
  };

  // Filter logic
  const filteredShipments = MOCK_SHIPMENTS.filter((shipment) => {
    if (driverFilter !== 'all' && shipment.driverName !== driverFilter) return false;
    if (vehicleFilter !== 'all' && shipment.vehicle !== vehicleFilter) return false;
    if (zoneFilter !== 'all' && shipment.zone !== zoneFilter) return false;
    if (routeFilter !== 'all' && shipment.route !== routeFilter) return false;
    if (priorityFilter !== 'all' && shipment.priority !== priorityFilter) return false;
    return true;
  });

  // Extract exceptions (DELAYED or UNAVAILABLE)
  const exceptions = MOCK_SHIPMENTS.filter(
    (shipment) => shipment.status === 'DELAYED' || shipment.status === 'UNAVAILABLE'
  );

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative">
      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar activeNavigation={activeNavigation} onNavigationClick={handleNavigationClick} />

        {/* Main Content Area */}
        <main className="flex-1 overflow-hidden flex flex-col">
          {/* Header */}
          <Header
            lastRefresh={lastRefresh}
            onRefresh={handleRefresh}
            onOpenExceptions={handleOpenExceptions}
            isRefreshing={isRefreshing}
          />

          {/* Sub-header / Status Badges */}
          <div className="p-6 max-w-[1680px] w-full mx-auto flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-5">
              <p className="text-sm text-muted-foreground">
                Lagos active-delivery command view · Tracking status is explicitly labelled by availability; timestamps below are illustrative operational examples.
              </p>
              <div className="flex gap-2 text-xs">
                <span className="rounded-full bg-tertiary text-tertiary-foreground px-3 py-2 font-semibold">
                  Live location state
                </span>
                <span className="rounded-full bg-secondary text-secondary-foreground px-3 py-2 font-semibold">
                  Last-known state
                </span>
                <span className="rounded-full bg-muted text-muted-foreground px-3 py-2 font-semibold">
                  Unavailable state
                </span>
              </div>
            </div>

            {/* Main Grid: Map & Shipments List */}
            <div className="grid grid-cols-12 gap-5 items-start">
              {/* Map Section */}
              <section className="col-span-9 rounded-xl border border-border bg-card overflow-hidden flex flex-col">
                <MapFilters
                  driverFilter={driverFilter}
                  vehicleFilter={vehicleFilter}
                  zoneFilter={zoneFilter}
                  routeFilter={routeFilter}
                  priorityFilter={priorityFilter}
                  onFilterChange={handleFilterChange}
                  onZoomIn={handleZoomIn}
                  onZoomOut={handleZoomOut}
                  zoomLevel={zoomLevel}
                />
                <LiveMap
                  shipments={filteredShipments}
                  selectedShipmentId={selectedShipmentId}
                  onShipmentSelect={handleShipmentSelect}
                  zoomLevel={zoomLevel}
                />
              </section>

              {/* Active Shipments Sidebar */}
              <ActiveShipmentsList
                shipments={filteredShipments}
                selectedShipmentId={selectedShipmentId}
                onShipmentSelect={handleShipmentSelect}
              />
            </div>
          </div>
        </main>
      </div>

      {/* Exceptions Modal */}
      <ExceptionsModal
        isOpen={isExceptionsModalOpen}
        onClose={() => setIsExceptionsModalOpen(false)}
        exceptions={exceptions}
        onSelectShipment={handleShipmentSelect}
      />
    </div>
  );
};

export default LiveTrackingMap;