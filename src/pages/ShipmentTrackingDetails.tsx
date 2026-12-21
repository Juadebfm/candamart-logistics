import { Modal as SharedModal } from '../components/ui';
import { Badge, Table, Select, Textarea } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

// ==========================================
// TYPES & INTERFACES
// ==========================================

interface TimelineEvent {
  id: string;
  title: string;
  time: string;
  description: string;
  status: 'completed' | 'active' | 'pending';
}

interface ShipmentData {
  id: string;
  orderId: string;
  status: string;
  sellersCount: number;
  destination: string;
  eta: string;
  completedPickups: string;
  remainingDeliveries: number;
  driverState: string;
  driverReportedTime: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  deliveryInstructions: string;
  driverName: string;
  driverImage: string;
  driverCertification: string;
  vehicle: string;
  timeline: TimelineEvent[];
}

interface SidebarProps {
  activeTab: string;
  onNavigate: (tab: string) => void;
}

interface HeaderProps {
  shipmentId: string;
  onReportIssue: () => void;
  onViewProofOfDelivery: () => void;
}

interface ShipmentHeaderProps {
  shipmentId: string;
  status: string;
  orderId: string;
  sellersCount: number;
  destination: string;
}

interface StatsGridProps {
  eta: string;
  completedPickups: string;
  remainingDeliveries: number;
  driverState: string;
  driverReportedTime: string;
}

interface RouteMapProps {
  onSimulateUpdate: () => void;
  isSimulating: boolean;
}

interface DeliveryTimelineProps {
  timeline: TimelineEvent[];
}

interface CustomerDestinationCardProps {
  name: string;
  address: string;
  phone: string;
  instructions: string;
  onCall: () => void;
}

interface DriverVehicleCardProps {
  name: string;
  image: string;
  certification: string;
  vehicle: string;
  lastStateTime: string;
}

interface PrivacyControlsCardProps {
  onToggleVisibility: () => void;
  isVisibleToCustomer: boolean;
}

interface NextStepCardProps {
  onViewProofOfDelivery: () => void;
}

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title: string;
}

// ==========================================
// MOCK DATA
// ==========================================

const INITIAL_SHIPMENT_DATA: ShipmentData = {
  id: 'CM-LAG-2184',
  orderId: 'CM-98421',
  status: 'Out for delivery',
  sellersCount: 3,
  destination: 'Lekki Phase 1, Lagos',
  eta: '12:45',
  completedPickups: '3 / 3',
  remainingDeliveries: 1,
  driverState: 'On route',
  driverReportedTime: '10:24 WAT',
  customerName: 'Chinwe Nwosu',
  customerPhone: '+234 806 310 8427',
  customerAddress: '14 Fola Osibo Street, Lekki Phase 1, Lagos',
  deliveryInstructions: 'Call at security gate. Confirm recipient OTP before handing over all sealed packages.',
  driverName: 'Michael Eze',
  driverImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80',
  driverCertification: 'Dispatch-certified driver',
  vehicle: 'Van 12 · Hiace',
  timeline: [
    {
      id: '1',
      title: 'Three seller pickups completed',
      time: '09:11–10:06 WAT',
      description: 'Ikeja, Maryland and Gbagada packages sealed; 14 packages and 126 kg recorded.',
      status: 'completed',
    },
    {
      id: '2',
      title: 'Dispatch released',
      time: '10:24 WAT',
      description: 'Michael Eze accepted Van 12, manifest and handling instructions.',
      status: 'completed',
    },
    {
      id: '3',
      title: 'On route to customer',
      time: 'Illustrative live-state update · 10:24',
      description: 'Last state indicates route progression; confirm with driver before customer communication.',
      status: 'active',
    },
    {
      id: '4',
      title: 'Delivery confirmation pending',
      time: 'ETA 12:45 WAT',
      description: 'Call customer on approach. OTP or approved recipient signature required.',
      status: 'pending',
    },
  ],
};

const OTHER_DISPATCHES = [
  { id: 'CM-LAG-2185', driver: 'Sani Bello', vehicle: 'Van 04', status: 'In Transit', destination: 'Ikeja', eta: '14:20' },
  { id: 'CM-LAG-2186', driver: 'Amara Okafor', vehicle: 'Van 09', status: 'Pending Pickup', destination: 'Surulere', eta: '15:40' },
  { id: 'CM-LAG-2187', driver: 'Tunde Bakare', vehicle: 'Van 15', status: 'Delivered', destination: 'Victoria Island', eta: '11:15' },
  { id: 'CM-LAG-2188', driver: 'Blessing Johnson', vehicle: 'Van 02', status: 'Out for delivery', destination: 'Yaba', eta: '13:10' },
];

// ==========================================
// HELPER SUB-COMPONENTS
// ==========================================

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onNavigate }) => {
  const navItems = [
    { name: 'Overview', icon: 'lucide:layout-dashboard' },
    { name: 'Dispatch Management', icon: 'lucide:send' },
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
      <nav className="space-y-1 text-sm flex-1">
        {navItems.map((item) => {
          const isActive = activeTab === item.name;
          return (
            <button
              key={item.name}
              onClick={() => onNavigate(item.name)}
              className={`w-full min-h-11 rounded-lg px-3 flex items-center gap-3 font-semibold transition-colors ${
                isActive
                  ? 'bg-secondary text-secondary-foreground'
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
        <p className="text-xs font-semibold text-secondary-foreground">TRACKING DISCLOSURE</p>
        <p className="mt-1 text-sm font-heading font-bold text-secondary-foreground">State-aware monitoring</p>
        <p className="mt-1 text-xs text-muted-foreground">Only authorized users see operational context.</p>
      </div>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({ shipmentId, onReportIssue, onViewProofOfDelivery }) => {
  return (
    <header className="h-20 border-b border-border bg-card px-7 flex items-center justify-between">
      <div className="text-sm text-muted-foreground flex items-center gap-2">
        <span className="text-primary font-semibold">Live tracking</span>
        <span>/</span>
        <span className="text-foreground font-semibold">{shipmentId}</span>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onReportIssue}
          className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold text-foreground hover:bg-muted transition-colors"
        >
          Report issue
        </button>
        <button
          onClick={onViewProofOfDelivery}
          className="min-h-11 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity"
        >
          <Icon icon="lucide:file-check" className="w-4 h-4" />
          View proof of delivery
        </button>
      </div>
    </header>
  );
};

const ShipmentHeader: React.FC<ShipmentHeaderProps> = ({
  shipmentId,
  status,
  orderId,
  sellersCount,
  destination,
}) => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
      <div>
        <div className="flex gap-3 items-center flex-wrap">
          <h1 className="text-2xl font-heading font-bold text-foreground">
            Shipment tracking · {shipmentId}
          </h1>
          <span className="rounded-full bg-primary text-primary-foreground px-3 py-1 text-sm font-semibold">
            {status}
          </span>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          Order {orderId} · Consolidated from {sellersCount} sellers · {destination}
        </p>
      </div>
      <div className="rounded-xl bg-accent p-4 max-w-sm border border-pink-200">
        <p className="text-xs font-semibold text-accent-foreground">LOCATION STATE: ILLUSTRATIVE LIVE</p>
        <p className="mt-1 text-xs text-accent-foreground/90">
          This static prototype demonstrates a live-state label only. It is not connected to a real GPS or driver-device feed.
        </p>
      </div>
    </div>
  );
};

const StatsGrid: React.FC<StatsGridProps> = ({
  eta,
  completedPickups,
  remainingDeliveries,
  driverState,
  driverReportedTime,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
        <p className="text-xs text-muted-foreground">Delivery ETA</p>
        <p className="mt-1 text-2xl font-heading font-bold text-foreground">{eta}</p>
        <p className="mt-1 text-xs text-tertiary font-semibold flex items-center gap-1">
          <Icon icon="lucide:clock" className="w-3.5 h-3.5" /> Within 13:00 window
        </p>
      </div>
      <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
        <p className="text-xs text-muted-foreground">Completed pickups</p>
        <p className="mt-1 text-2xl font-heading font-bold text-foreground">{completedPickups}</p>
        <p className="mt-1 text-xs text-muted-foreground">126 kg sealed</p>
      </div>
      <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
        <p className="text-xs text-muted-foreground">Remaining deliveries</p>
        <p className="mt-1 text-2xl font-heading font-bold text-foreground">{remainingDeliveries}</p>
        <p className="mt-1 text-xs text-muted-foreground">Lekki Phase 1</p>
      </div>
      <div className="rounded-xl bg-secondary text-secondary-foreground p-4 shadow-sm">
        <p className="text-xs opacity-90">Driver state</p>
        <p className="mt-1 text-lg font-heading font-bold">{driverState}</p>
        <p className="mt-1 text-xs opacity-75">Reported {driverReportedTime}</p>
      </div>
    </div>
  );
};

const RouteMap: React.FC<RouteMapProps> = ({ onSimulateUpdate, isSimulating }) => {
  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden shadow-sm">
      <div className="p-5 border-b border-border flex flex-col sm:flex-row justify-between gap-2">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Route context</h2>
          <p className="text-xs text-muted-foreground mt-1">
            Reported position state and estimated remaining path.
          </p>
        </div>
        <div className="flex gap-2 items-center">
          <Badge className="rounded-full bg-secondary text-secondary-foreground px-3 py-1 text-xs font-semibold">
            11.2 km est.
          </Badge>
          <Badge className="rounded-full bg-secondary text-secondary-foreground px-3 py-1 text-xs font-semibold">
            31 min est.
          </Badge>
          <button
            onClick={onSimulateUpdate}
            disabled={isSimulating}
            className="rounded-lg bg-primary text-primary-foreground px-3 py-1 text-xs font-semibold flex items-center gap-1 hover:opacity-90 disabled:opacity-50 transition-opacity"
          >
            <Icon icon={isSimulating ? "lucide:loader-2" : "lucide:refresh-cw"} className={`w-3 h-3 ${isSimulating ? 'animate-spin' : ''}`} />
            {isSimulating ? 'Updating...' : 'Simulate GPS'}
          </button>
        </div>
      </div>
      <div className="h-80 bg-muted relative overflow-hidden flex items-center justify-center">
        {/* Mock Map Grid Background */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        {/* Route Path Line */}
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M 100 250 Q 250 150 400 200 T 700 100"
            fill="none"
            stroke="var(--primary)"
            strokeWidth="4"
            strokeDasharray="8 4"
            className="animate-[dash_20s_linear_infinite]"
          />
        </svg>

        {/* Map Markers */}
        <div className="absolute left-[10%] bottom-[20%] rounded-full bg-tertiary text-white px-3 py-2 text-xs font-bold shadow-lg flex items-center gap-1">
          <Icon icon="lucide:map-pin" className="w-3.5 h-3.5" />
          Gbagada · Pickups complete
        </div>

        <div className="absolute left-[45%] top-[45%] rounded-full bg-primary text-primary-foreground px-3 py-2 text-xs font-bold flex items-center gap-1.5 shadow-lg animate-bounce">
          <Icon icon="lucide:truck" className="w-4 h-4" />
          Van 12 · Live State
        </div>

        <div className="absolute right-[15%] top-[20%] rounded-full bg-secondary text-secondary-foreground px-3 py-2 text-xs font-bold shadow-lg flex items-center gap-1 border border-primary/20">
          <Icon icon="lucide:navigation" className="w-3.5 h-3.5 text-primary" />
          Lekki · Destination
        </div>

        <div className="absolute bottom-4 left-4 right-4 rounded-lg bg-card/95 backdrop-blur-sm border border-border px-3 py-2 text-xs text-foreground shadow-md flex items-center gap-2">
          <Icon icon="lucide:info" className="w-4 h-4 text-primary shrink-0" />
          <span>Map and ETA are estimated operational context, not verified real-time navigation.</span>
        </div>
      </div>
    </div>
  );
};

const DeliveryTimeline: React.FC<DeliveryTimelineProps> = ({ timeline }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h2 className="text-lg font-heading font-semibold text-foreground">Delivery timeline</h2>
      <p className="mt-1 text-sm text-muted-foreground">Chronological operational events for this shipment.</p>
      <div className="mt-5 space-y-6">
        {timeline.map((event, index) => {
          const isLast = index === timeline.length - 1;
          return (
            <div key={event.id} className="flex gap-4 relative">
              {!isLast && (
                <div className="absolute left-[18px] top-9 bottom-[-24px] w-0.5 bg-border"></div>
              )}
              <div
                className={`h-9 w-9 rounded-full flex items-center justify-center shrink-0 z-10 ${
                  event.status === 'completed'
                    ? 'bg-tertiary text-white'
                    : event.status === 'active'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground border border-border'
                }`}
              >
                {event.status === 'completed' ? (
                  <Icon icon="lucide:check" className="w-5 h-5" />
                ) : event.status === 'active' ? (
                  <Icon icon="lucide:activity" className="w-5 h-5" />
                ) : (
                  <span className="text-xs font-bold">{index + 1}</span>
                )}
              </div>
              <div className="flex-1 pb-2">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                  <p className="text-sm font-semibold text-foreground">{event.title}</p>
                  <span
                    className={`text-xs font-semibold ${
                      event.status === 'active' ? 'text-primary' : 'text-muted-foreground'
                    }`}
                  >
                    {event.time}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  {event.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const CustomerDestinationCard: React.FC<CustomerDestinationCardProps> = ({
  name,
  address,
  phone,
  instructions,
  onCall,
}) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h2 className="text-lg font-heading font-semibold text-foreground">Customer destination</h2>
      <p className="mt-3 text-sm font-semibold text-foreground">{name}</p>
      <p className="mt-1 text-sm text-muted-foreground">{address}</p>
      <button
        onClick={onCall}
        className="mt-3 text-xs text-primary font-semibold flex items-center gap-1.5 hover:underline"
      >
        <Icon icon="lucide:phone" className="w-3.5 h-3.5" /> {phone} · contact on approach
      </button>
      <div className="mt-4 rounded-lg bg-secondary p-3 border border-primary/10">
        <p className="text-xs font-semibold text-secondary-foreground">Delivery instructions</p>
        <p className="mt-1 text-xs text-secondary-foreground/90 leading-relaxed">{instructions}</p>
      </div>
    </div>
  );
};

const DriverVehicleCard: React.FC<DriverVehicleCardProps> = ({
  name,
  image,
  certification,
  vehicle,
  lastStateTime,
}) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h2 className="text-lg font-heading font-semibold text-foreground">Assigned driver &amp; vehicle</h2>
      <div className="mt-4 flex gap-3 items-center">
        <img src={image} alt={name} className="h-11 w-11 rounded-full object-cover border border-border" />
        <div>
          <p className="text-sm font-semibold text-foreground">{name}</p>
          <p className="text-xs text-muted-foreground">{certification}</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-lg bg-muted p-3">
          <p className="text-xs text-muted-foreground">Vehicle</p>
          <p className="mt-1 font-semibold text-foreground">{vehicle}</p>
        </div>
        <div className="rounded-lg bg-muted p-3">
          <p className="text-xs text-muted-foreground">Last state</p>
          <p className="mt-1 font-semibold text-foreground">{lastStateTime}</p>
        </div>
      </div>
    </div>
  );
};

const PrivacyControlsCard: React.FC<PrivacyControlsCardProps> = ({
  onToggleVisibility,
  isVisibleToCustomer,
}) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h2 className="text-lg font-heading font-semibold text-foreground">Delay &amp; privacy controls</h2>
      <div className="mt-4 space-y-3 text-sm">
        <div className="rounded-lg bg-muted p-3 flex justify-between items-start gap-2">
          <div>
            <p className="font-semibold text-foreground">No delivery delay flagged</p>
            <p className="text-xs text-muted-foreground mt-1">
              ETA is illustrative and requires operational confirmation.
            </p>
          </div>
          <Badge className="bg-emerald-100 text-emerald-800 text-xs px-2 py-0.5 rounded-full font-medium">
            Normal
          </Badge>
        </div>
        <div className="rounded-lg bg-accent p-3 border border-pink-200">
          <div className="flex justify-between items-center">
            <p className="font-semibold text-accent-foreground">Location visibility</p>
            <button
              onClick={onToggleVisibility}
              className="text-xs bg-white text-primary px-2 py-1 rounded border border-primary/20 font-semibold hover:bg-primary hover:text-white transition-colors"
            >
              {isVisibleToCustomer ? 'Hide Precision' : 'Show Precision'}
            </button>
          </div>
          <p className="text-xs text-accent-foreground/90 mt-1 leading-relaxed">
            {isVisibleToCustomer
              ? 'Precision GPS is currently visible to authorized roles and customer tracking link.'
              : 'Show precision only to authorized dispatch and logistics roles. Share a delivery-state summary, not a driver location, with customers.'}
          </p>
        </div>
      </div>
    </div>
  );
};

const NextStepCard: React.FC<NextStepCardProps> = ({ onViewProofOfDelivery }) => {
  return (
    <div className="rounded-xl bg-primary text-primary-foreground p-5 shadow-md">
      <p className="text-xs font-semibold opacity-80">NEXT OPERATIONAL STEP</p>
      <h2 className="mt-2 text-lg font-heading font-bold">Capture delivery confirmation</h2>
      <p className="mt-2 text-sm opacity-80">
        Evidence must be authorized and proportionate to the delivery outcome.
      </p>
      <button
        onClick={onViewProofOfDelivery}
        className="mt-4 w-full min-h-11 rounded-lg bg-card text-foreground px-4 flex items-center justify-center text-sm font-semibold hover:bg-muted transition-colors"
      >
        Review proof of delivery
      </button>
    </div>
  );
};

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children, title }) => {
  if (!isOpen) return null;
  return (
    <SharedModal onClose={onClose} label="Shipment Tracking Details">
      <div className="bg-card rounded-xl border border-border w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        <div className="p-5 border-b border-border flex justify-between items-center">
          <h3 className="text-lg font-heading font-bold text-foreground">{title}</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <Icon icon="lucide:x" className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </SharedModal>
  );
};

// ==========================================
// ADDITIONAL TABS (Overview & Dispatch)
// ==========================================

const OverviewTab: React.FC = () => {
  const lineData = {
    labels: ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00'],
    datasets: [
      {
        label: 'Completed Deliveries',
        data: [12, 19, 32, 45, 50, 62],
        borderColor: '#5B35F5',
        backgroundColor: 'rgba(91, 53, 245, 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const barData = {
    labels: ['Van 01', 'Van 04', 'Van 09', 'Van 12', 'Van 15'],
    datasets: [
      {
        label: 'Efficiency Score (%)',
        data: [88, 92, 79, 95, 84],
        backgroundColor: '#FCE7F3',
        borderColor: '#5B35F5',
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground">Logistics Overview</h1>
          <p className="text-sm text-muted-foreground">Real-time performance and dispatch metrics.</p>
        </div>
        <Badge className="bg-emerald-100 text-emerald-800 text-xs px-3 py-1 rounded-full font-semibold flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span> System Online
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <p className="text-xs text-muted-foreground">Active Dispatches</p>
          <p className="mt-1 text-3xl font-heading font-bold text-foreground">14</p>
          <p className="mt-2 text-xs text-emerald-600 font-semibold flex items-center gap-1">
            <Icon icon="lucide:trending-up" /> +12% from yesterday
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <p className="text-xs text-muted-foreground">Average Delivery Time</p>
          <p className="mt-1 text-3xl font-heading font-bold text-foreground">34 mins</p>
          <p className="mt-2 text-xs text-emerald-600 font-semibold flex items-center gap-1">
            <Icon icon="lucide:trending-down" /> -4 mins improvement
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <p className="text-xs text-muted-foreground">Customer Satisfaction</p>
          <p className="mt-1 text-3xl font-heading font-bold text-foreground">98.4%</p>
          <p className="mt-2 text-xs text-emerald-600 font-semibold flex items-center gap-1">
            <Icon icon="lucide:star" /> Top tier rating
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <h3 className="text-sm font-semibold text-foreground mb-4">Delivery Velocity (Today)</h3>
          <div className="h-64">
            <Line data={lineData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <h3 className="text-sm font-semibold text-foreground mb-4">Fleet Efficiency</h3>
          <div className="h-64">
            <Bar data={barData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>
      </div>
    </div>
  );
};

const DispatchManagementTab: React.FC<{ onSelectShipment: (id: string) => void }> = ({
  onSelectShipment,
}) => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-heading font-bold text-foreground">Dispatch Management</h1>
        <p className="text-sm text-muted-foreground">Monitor and assign active delivery manifests.</p>
      </div>

      <div className="rounded-xl border border-border bg-card overflow-hidden shadow-sm">
        <div className="p-5 border-b border-border flex justify-between items-center bg-muted/50">
          <span className="font-semibold text-foreground">Active Manifests</span>
          <button className="bg-primary text-primary-foreground text-xs px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1 hover:opacity-90 transition-opacity">
            <Icon icon="lucide:plus" /> Create Manifest
          </button>
        </div>
        <div className="overflow-x-auto">
          <Table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border text-xs text-muted-foreground bg-muted/20">
                <th className="p-4 font-semibold">Shipment ID</th>
                <th className="p-4 font-semibold">Driver</th>
                <th className="p-4 font-semibold">Vehicle</th>
                <th className="p-4 font-semibold">Destination</th>
                <th className="p-4 font-semibold">ETA</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              {OTHER_DISPATCHES.map((dispatch) => (
                <tr key={dispatch.id} className="hover:bg-muted/30 transition-colors">
                  <td className="p-4 font-semibold text-primary">{dispatch.id}</td>
                  <td className="p-4 text-foreground">{dispatch.driver}</td>
                  <td className="p-4 text-muted-foreground">{dispatch.vehicle}</td>
                  <td className="p-4 text-foreground">{dispatch.destination}</td>
                  <td className="p-4 text-foreground">{dispatch.eta}</td>
                  <td className="p-4">
                    <Badge
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        dispatch.status === 'Delivered'
                          ? 'bg-emerald-100 text-emerald-800'
                          : dispatch.status === 'In Transit' || dispatch.status === 'Out for delivery'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {dispatch.status}
                    </Badge>
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => onSelectShipment(dispatch.id)}
                      className="text-xs bg-secondary text-secondary-foreground px-3 py-1.5 rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors"
                    >
                      Track Live
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// MAIN PAGE COMPONENT
// ==========================================

const ShipmentTrackingDetails: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('Live Tracking');
  const [shipmentId, setShipmentId] = useState<string>('CM-LAG-2184');
  const [isReportIssueModalOpen, setIsReportIssueModalOpen] = useState<boolean>(false);
  const [isProofOfDeliveryModalOpen, setIsProofOfDeliveryModalOpen] = useState<boolean>(false);
  const [shipmentData, setShipmentData] = useState<ShipmentData>(INITIAL_SHIPMENT_DATA);
  const [isVisibleToCustomer, setIsVisibleToCustomer] = useState<boolean>(false);
  const [isSimulatingGps, setIsSimulatingGps] = useState<boolean>(false);

  // Form States
  const [issueType, setIssueType] = useState<string>('Delay');
  const [issueDescription, setIssueDescription] = useState<string>('');
  const [isSubmittingIssue, setIsSubmittingIssue] = useState<boolean>(false);
  const [issueSuccess, setIssueSuccess] = useState<boolean>(false);

  // Simulated Call State
  const [activeCall, setActiveCall] = useState<string | null>(null);

  // Handle simulated GPS update
  const handleSimulateGps = () => {
    setIsSimulatingGps(true);
    setTimeout(() => {
      setIsSimulatingGps(false);
      // Update ETA and driver state slightly to show live updates
      setShipmentData((prev) => ({
        ...prev,
        eta: '12:41',
        driverState: 'Approaching Lekki',
        driverReportedTime: 'Just now',
        timeline: [
          {
            id: 'live-gps',
            title: 'GPS Location Updated',
            time: 'Just now',
            description: 'Vehicle speed 42km/h. Approaching Fola Osibo Street.',
            status: 'active',
          },
          ...prev.timeline,
        ],
      }));
    }, 1500);
  };

  // Handle Report Issue Submission
  const handleReportIssueSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingIssue(true);
    setTimeout(() => {
      setIsSubmittingIssue(false);
      setIssueSuccess(true);
      setTimeout(() => {
        setIsReportIssueModalOpen(false);
        setIssueSuccess(false);
        setIssueDescription('');
      }, 1500);
    }, 1200);
  };

  // Handle Call Customer Simulation
  const handleCallCustomer = () => {
    setActiveCall(shipmentData.customerName);
    setTimeout(() => {
      setActiveCall(null);
    }, 3000);
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative">
      {/* Custom CSS Variables Injector */}
      <style>{`
        .brand-gradient { background-image: linear-gradient(135deg, var(--primary), var(--accent)); }
        @keyframes dash {
          to {
            stroke-dashoffset: -40;
          }
        }
      `}</style>

      {/* Simulated Call Overlay */}
      {activeCall && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white p-4 rounded-xl shadow-2xl flex items-center gap-4 animate-bounce border border-slate-700">
          <div className="h-10 w-10 rounded-full bg-emerald-500 flex items-center justify-center animate-pulse">
            <Icon icon="lucide:phone-call" className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-xs text-slate-400">Calling Customer...</p>
            <p className="text-sm font-bold">{activeCall}</p>
          </div>
          <button
            onClick={() => setActiveCall(null)}
            className="ml-2 text-xs bg-red-500 hover:bg-red-600 px-2.5 py-1 rounded-lg font-semibold"
          >
            End
          </button>
        </div>
      )}

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar activeTab={activeTab} onNavigate={setActiveTab} />

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col">
          {/* Header */}
          <Header
            shipmentId={shipmentId}
            onReportIssue={() => setIsReportIssueModalOpen(true)}
            onViewProofOfDelivery={() => setIsProofOfDeliveryModalOpen(true)}
          />

          <div className="p-7 max-w-[1600px] w-full mx-auto flex-1">
            {activeTab === 'Overview' && <OverviewTab />}

            {activeTab === 'Dispatch Management' && (
              <DispatchManagementTab
                onSelectShipment={(id) => {
                  setShipmentId(id);
                  setActiveTab('Live Tracking');
                }}
              />
            )}

            {activeTab === 'Live Tracking' && (
              <>
                {/* Shipment Header */}
                <ShipmentHeader
                  shipmentId={shipmentId}
                  status={shipmentData.status}
                  orderId={shipmentData.orderId}
                  sellersCount={shipmentData.sellersCount}
                  destination={shipmentData.destination}
                />

                {/* Main Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Left Column (8 cols) */}
                  <section className="lg:col-span-8 space-y-5">
                    {/* Stats Grid */}
                    <StatsGrid
                      eta={shipmentData.eta}
                      completedPickups={shipmentData.completedPickups}
                      remainingDeliveries={shipmentData.remainingDeliveries}
                      driverState={shipmentData.driverState}
                      driverReportedTime={shipmentData.driverReportedTime}
                    />

                    {/* Route Map */}
                    <RouteMap onSimulateUpdate={handleSimulateGps} isSimulating={isSimulatingGps} />

                    {/* Delivery Timeline */}
                    <DeliveryTimeline timeline={shipmentData.timeline} />
                  </section>

                  {/* Right Column (4 cols) */}
                  <aside className="lg:col-span-4 space-y-5">
                    {/* Customer Destination Card */}
                    <CustomerDestinationCard
                      name={shipmentData.customerName}
                      address={shipmentData.customerAddress}
                      phone={shipmentData.customerPhone}
                      instructions={shipmentData.deliveryInstructions}
                      onCall={handleCallCustomer}
                    />

                    {/* Driver & Vehicle Card */}
                    <DriverVehicleCard
                      name={shipmentData.driverName}
                      image={shipmentData.driverImage}
                      certification={shipmentData.driverCertification}
                      vehicle={shipmentData.vehicle}
                      lastStateTime={shipmentData.driverReportedTime}
                    />

                    {/* Privacy Controls Card */}
                    <PrivacyControlsCard
                      onToggleVisibility={() => setIsVisibleToCustomer(!isVisibleToCustomer)}
                      isVisibleToCustomer={isVisibleToCustomer}
                    />

                    {/* Next Step Card */}
                    <NextStepCard onViewProofOfDelivery={() => setIsProofOfDeliveryModalOpen(true)} />
                  </aside>
                </div>
              </>
            )}
          </div>
        </main>
      </div>

      {/* Report Issue Modal */}
      <Modal
        isOpen={isReportIssueModalOpen}
        onClose={() => setIsReportIssueModalOpen(false)}
        title="Report Operational Issue"
      >
        {issueSuccess ? (
          <div className="text-center py-6 space-y-3">
            <div className="h-12 w-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <Icon icon="lucide:check-circle" className="w-8 h-8" />
            </div>
            <h4 className="text-lg font-bold text-foreground">Issue Logged Successfully</h4>
            <p className="text-sm text-muted-foreground">
              The dispatch team has been notified and will review the case immediately.
            </p>
          </div>
        ) : (
          <form onSubmit={handleReportIssueSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-1">Issue Type</label>
              <Select
                value={issueType}
                onChange={(e) => setIssueType(e.target.value)}
                className="w-full rounded-lg border border-border bg-card p-2.5 text-sm text-foreground focus:ring-2 focus:ring-primary focus:outline-none"
              >
                <option value="Delay">Traffic / Route Delay</option>
                <option value="Vehicle">Vehicle Breakdown</option>
                <option value="Customer">Customer Unreachable</option>
                <option value="Package">Damaged / Missing Package</option>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-1">Description</label>
              <Textarea
                required
                rows={4}
                value={issueDescription}
                onChange={(e) => setIssueDescription(e.target.value)}
                placeholder="Provide details about the operational issue..."
                className="w-full rounded-lg border border-border bg-card p-2.5 text-sm text-foreground focus:ring-2 focus:ring-primary focus:outline-none"
              ></Textarea>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsReportIssueModalOpen(false)}
                className="px-4 py-2 rounded-lg border border-border text-sm font-semibold text-foreground hover:bg-muted"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmittingIssue}
                className="px-4 py-2 rounded-lg bg-destructive text-destructive-foreground text-sm font-semibold flex items-center gap-1.5 hover:opacity-90 disabled:opacity-50"
              >
                {isSubmittingIssue && <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />}
                {isSubmittingIssue ? 'Logging...' : 'Log Issue'}
              </button>
            </div>
          </form>
        )}
      </Modal>

      {/* Proof of Delivery Modal */}
      <Modal
        isOpen={isProofOfDeliveryModalOpen}
        onClose={() => setIsProofOfDeliveryModalOpen(false)}
        title="Proof of Delivery (POD)"
      >
        <div className="space-y-5">
          <div className="p-4 rounded-lg bg-muted space-y-2">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Recipient Name</span>
              <span className="font-semibold text-foreground">Chinwe Nwosu</span>
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>OTP Verification</span>
              <span className="font-semibold text-emerald-600 flex items-center gap-1">
                <Icon icon="lucide:shield-check" /> Verified (OTP: 8421)
              </span>
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Timestamp</span>
              <span className="font-semibold text-foreground">Pending Delivery Completion</span>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-muted-foreground mb-2">Recipient Signature (Mockup)</p>
            <div className="h-32 rounded-lg border border-dashed border-border bg-muted/50 flex items-center justify-center">
              <span className="text-xs text-muted-foreground italic">Signature captured on driver device upon handover</span>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-muted-foreground mb-2">Delivery Photo Proof</p>
            <div className="h-40 rounded-lg border border-border overflow-hidden relative bg-muted flex items-center justify-center">
              <Icon icon="lucide:image" className="w-8 h-8 text-muted-foreground absolute" />
              <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&h=200&q=80"
                alt="Sealed packages"
                className="w-full h-full object-cover relative z-10 opacity-80"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={() => setIsProofOfDeliveryModalOpen(false)}
              className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90"
            >
              Close POD Viewer
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ShipmentTrackingDetails;