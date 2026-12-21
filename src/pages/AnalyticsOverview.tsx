import { Badge } from '../components/ui';
import React, { useState, useEffect, useRef } from 'react';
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
  type ChartOptions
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

// --- TYPES & INTERFACES ---

interface SidebarProps {
  activeNavigation: string;
  onNavigate: (nav: string) => void;
}

interface HeaderProps {
  selectedDateRange: string;
  selectedZone: string;
  selectedVehicle: string;
  isExporting: boolean;
  onDateRangeChange: (range: string) => void;
  onZoneChange: (zone: string) => void;
  onVehicleChange: (vehicle: string) => void;
  onExport: () => void;
}

interface KPICardProps {
  title: string;
  value: string;
  trend?: string;
  trendType?: 'up' | 'down' | 'neutral' | 'destructive';
  subtext?: string;
  isPrimary?: boolean;
}

interface Driver {
  name: string;
  deliveries: number;
  onTimeRate: number;
}

// --- SUB-COMPONENTS ---

const Sidebar: React.FC<SidebarProps> = ({ activeNavigation, onNavigate }) => {
  const navItems = [
    { name: 'Operations Overview', icon: 'lucide:layout-dashboard' },
    { name: 'Dispatch Board', icon: 'lucide:send' },
    { name: 'Live Tracking Map', icon: 'lucide:activity' },
    { name: 'Reports & analytics', icon: 'lucide:chart-bar' },
    { name: 'Exception Management', icon: 'lucide:circle-alert' },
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
          const isActive = activeNavigation === item.name;
          return (
            <button
              key={item.name}
              onClick={() => onNavigate(item.name)}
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
      <div className="mt-auto rounded-xl bg-accent p-4">
        <p className="text-xs font-semibold text-accent-foreground">REPORTING SCOPE</p>
        <p className="mt-1 text-xs text-accent-foreground/80">
          Illustrative Lagos operations data · refreshed 18 Nov, 08:00 WAT
        </p>
      </div>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({
  selectedDateRange,
  selectedZone,
  selectedVehicle,
  isExporting,
  onDateRangeChange,
  onZoneChange,
  onVehicleChange,
  onExport,
}) => {
  const [dateOpen, setDateOpen] = useState(false);
  const [zoneOpen, setZoneOpen] = useState(false);
  const [vehicleOpen, setVehicleOpen] = useState(false);

  const dateRanges = ['01–18 Nov 2025', 'Last 7 Days', 'Last 30 Days', 'This Month'];
  const zones = ['All Lagos zones', 'Ikeja', 'Yaba', 'Lekki', 'Ajah'];
  const vehicles = ['All vehicles', 'Motorcycle', 'Van', 'Light-duty truck'];

  const useOutsideClick = (callback: () => void) => {
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (ref.current && !ref.current.contains(event.target as Node)) {
          callback();
        }
      };
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [callback]);
    return ref;
  };

  const dateRef = useOutsideClick(() => setDateOpen(false));
  const zoneRef = useOutsideClick(() => setZoneOpen(false));
  const vehicleRef = useOutsideClick(() => setVehicleOpen(false));

  return (
    <header className="h-20 border-b border-border bg-card px-7 flex items-center justify-between sticky top-0 z-30">
      <div>
        <p className="text-xs text-muted-foreground">Reports &amp; analytics / Network view</p>
        <h1 className="mt-1 text-2xl font-heading font-bold text-foreground">Analytics Overview</h1>
      </div>
      <div className="flex gap-2 items-center">
        {/* Date Range Selector */}
        <div className="relative" ref={dateRef}>
          <button
            onClick={() => setDateOpen(!dateOpen)}
            className="min-h-11 rounded-lg border border-border bg-card px-3 text-sm font-semibold flex items-center gap-2 hover:bg-muted/30 transition-colors"
          >
            {selectedDateRange}
            <Icon icon="lucide:chevron-down" className="w-4 h-4 text-muted-foreground" />
          </button>
          {dateOpen && (
            <div className="absolute right-0 mt-1 w-48 bg-card border border-border rounded-lg shadow-lg py-1 z-50">
              {dateRanges.map((range) => (
                <button
                  key={range}
                  onClick={() => {
                    onDateRangeChange(range);
                    setDateOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-muted transition-colors"
                >
                  {range}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Zone Selector */}
        <div className="relative" ref={zoneRef}>
          <button
            onClick={() => setZoneOpen(!zoneOpen)}
            className="min-h-11 rounded-lg border border-border bg-card px-3 text-sm font-semibold flex items-center gap-2 hover:bg-muted/30 transition-colors"
          >
            {selectedZone}
            <Icon icon="lucide:chevron-down" className="w-4 h-4 text-muted-foreground" />
          </button>
          {zoneOpen && (
            <div className="absolute right-0 mt-1 w-48 bg-card border border-border rounded-lg shadow-lg py-1 z-50">
              {zones.map((zone) => (
                <button
                  key={zone}
                  onClick={() => {
                    onZoneChange(zone);
                    setZoneOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-muted transition-colors"
                >
                  {zone}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Vehicle Selector */}
        <div className="relative" ref={vehicleRef}>
          <button
            onClick={() => setVehicleOpen(!vehicleOpen)}
            className="min-h-11 rounded-lg border border-border bg-card px-3 text-sm font-semibold flex items-center gap-2 hover:bg-muted/30 transition-colors"
          >
            {selectedVehicle}
            <Icon icon="lucide:chevron-down" className="w-4 h-4 text-muted-foreground" />
          </button>
          {vehicleOpen && (
            <div className="absolute right-0 mt-1 w-48 bg-card border border-border rounded-lg shadow-lg py-1 z-50">
              {vehicles.map((vehicle) => (
                <button
                  key={vehicle}
                  onClick={() => {
                    onVehicleChange(vehicle);
                    setVehicleOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-muted transition-colors"
                >
                  {vehicle}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Export Button */}
        <button
          onClick={onExport}
          disabled={isExporting}
          className="min-h-11 rounded-lg border border-border bg-card px-4 text-sm font-semibold flex items-center gap-2 hover:bg-muted/30 transition-colors disabled:opacity-50"
        >
          <Icon icon={isExporting ? "lucide:loader-2" : "lucide:download"} className={`w-4 h-4 ${isExporting ? 'animate-spin' : ''}`} />
          {isExporting ? 'Exporting...' : 'Export'}
        </button>
      </div>
    </header>
  );
};

const KPICard: React.FC<KPICardProps> = ({
  title,
  value,
  trend,
  trendType = 'neutral',
  subtext,
  isPrimary = false,
}) => {
  const getTrendColor = () => {
    switch (trendType) {
      case 'up':
        return 'text-tertiary';
      case 'down':
        return 'text-destructive';
      case 'destructive':
        return 'text-destructive';
      default:
        return 'text-muted-foreground';
    }
  };

  if (isPrimary) {
    return (
      <div className="rounded-xl bg-primary text-primary-foreground p-4 shadow-sm">
        <p className="text-xs font-semibold opacity-80">{title}</p>
        <p className="mt-3 text-2xl font-heading font-bold">{value}</p>
        {subtext && <p className="mt-2 text-xs opacity-80">{subtext}</p>}
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
      <p className="text-xs font-semibold text-muted-foreground">{title}</p>
      <p className="mt-3 text-2xl font-heading font-bold text-foreground">{value}</p>
      {trend && (
        <p className={`mt-2 text-xs font-semibold ${getTrendColor()}`}>
          {trend} <span className="text-muted-foreground font-normal">{subtext}</span>
        </p>
      )}
      {!trend && subtext && <p className="mt-2 text-xs text-muted-foreground">{subtext}</p>}
    </div>
  );
};

const DeliveryVolumeChart: React.FC = () => {
  const data = {
    labels: ['01 Nov', '04 Nov', '07 Nov', '10 Nov', '13 Nov', '16 Nov', '18 Nov'],
    datasets: [
      {
        label: 'Completed deliveries',
        data: [468, 536, 584, 610, 642, 731, 715],
        borderColor: '#5B35F5',
        backgroundColor: 'rgba(91, 53, 245, 0.10)',
        fill: true,
        tension: 0.35,
        pointRadius: 3,
      },
      {
        label: 'Delayed deliveries',
        data: [42, 39, 47, 41, 35, 38, 44],
        borderColor: '#DC2626',
        backgroundColor: 'transparent',
        fill: false,
        tension: 0.35,
        pointRadius: 3,
        borderDash: [5, 4],
      },
    ],
  };

  const options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        align: 'end',
        labels: {
          usePointStyle: true,
          boxWidth: 8,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: '#E5E7EB',
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <div className="h-56">
      <Line data={data} options={options} />
    </div>
  );
};

const TimelinessChart: React.FC = () => {
  const data = {
    labels: ['Ikeja', 'Yaba', 'Lekki', 'Ajah'],
    datasets: [
      {
        label: 'On time',
        data: [1124, 986, 1288, 888],
        backgroundColor: '#16A34A',
        borderRadius: 5,
      },
      {
        label: 'Delayed',
        data: [62, 55, 78, 46],
        backgroundColor: '#DC2626',
        borderRadius: 5,
      },
    ],
  };

  const options: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        align: 'end',
        labels: {
          usePointStyle: true,
          boxWidth: 8,
        },
      },
    },
    scales: {
      x: {
        stacked: true,
        grid: {
          display: false,
        },
      },
      y: {
        stacked: true,
        beginAtZero: true,
        grid: {
          color: '#E5E7EB',
        },
      },
    },
  };

  return (
    <div className="h-56">
      <Bar data={data} options={options} />
    </div>
  );
};

const FleetUtilizationList: React.FC = () => {
  const fleetData = [
    { category: 'Motorcycle', trips: '1,188 trips', percentage: 64, color: 'bg-primary' },
    { category: 'Van', trips: '2,340 trips', percentage: 78, color: 'bg-tertiary' },
    { category: 'Light-duty truck', trips: '758 trips', percentage: 71, color: 'bg-accent' },
  ];

  return (
    <div className="space-y-4 text-sm">
      {fleetData.map((item) => (
        <div key={item.category}>
          <div className="flex justify-between text-foreground">
            <span>{item.category} · {item.trips}</span>
            <span className="font-semibold">{item.percentage}%</span>
          </div>
          <div className="mt-2 h-2 rounded-full bg-muted">
            <div
              className={`h-full rounded-full ${item.color}`}
              style={{ width: `${item.percentage}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
};

const ZoneCostChart: React.FC = () => {
  const data = {
    labels: ['Ikeja', 'Yaba', 'Lekki', 'Ajah'],
    datasets: [
      {
        label: '₦ per delivery',
        data: [3420, 3710, 4680, 4920],
        backgroundColor: ['#5B35F5', '#5B35F5', '#EC4899', '#DC2626'],
        borderRadius: 6,
      },
    ],
  };

  const options: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: '#E5E7EB',
        },
        ticks: {
          callback: function (value) {
            return '₦' + (Number(value) / 1000) + 'k';
          },
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <div className="h-52">
      <Bar data={data} options={options} />
    </div>
  );
};

const ConsolidationSavingsCard: React.FC<{ onViewAnalysis: () => void }> = ({ onViewAnalysis }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 flex flex-col justify-between h-full">
      <div>
        <h2 className="text-lg font-heading font-semibold text-foreground">Individual vs consolidated cost</h2>
        <p className="mt-1 text-sm text-muted-foreground">Baseline: separately dispatched seller-to-customer deliveries.</p>
        <div className="mt-5 space-y-5">
          <div>
            <div className="flex justify-between text-sm text-foreground">
              <span>Individual baseline</span>
              <strong>₦7.84m</strong>
            </div>
            <div className="mt-2 h-3 rounded-full bg-muted">
              <div className="h-full w-full rounded-full bg-accent"></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm text-foreground">
              <span>Consolidated actual plan</span>
              <strong className="text-tertiary">₦4.58m</strong>
            </div>
            <div className="mt-2 h-3 rounded-full bg-muted">
              <div className="h-full w-3/5 rounded-full bg-tertiary"></div>
            </div>
          </div>
          <div className="rounded-lg bg-secondary p-3 text-sm flex justify-between items-center">
            <span className="text-muted-foreground">Estimated avoided cost</span>
            <strong className="text-foreground">₦3.26m</strong>
          </div>
        </div>
      </div>
      <button
        onClick={onViewAnalysis}
        className="mt-5 text-sm text-primary font-semibold flex items-center gap-1 hover:underline text-left self-start"
      >
        View consolidation analysis <Icon icon="lucide:arrow-right" className="w-4 h-4" />
      </button>
    </div>
  );
};

const ExceptionBreakdownList: React.FC<{ onOpenQueue: () => void }> = ({ onOpenQueue }) => {
  const exceptions = [
    { label: 'Customer unavailable', count: 29, percentage: 35 },
    { label: 'Traffic delay', count: 21, percentage: 26 },
    { label: 'Incorrect address', count: 14, percentage: 17 },
    { label: 'Damaged package', count: 10, percentage: 12 },
    { label: 'Vehicle breakdown', count: 8, percentage: 10 },
  ];

  return (
    <div className="rounded-xl border border-border bg-card p-5 flex flex-col justify-between h-full">
      <div>
        <h2 className="text-lg font-heading font-semibold text-foreground">Exception breakdown</h2>
        <div className="mt-4 space-y-3 text-sm">
          {exceptions.map((item) => (
            <div key={item.label} className="flex justify-between text-foreground">
              <span>{item.label}</span>
              <span className="font-semibold">{item.count} · {item.percentage}%</span>
            </div>
          ))}
        </div>
      </div>
      <button
        onClick={onOpenQueue}
        className="mt-5 text-sm text-primary font-semibold hover:underline text-left self-start"
      >
        Open exception queue
      </button>
    </div>
  );
};

const DriverPerformanceGrid: React.FC<{ onViewAll: () => void }> = ({ onViewAll }) => {
  const drivers: Driver[] = [
    { name: 'Michael Eze', deliveries: 186, onTimeRate: 96.2 },
    { name: 'Sadiq Bello', deliveries: 172, onTimeRate: 95.4 },
    { name: 'Chidera Okoro', deliveries: 161, onTimeRate: 93.8 },
    { name: 'Tunde Musa', deliveries: 144, onTimeRate: 91.7 },
  ];

  return (
    <section className="mt-6 rounded-xl border border-border bg-card p-5">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Driver performance comparison</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Completed deliveries, on-time rate, and exception count · illustrative period.
          </p>
        </div>
        <button
          onClick={onViewAll}
          className="text-sm text-primary font-semibold hover:underline"
        >
          View all drivers
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 mt-5 text-sm">
        {drivers.map((driver) => (
          <div key={driver.name} className="rounded-lg bg-muted p-4">
            <p className="font-semibold text-foreground">{driver.name}</p>
            <p className="mt-2 text-xl font-heading font-bold text-foreground">{driver.deliveries}</p>
            <p className="text-xs text-muted-foreground">deliveries · {driver.onTimeRate}% on time</p>
          </div>
        ))}
        <div className="rounded-lg bg-accent p-4">
          <p className="font-semibold text-accent-foreground">Pickup performance</p>
          <p className="mt-2 text-xl font-heading font-bold text-accent-foreground">91.1%</p>
          <p className="text-xs text-accent-foreground/80">ready within scheduled window</p>
        </div>
      </div>
    </section>
  );
};

// --- MAIN COMPONENT ---

const AnalyticsOverview: React.FC = () => {
  // State variables
  const [selectedDateRange, setSelectedDateRange] = useState<string>('01–18 Nov 2025');
  const [selectedZone, setSelectedZone] = useState<string>('All Lagos zones');
  const [selectedVehicle, setSelectedVehicle] = useState<string>('All vehicles');
  const [activeNavigation, setActiveNavigation] = useState<string>('Reports & analytics');
  const [isExporting, setIsExporting] = useState<boolean>(false);

  // Event Handlers
  const handleDateRangeChange = (range: string) => {
    setSelectedDateRange(range);
  };

  const handleZoneChange = (zone: string) => {
    setSelectedZone(zone);
  };

  const handleVehicleChange = (vehicle: string) => {
    setSelectedVehicle(vehicle);
  };

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert('Report data exported successfully as CSV!');
    }, 1500);
  };

  const handleNavigationClick = (nav: string) => {
    setActiveNavigation(nav);
  };

  const handleViewAllDrivers = () => {
    alert('Navigating to detailed driver performance directory...');
  };

  const handleOpenExceptionQueue = () => {
    alert('Opening exception queue...');
  };

  const handleViewConsolidationAnalysis = () => {
    alert('Opening consolidation analysis dashboard...');
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative">
      {/* Injecting custom styles for theme variables and legibility-adjusted text colors */}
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
          --font-sans: Inter, sans-serif;
          --font-heading: Inter, sans-serif;
          --font-mono: JetBrains Mono, monospace;
          --shadow-offset-x: 0;
          --shadow-offset-y: 10;
          --shadow-blur: 30;
          --shadow-spread: -8;
          --shadow-color: rgba(15, 23, 42, 0.12);
          --tertiary-foreground: #272727;
          --destructive-foreground: #FFFFFF;
          --primary-text: #4c26d9;
          --secondary-text: #787580;
          --accent-text: #84717C;
          --destructive-text: #DC2626;
          --tertiary-text: #15803d;
        }

        .bg-card { color: var(--card-foreground); }
        .bg-primary { color: var(--primary-foreground); }
        .bg-secondary { color: var(--secondary-foreground); }
        .bg-accent { color: var(--accent-foreground, var(--foreground)); }

        .text-primary { color: var(--primary-text, var(--primary)); }
        .text-secondary { color: var(--secondary-text, var(--secondary)); }
        .text-tertiary { color: var(--tertiary-text, var(--tertiary)); }
        .text-accent { color: var(--accent-text, var(--accent)); }
        .text-destructive { color: var(--destructive-text, var(--destructive)); }
      `}} />

      <div className="flex flex-1">
        {/* Sidebar Component */}
        <Sidebar activeNavigation={activeNavigation} onNavigate={handleNavigationClick} />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto">
          {/* Header Component */}
          <Header
            selectedDateRange={selectedDateRange}
            selectedZone={selectedZone}
            selectedVehicle={selectedVehicle}
            isExporting={isExporting}
            onDateRangeChange={handleDateRangeChange}
            onZoneChange={handleZoneChange}
            onVehicleChange={handleVehicleChange}
            onExport={handleExport}
          />

          <div className="p-7 max-w-[1600px] mx-auto">
            {/* Info Banner */}
            <div className="rounded-xl bg-secondary p-4 flex items-start gap-3 shadow-sm">
              <Icon icon="lucide:info" className="text-primary text-xl shrink-0 mt-0.5" />
              <p className="text-sm text-secondary-foreground">
                <span className="font-semibold">Illustrative reporting dataset.</span> Performance and currency values are synthetic planning examples, not a live operational ledger. Financial estimates are labelled at source.
              </p>
            </div>

            {/* KPI Cards Grid */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
              <KPICard
                title="COMPLETED DELIVERIES"
                value="4,286"
                trend="↑ 8.4%"
                trendType="up"
                subtext="vs prior period"
              />
              <KPICard
                title="ON-TIME DELIVERY RATE"
                value="93.8%"
                trend="↑ 1.6pp"
                trendType="up"
                subtext="target 92.0%"
              />
              <KPICard
                title="AVG. DELIVERY DURATION"
                value="3h 46m"
                trend="↓ 18 min"
                trendType="up" // Green trend because duration decreased (positive)
                subtext="vs prior period"
              />
              <KPICard
                title="AVG. DELIVERY COST"
                value="₦4,180"
                subtext="Estimated blended cost"
              />
              <KPICard
                title="COST PER KILOMETRE"
                value="₦318"
                trend="↓ 5.8%"
                trendType="up" // Green trend because cost decreased (positive)
                subtext="illustrative estimate"
              />
              <KPICard
                title="CONSOLIDATION SAVINGS"
                value="₦3.26m"
                isPrimary={true}
                subtext="Estimated against individual baseline"
              />
              <KPICard
                title="VEHICLE UTILIZATION"
                value="72.4%"
                trend="↑ 4.1pp"
                trendType="up"
                subtext="planned payload"
              />
              <KPICard
                title="FAILED DELIVERY RATE"
                value="1.9%"
                trend="82 cases"
                trendType="destructive"
                subtext="require review"
              />
            </section>

            {/* Charts Section 1 */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-6">
              {/* Delivery Volume Trend */}
              <div className="lg:col-span-2 rounded-xl border border-border bg-card p-5 shadow-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-lg font-heading font-semibold text-foreground">Delivery volume trend</h2>
                    <p className="mt-1 text-sm text-muted-foreground">Completed delivery volume across the reporting period.</p>
                  </div>
                  <Badge className="text-xs rounded-full bg-muted px-3 py-2 font-semibold text-muted-foreground">
                    Daily · illustrative
                  </Badge>
                </div>
                <div className="mt-5">
                  <DeliveryVolumeChart />
                </div>
              </div>

              {/* On-time vs Delayed */}
              <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
                <h2 className="text-lg font-heading font-semibold text-foreground">On-time versus delayed deliveries</h2>
                <p className="mt-1 text-sm text-muted-foreground">Direct values are shown for accessible comparison.</p>
                <div className="mt-5">
                  <TimelinessChart />
                </div>
              </div>
            </section>

            {/* Fleet Utilization & Cost Section */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-6">
              {/* Fleet Utilization */}
              <div className="rounded-xl border border-border bg-card p-5 shadow-sm flex flex-col justify-between">
                <div>
                  <h2 className="text-lg font-heading font-semibold text-foreground">Fleet utilization by vehicle category</h2>
                  <p className="mt-1 text-sm text-muted-foreground mb-5">Utilization rates across active vehicle categories.</p>
                  <FleetUtilizationList />
                </div>
              </div>

              {/* Cost by Delivery Zone */}
              <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
                <h2 className="text-lg font-heading font-semibold text-foreground">Cost by delivery zone</h2>
                <p className="mt-1 text-sm text-muted-foreground">Estimated average cost per delivery.</p>
                <div className="mt-5">
                  <ZoneCostChart />
                </div>
              </div>

              {/* Consolidation Savings Card */}
              <ConsolidationSavingsCard onViewAnalysis={handleViewConsolidationAnalysis} />
            </section>

            {/* Exceptions & Driver Performance */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-6">
              {/* Exception Breakdown */}
              <div className="lg:col-span-1">
                <ExceptionBreakdownList onOpenQueue={handleOpenExceptionQueue} />
              </div>

              {/* Driver Performance Grid */}
              <div className="lg:col-span-2">
                <DriverPerformanceGrid onViewAll={handleViewAllDrivers} />
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AnalyticsOverview;
