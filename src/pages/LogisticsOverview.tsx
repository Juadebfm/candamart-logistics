import { NotificationRegion, Modal } from '../components/ui';
import { Input, Select, Badge, Table } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Doughnut, Bar } from 'react-chartjs-2';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

// --- TYPES & INTERFACES ---

interface Shipment {
  id: string;
  orderId: string;
  customer: string;
  destination: string;
  sellers: number;
  weight: string;
  driver: string;
  status: 'In transit' | 'Awaiting pickup' | 'Delayed' | 'Delivered';
  eta: string;
}

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onNotificationClick: () => void;
}

interface KPICardProps {
  title: string;
  value: string;
  trend: string;
  trendType: 'up' | 'down' | 'neutral';
  subtext: string;
  icon: string;
  isPrimary?: boolean;
}

interface DeliveryPerformanceChartProps {
  timeframe: string;
  onTimeframeChange: (timeframe: string) => void;
}

interface LiveDeliveryMapProps {
  zoom: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  statusFilter: string;
  onStatusFilterChange: (status: string) => void;
}

interface RecentShipmentsTableProps {
  shipments: Shipment[];
  onOpenDetails: (shipment: Shipment) => void;
}

// --- MOCK DATA ---

const INITIAL_SHIPMENTS: Shipment[] = [
  {
    id: 'CM-LAG-2184',
    orderId: '#CM-98421',
    customer: 'Chinwe Nwosu',
    destination: 'Lekki Phase 1',
    sellers: 3,
    weight: '126 kg',
    driver: 'Michael Eze',
    status: 'In transit',
    eta: '12:45',
  },
  {
    id: 'CM-LAG-2191',
    orderId: '#CM-98438',
    customer: 'Oluwaseun Ajayi',
    destination: 'Yaba',
    sellers: 2,
    weight: '48 kg',
    driver: 'Sadiq Bello',
    status: 'Awaiting pickup',
    eta: '13:10',
  },
  {
    id: 'CM-LAG-2197',
    orderId: '#CM-98465',
    customer: 'Ifunanya Obi',
    destination: 'Ajah',
    sellers: 4,
    weight: '214 kg',
    driver: 'Tunde Musa',
    status: 'Delayed',
    eta: '14:20',
  },
  {
    id: 'CM-LAG-2172',
    orderId: '#CM-98379',
    customer: 'Femi Adeyemi',
    destination: 'Surulere',
    sellers: 2,
    weight: '72 kg',
    driver: 'Chidera Okoro',
    status: 'Delivered',
    eta: '10:58',
  },
];

// --- SUB-COMPONENTS ---

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onToggle }) => {
  return (
    <aside className={`${isOpen ? 'w-72' : 'w-20'} shrink-0 border-r border-border bg-card px-4 py-5 flex flex-col transition-all duration-300 ease-in-out overflow-y-auto h-screen sticky top-0`}>
      <div className="flex items-center gap-3 px-2 mb-8">
        <div className="h-10 w-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-heading font-bold text-lg shadow-md shrink-0">
          C
        </div>
        {isOpen && (
          <div className="transition-opacity duration-300">
            <p className="font-heading font-bold tracking-tight text-foreground">CADNA MART</p>
            <p className="text-xs text-muted-foreground">Logistics Portal</p>
          </div>
        )}
        <button 
          onClick={onToggle}
          className="ml-auto h-9 w-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:bg-secondary hover:text-primary transition-colors"
        >
          <Icon icon={isOpen ? "lucide:panel-left-close" : "lucide:panel-left-open"} className="text-lg" />
        </button>
      </div>

      <nav className="space-y-6 text-sm flex-1">
        <div>
          <p className={`px-3 mb-2 text-xs font-semibold tracking-wider text-muted-foreground ${!isOpen && 'sr-only'}`}>
            OPERATIONS
          </p>
          <div className="space-y-1">
            <a className="min-h-11 rounded-lg bg-secondary text-secondary-foreground px-3 flex items-center gap-3 font-semibold cursor-pointer">
              <Icon icon="lucide:layout-dashboard" className="text-lg shrink-0" />
              {isOpen && <span>Overview</span>}
            </a>
            <a className="min-h-10 px-3 flex items-center gap-3 text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-colors cursor-pointer">
              <Icon icon="lucide:package" className="text-lg shrink-0" />
              {isOpen && <span>Orders &amp; Shipments</span>}
            </a>
            <a className="min-h-10 px-3 flex items-center gap-3 text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-colors cursor-pointer">
              <Icon icon="lucide:calendar" className="text-lg shrink-0" />
              {isOpen && <span>Delivery Planning</span>}
            </a>
            <a className="min-h-10 px-3 flex items-center gap-3 text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-colors cursor-pointer">
              <Icon icon="lucide:map-pin" className="text-lg shrink-0" />
              {isOpen && <span>Pickup Management</span>}
            </a>
            <a className="min-h-10 px-3 flex items-center gap-3 text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-colors cursor-pointer">
              <Icon icon="lucide:route" className="text-lg shrink-0" />
              {isOpen && <span>Route Optimization</span>}
            </a>
            <a className="min-h-10 px-3 flex items-center gap-3 text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-colors cursor-pointer">
              <Icon icon="lucide:send" className="text-lg shrink-0" />
              {isOpen && <span>Dispatch Management</span>}
            </a>
            <a className="min-h-10 px-3 flex items-center gap-3 text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-colors cursor-pointer">
              <Icon icon="lucide:activity" className="text-lg shrink-0" />
              {isOpen && <span>Live Tracking</span>}
            </a>
          </div>
        </div>

        <div>
          <p className={`px-3 mb-2 text-xs font-semibold tracking-wider text-muted-foreground ${!isOpen && 'sr-only'}`}>
            RESOURCES
          </p>
          <div className="space-y-1 text-muted-foreground">
            <a className="min-h-10 px-3 flex items-center gap-3 hover:text-foreground hover:bg-muted/50 rounded-lg transition-colors cursor-pointer">
              <Icon icon="lucide:user" className="text-lg shrink-0" />
              {isOpen && <span>Drivers</span>}
            </a>
            <a className="min-h-10 px-3 flex items-center gap-3 hover:text-foreground hover:bg-muted/50 rounded-lg transition-colors cursor-pointer">
              <Icon icon="lucide:truck" className="text-lg shrink-0" />
              {isOpen && <span>Fleet Management</span>}
            </a>
            <a className="min-h-10 px-3 flex items-center gap-3 hover:text-foreground hover:bg-muted/50 rounded-lg transition-colors cursor-pointer">
              <Icon icon="lucide:scale" className="text-lg shrink-0" />
              {isOpen && <span>Weight &amp; Dimensions</span>}
            </a>
          </div>
        </div>

        <div>
          <p className={`px-3 mb-2 text-xs font-semibold tracking-wider text-muted-foreground ${!isOpen && 'sr-only'}`}>
            INSIGHTS
          </p>
          <div className="space-y-1 text-muted-foreground">
            <a className="min-h-10 px-3 flex items-center gap-3 hover:text-foreground hover:bg-muted/50 rounded-lg transition-colors cursor-pointer">
              <Icon icon="lucide:chart-bar" className="text-lg shrink-0" />
              {isOpen && <span>Reports &amp; Analytics</span>}
            </a>
            <a className="min-h-10 px-3 flex items-center gap-3 hover:text-foreground hover:bg-muted/50 rounded-lg transition-colors cursor-pointer">
              <Icon icon="lucide:settings" className="text-lg shrink-0" />
              {isOpen && <span>Design system</span>}
            </a>
          </div>
        </div>
      </nav>

      {isOpen && (
        <div className="mt-auto rounded-xl bg-secondary p-4 transition-opacity duration-300">
          <p className="text-xs text-muted-foreground">TODAY'S DISPATCH WINDOW</p>
          <p className="font-heading text-lg font-bold mt-1 text-foreground">12:00 – 18:00 WAT</p>
          <button className="mt-3 text-sm font-semibold text-primary flex items-center gap-1 hover:underline">
            Manage capacity <Icon icon="lucide:arrow-right" className="text-base" />
          </button>
        </div>
      )}
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({ searchQuery, onSearchChange, onNotificationClick }) => {
  return (
    <header className="h-20 px-8 border-b border-border bg-card flex items-center gap-6 sticky top-0 z-10">
      <div className="text-sm text-muted-foreground">
        <span>Operations</span>
        <span className="px-2">/</span>
        <span className="text-foreground font-medium">Logistics Overview</span>
      </div>
      
      <div className="ml-auto w-80 h-11 rounded-lg border border-input px-3 flex items-center gap-2 text-muted-foreground bg-background focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
        <Icon icon="lucide:search" className="text-lg" />
        <Input 
          type="text" 
          placeholder="Search shipments, drivers, routes…" 
          value={searchQuery}
          onChange={onSearchChange}
          className="bg-transparent border-none outline-none text-sm w-full text-foreground placeholder:text-muted-foreground"
        />
        <span className="ml-auto text-xs border border-border rounded px-1.5 py-0.5 shrink-0">⌘ K</span>
      </div>

      <button className="h-11 w-11 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:bg-secondary hover:text-primary transition-colors">
        <Icon icon="lucide:circle-help" className="text-xl" />
      </button>

      <button 
        onClick={onNotificationClick}
        className="h-11 w-11 rounded-lg border border-border flex items-center justify-center text-muted-foreground relative hover:bg-secondary hover:text-primary transition-colors"
      >
        <Icon icon="lucide:bell" className="text-xl" />
        <span className="absolute top-2 right-2 h-2 w-2 bg-destructive rounded-full"></span>
      </button>

      <button className="h-11 px-3 rounded-lg border border-border flex items-center gap-2 hover:bg-secondary transition-colors">
        <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100" alt="Ada Okafor" className="h-7 w-7 rounded-full object-cover" />
        <div className="text-left hidden md:block">
          <p className="text-xs font-semibold text-foreground">Ada Okafor</p>
          <p className="text-xs text-muted-foreground">Logistics Manager</p>
        </div>
        <Icon icon="lucide:chevron-down" className="text-muted-foreground" />
      </button>
    </header>
  );
};

const KPICard: React.FC<KPICardProps> = ({ title, value, trend, trendType, subtext, icon, isPrimary = false }) => {
  const trendColor = trendType === 'up' ? 'text-tertiary' : trendType === 'down' ? 'text-destructive' : 'text-muted-foreground';
  
  return (
    <div className={`rounded-xl border border-border p-4 shadow-sm transition-all hover:shadow-md ${isPrimary ? 'bg-primary text-primary-foreground' : 'bg-card text-card-foreground'}`}>
      <div className="flex justify-between items-start">
        <p className={`text-xs font-semibold ${isPrimary ? 'opacity-80' : 'text-muted-foreground'}`}>{title}</p>
        <Icon icon={icon} className={`text-xl ${isPrimary ? 'text-primary-foreground' : 'text-primary'}`} />
      </div>
      <p className="mt-3 text-2xl font-heading font-bold">{value}</p>
      <p className={`mt-2 text-xs font-semibold ${isPrimary ? 'opacity-90' : trendColor}`}>
        {trend}
      </p>
      <p className={`mt-1 text-xs ${isPrimary ? 'opacity-75' : 'text-muted-foreground'}`}>{subtext}</p>
    </div>
  );
};

const DeliveryPerformanceChart: React.FC<DeliveryPerformanceChartProps> = ({ timeframe, onTimeframeChange }) => {
  const data = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Delivered',
        data: [288, 334, 310, 368, 401, 436, 412],
        borderColor: '#5B35F5',
        backgroundColor: 'rgba(91,53,245,0.10)',
        fill: true,
        tension: 0.38,
        pointRadius: 3,
      },
      {
        label: 'On time',
        data: [265, 311, 287, 349, 379, 414, 390],
        borderColor: '#16A34A',
        backgroundColor: 'transparent',
        fill: false,
        tension: 0.38,
        pointRadius: 3,
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        align: 'end' as const,
        labels: {
          boxWidth: 10,
          usePointStyle: true,
        }
      },
      tooltip: {
        mode: 'index' as const,
        intersect: false,
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: '#E5E7EB',
        },
        ticks: {
          font: {
            size: 11,
          }
        }
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 11,
          }
        }
      }
    }
  };

  return (
    <div className="col-span-1 lg:col-span-2 rounded-xl border border-border bg-card p-5">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Delivery performance</h2>
          <p className="mt-1 text-sm text-muted-foreground">Completed versus on-time deliveries, daily.</p>
        </div>
        <div className="relative">
          <Select 
            value={timeframe} 
            onChange={(e) => onTimeframeChange(e.target.value)}
            className="h-9 px-3 rounded-lg border border-border text-xs font-semibold bg-background text-foreground outline-none cursor-pointer"
          >
            <option value="Last 7 days">Last 7 days</option>
            <option value="Last 30 days">Last 30 days</option>
            <option value="This Month">This Month</option>
          </Select>
        </div>
      </div>
      <div className="mt-5 h-52">
        <Line data={data} options={options} />
      </div>
    </div>
  );
};

const ShipmentStatusChart: React.FC = () => {
  const data = {
    labels: ['In transit', 'Delivered', 'Pending pickup', 'Exception'],
    datasets: [
      {
        data: [348, 412, 86, 18],
        backgroundColor: ['#5B35F5', '#16A34A', '#FCE7F3', '#DC2626'],
        borderWidth: 0,
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '70%',
    plugins: {
      legend: {
        display: false,
      }
    }
  };

  return (
    <div className="rounded-xl border border-border bg-card p-5 flex flex-col justify-between">
      <div>
        <h2 className="text-lg font-heading font-semibold text-foreground">Shipment status</h2>
        <p className="mt-1 text-sm text-muted-foreground">Active network mix.</p>
      </div>
      <div className="mt-3 h-40">
        <Doughnut data={data} options={options} />
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-2 mt-3 text-xs text-foreground">
        <span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-primary"></i>In transit · 348</span>
        <span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-tertiary"></i>Delivered · 412</span>
        <span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-accent"></i>Pickup · 86</span>
        <span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-destructive"></i>Exception · 18</span>
      </div>
    </div>
  );
};

const DeliveryCostTrendChart: React.FC = () => {
  const data = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Average cost (₦)',
        data: [4120, 3980, 4050, 3910, 3840, 3760, 3840],
        backgroundColor: '#5B35F5',
        borderRadius: 6,
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      }
    },
    scales: {
      y: {
        grid: {
          color: '#E5E7EB',
        },
        ticks: {
          callback: function(value: any) {
            return '₦' + (value / 1000) + 'k';
          },
          font: {
            size: 11,
          }
        }
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 11,
          }
        }
      }
    }
  };

  return (
    <div className="col-span-1 lg:col-span-2 rounded-xl border border-border bg-card p-5">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Delivery cost trend</h2>
          <p className="mt-1 text-sm text-muted-foreground">Average cost per fulfilled shipment.</p>
        </div>
        <Badge className="rounded-full bg-secondary text-secondary-foreground px-3 py-1 text-xs font-semibold">₦3,840 avg.</Badge>
      </div>
      <div className="mt-5 h-44">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
};

const ConsolidationImpact: React.FC = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 flex flex-col justify-between">
      <div>
        <h2 className="text-lg font-heading font-semibold text-foreground">Consolidation impact</h2>
        <p className="mt-1 text-sm text-muted-foreground">Cost per order, today.</p>
      </div>
      <div className="mt-5 space-y-5">
        <div>
          <div className="flex justify-between text-sm text-foreground">
            <span>Individual delivery</span>
            <span className="font-semibold">₦5,120</span>
          </div>
          <div className="mt-2 h-2 rounded-full bg-muted overflow-hidden">
            <div className="h-full w-full bg-accent rounded-full"></div>
          </div>
        </div>
        <div>
          <div className="flex justify-between text-sm text-foreground">
            <span>Consolidated delivery</span>
            <span className="font-semibold text-tertiary">₦3,840</span>
          </div>
          <div className="mt-2 h-2 rounded-full bg-muted overflow-hidden">
            <div className="h-full w-3/4 bg-tertiary rounded-full"></div>
          </div>
        </div>
      </div>
      <div className="mt-5 rounded-lg bg-secondary p-3">
        <p className="text-xs text-secondary-foreground">Average saving per bundled order</p>
        <p className="mt-1 font-heading text-xl font-bold text-secondary-foreground">₦1,280 <span className="text-xs font-normal">/ 25.0%</span></p>
      </div>
    </div>
  );
};

const LiveDeliveryMap: React.FC<LiveDeliveryMapProps> = ({ zoom, onZoomIn, onZoomOut, statusFilter, onStatusFilterChange }) => {
  return (
    <div className="col-span-1 lg:col-span-3 rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between">
      <div className="p-6 flex items-start justify-between">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Live delivery map</h2>
          <p className="mt-1 text-sm text-muted-foreground">Pickup, fleet and delivery movement across Lagos.</p>
        </div>
        <div className="flex gap-2">
          <Select 
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value)}
            className="h-9 px-3 rounded-lg border border-border text-xs font-semibold bg-background text-foreground outline-none cursor-pointer"
          >
            <option value="All statuses">All statuses</option>
            <option value="Active vehicle">Active vehicle</option>
            <option value="Pickup location">Pickup location</option>
            <option value="Delayed shipment">Delayed shipment</option>
          </Select>
          <button className="h-9 w-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:bg-secondary hover:text-primary transition-colors">
            <Icon icon="lucide:expand" className="text-lg" />
          </button>
        </div>
      </div>
      
      <div className="mx-6 mb-6 h-80 rounded-xl bg-muted relative overflow-hidden border border-border">
        {/* Mock Map Grid Lines */}
        <div className="absolute inset-0 opacity-50">
          <div className="absolute inset-x-0 top-1/4 border-t border-border"></div>
          <div className="absolute inset-x-0 top-1/2 border-t border-border"></div>
          <div className="absolute inset-x-0 top-3/4 border-t border-border"></div>
          <div className="absolute inset-y-0 left-1/4 border-l border-border"></div>
          <div className="absolute inset-y-0 left-1/2 border-l border-border"></div>
          <div className="absolute inset-y-0 left-3/4 border-l border-border"></div>
        </div>

        {/* Mock Route Lines */}
        <div className="absolute left-12 top-20 h-1 w-48 bg-primary rounded-full rotate-12 opacity-60"></div>
        <div className="absolute left-48 top-32 h-1 w-44 bg-primary rounded-full -rotate-6 opacity-60"></div>
        <div className="absolute left-72 top-28 h-1 w-40 bg-primary rounded-full rotate-12 opacity-60"></div>

        {/* Map Labels */}
        <div className="absolute left-10 top-12 rounded-lg bg-card border border-border px-2 py-1 text-xs font-semibold shadow-sm text-foreground">Ikeja</div>
        <div className="absolute left-36 top-36 rounded-lg bg-card border border-border px-2 py-1 text-xs font-semibold shadow-sm text-foreground">Maryland</div>
        <div className="absolute left-56 top-24 rounded-lg bg-card border border-border px-2 py-1 text-xs font-semibold shadow-sm text-foreground">Yaba</div>
        <div className="absolute left-64 bottom-16 rounded-lg bg-card border border-border px-2 py-1 text-xs font-semibold shadow-sm text-foreground">Surulere</div>
        <div className="absolute right-28 top-20 rounded-lg bg-card border border-border px-2 py-1 text-xs font-semibold shadow-sm text-foreground">Lekki</div>
        <div className="absolute right-12 bottom-14 rounded-lg bg-card border border-border px-2 py-1 text-xs font-semibold shadow-sm text-foreground">Ajah</div>

        {/* Map Markers (Filtered based on statusFilter) */}
        {(statusFilter === 'All statuses' || statusFilter === 'Active vehicle') && (
          <>
            <div className="absolute left-24 top-24 h-9 w-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-md animate-bounce">
              <Icon icon="lucide:truck" className="text-lg" />
            </div>
            <div className="absolute left-72 top-20 h-9 w-9 rounded-full bg-tertiary text-tertiary-foreground flex items-center justify-center shadow-md">
              <Icon icon="lucide:truck" className="text-lg" />
            </div>
          </>
        )}

        {(statusFilter === 'All statuses' || statusFilter === 'Pickup location') && (
          <>
            <div className="absolute left-44 bottom-20 h-7 w-7 rounded-full bg-accent flex items-center justify-center shadow-sm">
              <Icon icon="lucide:package" className="text-destructive text-sm" />
            </div>
            <div className="absolute right-16 top-32 h-7 w-7 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center shadow-sm">
              <Icon icon="lucide:map-pin" className="text-primary text-sm" />
            </div>
          </>
        )}

        {(statusFilter === 'All statuses' || statusFilter === 'Delayed shipment') && (
          <div className="absolute right-32 bottom-24 h-9 w-9 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center shadow-md animate-pulse">
            <Icon icon="lucide:circle-alert" className="text-lg" />
          </div>
        )}

        {/* Map Legend */}
        <div className="absolute bottom-4 left-4 rounded-lg bg-card border border-border p-3 shadow-sm hidden sm:block">
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-foreground">
            <span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-primary"></i>Active vehicle</span>
            <span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-tertiary"></i>Pickup location</span>
            <span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-accent"></i>Delivery stop</span>
            <span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-destructive"></i>Delayed shipment</span>
          </div>
        </div>

        {/* Zoom Controls */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <button 
            onClick={onZoomIn}
            className="h-8 w-8 bg-card border border-border rounded-lg font-bold flex items-center justify-center text-foreground hover:bg-secondary transition-colors"
          >
            +
          </button>
          <button 
            onClick={onZoomOut}
            className="h-8 w-8 bg-card border border-border rounded-lg font-bold flex items-center justify-center text-foreground hover:bg-secondary transition-colors"
          >
            −
          </button>
          <div className="bg-card border border-border rounded-lg px-2 py-1 text-[10px] text-center text-muted-foreground font-semibold">
            Zoom: {zoom}
          </div>
        </div>
      </div>
    </div>
  );
};

const TodayDispatch: React.FC = () => {
  return (
    <div className="col-span-1 lg:col-span-2 rounded-xl border border-border bg-card p-6 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Today’s dispatch</h2>
          <p className="mt-1 text-sm text-muted-foreground">Next departures and load readiness.</p>
        </div>
        <button className="text-primary text-sm font-semibold hover:underline">View board</button>
      </div>
      <div className="mt-4 divide-y divide-border flex-1">
        <div className="py-3 flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-secondary text-primary flex items-center justify-center shrink-0">
            <Icon icon="lucide:truck" className="text-lg" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-foreground truncate">CM-LAG-2184 · Lekki corridor</p>
            <p className="text-xs text-muted-foreground mt-1 truncate">Van 12 · M. Eze · departs 10:30</p>
          </div>
          <Badge className="rounded-full bg-tertiary text-tertiary-foreground px-2 py-1 text-xs font-semibold shrink-0">Ready</Badge>
        </div>
        <div className="py-3 flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-secondary text-primary flex items-center justify-center shrink-0">
            <Icon icon="lucide:truck" className="text-lg" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-foreground truncate">CM-LAG-2191 · Yaba / Surulere</p>
            <p className="text-xs text-muted-foreground mt-1 truncate">Bike 04 · S. Bello · departs 11:00</p>
          </div>
          <Badge className="rounded-full bg-accent text-accent-foreground px-2 py-1 text-xs font-semibold shrink-0">Scan pending</Badge>
        </div>
        <div className="py-3 flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-secondary text-primary flex items-center justify-center shrink-0">
            <Icon icon="lucide:truck" className="text-lg" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-foreground truncate">CM-LAG-2197 · Ajah route</p>
            <p className="text-xs text-muted-foreground mt-1 truncate">Truck 03 · T. Musa · departs 12:15</p>
          </div>
          <Badge className="rounded-full bg-destructive text-destructive-foreground px-2 py-1 text-xs font-semibold shrink-0">Capacity risk</Badge>
        </div>
      </div>
    </div>
  );
};

const UrgentPickups: React.FC = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Urgent pickups</h2>
          <p className="mt-1 text-sm text-muted-foreground">Seller handovers at risk.</p>
        </div>
        <Icon icon="lucide:circle-alert" className="text-destructive text-xl" />
      </div>
      <div className="mt-4 space-y-3">
        <div className="rounded-lg bg-accent p-3">
          <p className="text-sm font-semibold text-foreground">Okey Auto Parts · Ikeja</p>
          <p className="text-xs mt-1 text-muted-foreground">9 cartons · 84 kg · <span className="text-destructive font-semibold">overdue 42 min</span></p>
        </div>
        <div className="rounded-lg bg-muted p-3">
          <p className="text-sm font-semibold text-foreground">Chuks Bearings · Gbagada</p>
          <p className="text-xs text-muted-foreground mt-1">6 cartons · pickup closes 11:15</p>
        </div>
      </div>
    </div>
  );
};

const DeliveryAlerts: React.FC = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Delivery alerts</h2>
          <p className="mt-1 text-sm text-muted-foreground">Exceptions needing action.</p>
        </div>
        <Icon icon="lucide:bell" className="text-destructive text-xl" />
      </div>
      <div className="mt-4 space-y-3">
        <div className="rounded-lg bg-muted p-3">
          <p className="text-sm font-semibold text-foreground">CM-LAG-2147 · Lekki Phase 1</p>
          <p className="text-xs text-muted-foreground mt-1">Traffic delay · ETA moved to 13:40</p>
        </div>
        <div className="rounded-lg bg-secondary p-3">
          <p className="text-sm font-semibold text-foreground">CM-LAG-2110 · Maryland</p>
          <p className="text-xs text-muted-foreground mt-1">Recipient unreachable · retry queued</p>
        </div>
      </div>
    </div>
  );
};

const FleetAvailable: React.FC = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Fleet available</h2>
          <p className="mt-1 text-sm text-muted-foreground">Ready for next assignment.</p>
        </div>
        <Icon icon="lucide:users" className="text-primary text-xl" />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-secondary p-3">
          <p className="text-xs text-secondary-foreground">Drivers ready</p>
          <p className="font-heading text-xl font-bold text-secondary-foreground mt-1">16</p>
        </div>
        <div className="rounded-lg bg-muted p-3">
          <p className="text-xs text-muted-foreground">Vehicles free</p>
          <p className="font-heading text-xl font-bold text-foreground mt-1">11</p>
        </div>
      </div>
      <p className="mt-3 text-xs text-tertiary font-semibold">6 bikes · 4 vans · 1 box truck</p>
    </div>
  );
};

const RecentShipmentsTable: React.FC<RecentShipmentsTableProps> = ({ shipments, onOpenDetails }) => {
  return (
    <section className="mt-6 rounded-xl border border-border bg-card overflow-hidden">
      <div className="p-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Recent shipments</h2>
          <p className="mt-1 text-sm text-muted-foreground">Latest multi-vendor consignments across the Lagos delivery network.</p>
        </div>
        <button className="h-9 px-3 rounded-lg border border-border text-sm font-semibold text-foreground hover:bg-secondary transition-colors">
          View all shipments
        </button>
      </div>
      <div className="border-t border-border overflow-x-auto">
        <Table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-muted text-xs font-semibold text-muted-foreground border-b border-border">
              <th className="px-6 py-3">SHIPMENT ID</th>
              <th className="px-6 py-3">ORDER ID</th>
              <th className="px-6 py-3">CUSTOMER</th>
              <th className="px-6 py-3">DESTINATION</th>
              <th className="px-6 py-3">SELLERS</th>
              <th className="px-6 py-3">PACKED WT.</th>
              <th className="px-6 py-3">ASSIGNED DRIVER</th>
              <th className="px-6 py-3">STATUS</th>
              <th className="px-6 py-3">ETA</th>
              <th className="px-6 py-3 text-right">ACTIONS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border text-xs text-foreground">
            {shipments.map((shipment) => {
              let statusClass = 'bg-secondary text-secondary-foreground';
              if (shipment.status === 'Awaiting pickup') statusClass = 'bg-accent text-accent-foreground';
              if (shipment.status === 'Delayed') statusClass = 'bg-destructive text-destructive-foreground';
              if (shipment.status === 'Delivered') statusClass = 'bg-tertiary text-tertiary-foreground';

              return (
                <tr key={shipment.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4 font-semibold">{shipment.id}</td>
                  <td className="px-6 py-4 text-primary font-semibold">{shipment.orderId}</td>
                  <td className="px-6 py-4">{shipment.customer}</td>
                  <td className="px-6 py-4">{shipment.destination}</td>
                  <td className="px-6 py-4">{shipment.sellers}</td>
                  <td className="px-6 py-4">{shipment.weight}</td>
                  <td className="px-6 py-4">{shipment.driver}</td>
                  <td className="px-6 py-4">
                    <span className={`rounded-full px-2 py-1 font-semibold ${statusClass}`}>
                      {shipment.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">{shipment.eta}</td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => onOpenDetails(shipment)}
                      className="text-primary font-semibold hover:underline"
                    >
                      Open
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      </div>
    </section>
  );
};

// --- MAIN COMPONENT ---

export const LogisticsOverview: React.FC = () => {
  // State variables
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedDateRange, setSelectedDateRange] = useState<string>('18–24 Nov');
  const [selectedZone, setSelectedZone] = useState<string>('All Lagos zones');
  const [performanceTimeframe, setPerformanceTimeframe] = useState<string>('Last 7 days');
  const [mapZoom, setMapZoom] = useState<number>(12);
  const [mapStatusFilter, setMapStatusFilter] = useState<string>('All statuses');
  const [shipments] = useState<Shipment[]>(INITIAL_SHIPMENTS);
  
  // UI States
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null);
  const [isPlanning, setIsPlanning] = useState<boolean>(false);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Event Handlers
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleDateRangeSelect = () => {
    const ranges = ['18–24 Nov', '25–30 Nov', '1–7 Dec'];
    const nextIndex = (ranges.indexOf(selectedDateRange) + 1) % ranges.length;
    setSelectedDateRange(ranges[nextIndex]);
    showToast(`Date range updated to ${ranges[nextIndex]}`);
  };

  const handleZoneSelect = () => {
    const zones = ['All Lagos zones', 'Ikeja Zone', 'Lekki Zone', 'Yaba Zone'];
    const nextIndex = (zones.indexOf(selectedZone) + 1) % zones.length;
    setSelectedZone(zones[nextIndex]);
    showToast(`Zone filter updated to ${zones[nextIndex]}`);
  };

  const handleExportReport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      showToast('Report exported successfully as PDF!');
    }, 1200);
  };

  const handlePlanDelivery = () => {
    setIsPlanning(true);
    setTimeout(() => {
      setIsPlanning(false);
      showToast('Delivery planning wizard initialized.');
    }, 1500);
  };

  const handlePerformanceTimeframeChange = (timeframe: string) => {
    setPerformanceTimeframe(timeframe);
    showToast(`Performance timeframe changed to ${timeframe}`);
  };

  const handleMapZoomIn = () => setMapZoom(prev => Math.min(prev + 1, 18));
  const handleMapZoomOut = () => setMapZoom(prev => Math.max(prev - 1, 1));
  
  const handleMapStatusFilterChange = (status: string) => {
    setMapStatusFilter(status);
  };

  const handleOpenShipmentDetails = (shipment: Shipment) => {
    setSelectedShipment(shipment);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Filter shipments based on search query
  const filteredShipments = shipments.filter(shipment => 
    shipment.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    shipment.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
    shipment.driver.toLowerCase().includes(searchQuery.toLowerCase()) ||
    shipment.destination.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative text-foreground">
      {/* Custom CSS Variables Injection */}
      <style>{`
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
          --contrast-exempt: --background,--border,--foreground,--primary,--tertiary;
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
        .bg-card { color: var(--card-foreground); }
        .bg-popover { color: var(--popover-foreground, var(--card-foreground)); }
        .bg-primary { color: var(--primary-foreground); }
        .bg-secondary { color: var(--secondary-foreground); }
        .bg-accent { color: var(--accent-foreground, var(--foreground)); }
        .bg-tertiary { color: var(--tertiary-foreground, var(--primary-foreground)); }
        .bg-destructive { color: var(--destructive-foreground, var(--primary-foreground)); }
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
      `}</style>

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar isOpen={sidebarOpen} onToggle={toggleSidebar} />

        {/* Main Content Area */}
        <main className="flex-1 overflow-x-hidden">
          {/* Header */}
          <Header 
            searchQuery={searchQuery} 
            onSearchChange={handleSearchChange} 
            onNotificationClick={() => showToast('No new notifications.')}
          />

          {/* Dashboard Body */}
          <div className="p-8 max-w-[1440px] mx-auto">
            
            {/* Top Bar / Filters */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
              <div>
                <p className="text-xs text-primary font-semibold tracking-wider">LAGOS NETWORK · MONDAY, 18 NOVEMBER</p>
                <h1 className="mt-1 text-2xl font-heading font-bold text-balance text-foreground">Logistics Overview</h1>
                <p className="mt-1 text-sm text-muted-foreground">Monitor and manage your delivery operations.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button 
                  onClick={handleDateRangeSelect}
                  className="min-h-11 px-3 rounded-lg border border-border text-sm font-semibold flex items-center gap-2 bg-card text-foreground hover:bg-secondary transition-colors"
                >
                  <Icon icon="lucide:calendar" className="text-lg" />
                  {selectedDateRange}
                </button>
                <button 
                  onClick={handleZoneSelect}
                  className="min-h-11 px-3 rounded-lg border border-border text-sm font-semibold flex items-center gap-2 bg-card text-foreground hover:bg-secondary transition-colors"
                >
                  {selectedZone} <Icon icon="lucide:chevron-down" className="text-lg" />
                </button>
                <button 
                  onClick={handleExportReport}
                  disabled={isExporting}
                  className="min-h-11 px-4 rounded-lg border border-border text-sm font-semibold flex items-center gap-2 bg-card text-foreground hover:bg-secondary transition-colors disabled:opacity-50"
                >
                  <Icon icon={isExporting ? "lucide:loader-2" : "lucide:download"} className={`text-lg ${isExporting && 'animate-spin'}`} />
                  {isExporting ? 'Exporting...' : 'Export report'}
                </button>
                <button 
                  onClick={handlePlanDelivery}
                  disabled={isPlanning}
                  className="min-h-11 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-semibold shadow-md flex items-center gap-2 hover:bg-primary/90 transition-colors disabled:opacity-50"
                >
                  <Icon icon={isPlanning ? "lucide:loader-2" : "lucide:route"} className={`text-lg ${isPlanning && 'animate-spin'}`} />
                  {isPlanning ? 'Planning...' : 'Plan Delivery'}
                </button>
              </div>
            </div>

            {/* KPI Cards Grid */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <KPICard 
                title="TOTAL SHIPMENTS" 
                value="1,284" 
                trend="↑ 12.4% vs last week" 
                trendType="up" 
                subtext="Across 38 delivery zones" 
                icon="lucide:package" 
              />
              <KPICard 
                title="PENDING PICKUPS" 
                value="86" 
                trend="11 overdue since 09:00" 
                trendType="down" 
                subtext="75 scheduled for this shift" 
                icon="lucide:map-pin" 
              />
              <KPICard 
                title="ACTIVE DELIVERIES" 
                value="348" 
                trend="↑ 8.2% from morning wave" 
                trendType="up" 
                subtext="97 vehicles reporting live" 
                icon="lucide:truck" 
              />
              <KPICard 
                title="DELIVERED TODAY" 
                value="412" 
                trend="↑ 6.7% vs Monday avg." 
                trendType="up" 
                subtext="₦8.42m order value fulfilled" 
                icon="lucide:circle-check" 
              />
              <KPICard 
                title="ON-TIME DELIVERY" 
                value="94.8%" 
                trend="↑ 2.1pp above target" 
                trendType="up" 
                subtext="Target: 92.0% on-time" 
                icon="lucide:clock" 
              />
              <KPICard 
                title="FAILED DELIVERIES" 
                value="18" 
                trend="6 require triage this hour" 
                trendType="down" 
                subtext="1.4% of completed attempts" 
                icon="lucide:circle-x" 
              />
              <KPICard 
                title="AVG. DELIVERY COST" 
                value="₦3,840" 
                trend="↓ 6.3% per shipment" 
                trendType="up" 
                subtext="Versus ₦4,098 last week" 
                icon="lucide:credit-card" 
              />
              <KPICard 
                title="CONSOLIDATION SAVINGS" 
                value="₦1.86m" 
                trend="↑ 14.8% this week" 
                trendType="up" 
                subtext="302 multi-seller orders bundled" 
                icon="lucide:layers" 
                isPrimary={true}
              />
            </section>

            {/* Charts Section */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-6">
              <DeliveryPerformanceChart 
                timeframe={performanceTimeframe} 
                onTimeframeChange={handlePerformanceTimeframeChange} 
              />
              <ShipmentStatusChart />
              <DeliveryCostTrendChart />
              <ConsolidationImpact />
            </section>

            {/* Live Map & Today's Dispatch */}
            <section className="grid grid-cols-1 lg:grid-cols-5 gap-6 mt-6">
              <LiveDeliveryMap 
                zoom={mapZoom} 
                onZoomIn={handleMapZoomIn} 
                onZoomOut={handleMapZoomOut} 
                statusFilter={mapStatusFilter}
                onStatusFilterChange={handleMapStatusFilterChange}
              />
              <TodayDispatch />
            </section>

            {/* Alerts & Fleet Status */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <UrgentPickups />
              <DeliveryAlerts />
              <FleetAvailable />
            </section>

            {/* Recent Shipments Table */}
            <RecentShipmentsTable 
              shipments={filteredShipments} 
              onOpenDetails={handleOpenShipmentDetails} 
            />

          </div>
        </main>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <NotificationRegion className="fixed bottom-5 right-5 bg-foreground text-background px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 z-50 animate-fade-in">
          <Icon icon="lucide:info" className="text-lg text-primary" />
          <span className="text-sm font-semibold">{toastMessage}</span>
        </NotificationRegion>
      )}

      {/* Shipment Details Modal */}
      {selectedShipment && (
        <Modal onClose={() => setSelectedShipment(null)} label="Shipment Details">
          <div className="bg-card text-card-foreground rounded-xl border border-border max-w-md w-full p-6 shadow-xl relative">
            <button 
              onClick={() => setSelectedShipment(null)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
            >
              <Icon icon="lucide:x" className="text-xl" />
            </button>
            <h3 className="text-lg font-heading font-bold mb-4">Shipment Details</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between border-b border-border pb-2">
                <span className="text-muted-foreground">Shipment ID</span>
                <span className="font-semibold">{selectedShipment.id}</span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span className="text-muted-foreground">Order ID</span>
                <span className="font-semibold text-primary">{selectedShipment.orderId}</span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span className="text-muted-foreground">Customer</span>
                <span className="font-semibold">{selectedShipment.customer}</span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span className="text-muted-foreground">Destination</span>
                <span className="font-semibold">{selectedShipment.destination}</span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span className="text-muted-foreground">Sellers Bundled</span>
                <span className="font-semibold">{selectedShipment.sellers}</span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span className="text-muted-foreground">Weight</span>
                <span className="font-semibold">{selectedShipment.weight}</span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span className="text-muted-foreground">Assigned Driver</span>
                <span className="font-semibold">{selectedShipment.driver}</span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span className="text-muted-foreground">Status</span>
                <span className="font-semibold">{selectedShipment.status}</span>
              </div>
              <div className="flex justify-between pb-2">
                <span className="text-muted-foreground">ETA</span>
                <span className="font-semibold">{selectedShipment.eta}</span>
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <button 
                onClick={() => {
                  showToast(`Re-routing shipment ${selectedShipment.id}...`);
                  setSelectedShipment(null);
                }}
                className="flex-1 py-2 rounded-lg bg-primary text-primary-foreground font-semibold text-xs hover:bg-primary/90 transition-colors"
              >
                Optimize Route
              </button>
              <button 
                onClick={() => setSelectedShipment(null)}
                className="flex-1 py-2 rounded-lg border border-border text-foreground font-semibold text-xs hover:bg-secondary transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default LogisticsOverview;