import { NotificationRegion } from '../components/ui';
import { Input, Badge } from '../components/ui';
import React, { useState, useEffect, useRef } from 'react';
import { Icon } from '@iconify/react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

// --- TYPES & INTERFACES ---

interface Cohort {
  cohort: string;
  sellersStops: string;
  baselineTrips: number;
  consTrips: number;
  estSaving: string;
  outcome: string;
  outcomeType: 'success' | 'warning' | 'danger';
}

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

interface HeaderProps {
  dateRange: string;
  onDateRangeChange: (range: string) => void;
  selectedZone: string;
  onZoneChange: (zone: string) => void;
  onExport: () => void;
  isExporting: boolean;
}

interface KPICardProps {
  title: string;
  value: string;
  subtext: string;
  subtextHighlight?: string;
  isPrimary?: boolean;
}

interface CohortDetailTableProps {
  cohorts: Cohort[];
  searchTerm: string;
  onSearchChange: (term: string) => void;
}

// --- HELPER SUB-COMPONENTS ---

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const navItems = [
    { name: 'Analytics overview', icon: 'lucide:chart-bar' },
    { name: 'Consolidation analytics', icon: 'lucide:layers' },
    { name: 'Financial analytics', icon: 'lucide:credit-card' },
    { name: 'Strategy comparison', icon: 'lucide:route' },
  ];

  return (
    <aside className="w-64 shrink-0 border-r border-border bg-card p-4 flex flex-col min-h-screen">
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
        {navItems.map((item) => {
          const isActive = activeTab === item.name;
          return (
            <button
              key={item.name}
              onClick={() => onTabChange(item.name)}
              className={`w-full min-h-11 rounded-lg px-3 flex items-center gap-3 text-left transition-colors ${
                isActive
                  ? 'bg-secondary text-secondary-foreground font-semibold'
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
        <p className="text-xs font-semibold text-accent-foreground">BASELINE DEFINED</p>
        <p className="mt-1 text-xs text-accent-foreground/80 leading-relaxed">
          Individual baseline assumes separate eligible seller-to-customer journeys.
        </p>
      </div>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({
  dateRange,
  onDateRangeChange,
  selectedZone,
  onZoneChange,
  onExport,
  isExporting,
}) => {
  const [showDateDropdown, setShowDateDropdown] = useState(false);
  const [showZoneDropdown, setShowZoneDropdown] = useState(false);

  const dateOptions = ['01–18 Nov 2025', '19–30 Nov 2025', 'Full Month Nov 2025'];
  const zoneOptions = ['All zones', 'Lagos Mainland', 'Lagos Island', 'Kano Region'];

  const dateRef = useRef<HTMLDivElement>(null);
  const zoneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dateRef.current && !dateRef.current.contains(event.target as Node)) {
        setShowDateDropdown(false);
      }
      if (zoneRef.current && !zoneRef.current.contains(event.target as Node)) {
        setShowZoneDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="h-20 border-b border-border bg-card px-7 flex items-center justify-between relative z-10">
      <div>
        <p className="text-xs text-muted-foreground">Reports &amp; analytics / Consolidation</p>
        <h1 className="mt-1 text-2xl font-heading font-bold text-foreground">Consolidation Analytics</h1>
      </div>
      <div className="flex gap-2 items-center">
        {/* Date Range Dropdown */}
        <div className="relative" ref={dateRef}>
          <button
            onClick={() => setShowDateDropdown(!showDateDropdown)}
            className="min-h-11 rounded-lg border border-border px-3 text-sm font-semibold bg-card text-foreground flex items-center gap-2 hover:bg-muted/30 transition-colors"
          >
            <span>{dateRange}</span>
            <Icon icon="lucide:chevron-down" className="w-4 h-4 text-muted-foreground" />
          </button>
          {showDateDropdown && (
            <div className="absolute right-0 mt-1 w-48 bg-card border border-border rounded-lg shadow-lg py-1 z-20">
              {dateOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => {
                    onDateRangeChange(option);
                    setShowDateDropdown(false);
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-foreground hover:bg-muted transition-colors"
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Zone Dropdown */}
        <div className="relative" ref={zoneRef}>
          <button
            onClick={() => setShowZoneDropdown(!showZoneDropdown)}
            className="min-h-11 rounded-lg border border-border px-3 text-sm font-semibold bg-card text-foreground flex items-center gap-2 hover:bg-muted/30 transition-colors"
          >
            <span>{selectedZone}</span>
            <Icon icon="lucide:chevron-down" className="w-4 h-4 text-muted-foreground" />
          </button>
          {showZoneDropdown && (
            <div className="absolute right-0 mt-1 w-48 bg-card border border-border rounded-lg shadow-lg py-1 z-20">
              {zoneOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => {
                    onZoneChange(option);
                    setShowZoneDropdown(false);
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-foreground hover:bg-muted transition-colors"
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Export Button */}
        <button
          onClick={onExport}
          disabled={isExporting}
          className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold bg-card text-foreground hover:bg-muted/30 transition-colors flex items-center gap-2 disabled:opacity-50"
        >
          {isExporting ? (
            <>
              <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
              <span>Exporting...</span>
            </>
          ) : (
            <>
              <Icon icon="lucide:download" className="w-4 h-4" />
              <span>Export comparison</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
};

const KPICard: React.FC<KPICardProps> = ({
  title,
  value,
  subtext,
  subtextHighlight,
  isPrimary = false,
}) => {
  if (isPrimary) {
    return (
      <div className="rounded-xl bg-primary text-primary-foreground p-4 shadow-sm">
        <p className="text-xs font-semibold opacity-80">{title}</p>
        <p className="mt-3 text-2xl font-heading font-bold">{value}</p>
        <p className="mt-2 text-xs opacity-80">{subtext}</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
      <p className="text-xs font-semibold text-muted-foreground">{title}</p>
      <p className="mt-3 text-2xl font-heading font-bold text-foreground">{value}</p>
      <p className="mt-2 text-xs text-muted-foreground">
        {subtextHighlight && (
          <span className="text-tertiary font-semibold mr-1">{subtextHighlight}</span>
        )}
        {subtext}
      </p>
    </div>
  );
};

const CostComparisonChart: React.FC = () => {
  const data = {
    labels: ['Ikeja / Mainland', 'Yaba / Surulere', 'Lekki / VI', 'Ajah / Ibeju-Lekki'],
    datasets: [
      {
        label: 'Individual baseline (₦m)',
        data: [1.62, 1.48, 2.64, 2.10],
        backgroundColor: '#EC4899',
        borderRadius: 5,
      },
      {
        label: 'Consolidated plan (₦m)',
        data: [0.96, 0.88, 1.54, 1.20],
        backgroundColor: '#5B35F5',
        borderRadius: 5,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        align: 'end' as const,
        labels: {
          usePointStyle: true,
          boxWidth: 8,
          font: {
            family: 'Inter, sans-serif',
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: '#E5E7EB',
        },
        ticks: {
          callback: function (value: any) {
            return '₦' + value + 'm';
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
    <div className="h-64 overflow-hidden">
      <Bar data={data} options={options} />
    </div>
  );
};

const BaselineAtAGlance: React.FC = () => {
  return (
    <div className="col-span-2 rounded-xl border border-border bg-card p-5 shadow-sm flex flex-col justify-between">
      <h2 className="text-lg font-heading font-semibold text-foreground">Baseline at a glance</h2>
      <div className="mt-5 space-y-5 flex-1 flex flex-col justify-center">
        <div>
          <p className="text-xs font-semibold text-muted-foreground">INDIVIDUAL DELIVERY BASELINE</p>
          <p className="mt-1 text-2xl font-heading font-bold text-foreground">1,909 trips</p>
          <p className="mt-1 text-sm text-muted-foreground">₦7.84m estimated operating cost</p>
        </div>
        <div className="border-t border-border pt-4">
          <p className="text-xs font-semibold text-muted-foreground">CONSOLIDATED PLAN</p>
          <p className="mt-1 text-2xl font-heading font-bold text-primary">684 trips</p>
          <p className="mt-1 text-sm text-muted-foreground">₦4.58m estimated operating cost</p>
        </div>
        <div className="rounded-lg bg-secondary p-3 text-sm flex justify-between items-center">
          <span className="text-secondary-foreground font-medium">Trip reduction</span>
          <strong className="text-secondary-foreground font-bold">64.2%</strong>
        </div>
      </div>
    </div>
  );
};

const SavingsByCorridorChart: React.FC = () => {
  const data = {
    labels: ['Lekki / VI', 'Ajah / Ibeju-Lekki', 'Ikeja / Mainland', 'Yaba / Surulere'],
    datasets: [
      {
        data: [1100, 900, 660, 600],
        backgroundColor: ['#5B35F5', '#16A34A', '#EC4899', '#DC2626'],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '68%',
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          usePointStyle: true,
          boxWidth: 8,
          font: {
            family: 'Inter, sans-serif',
          },
        },
      },
    },
  };

  return (
    <div className="h-52 overflow-hidden">
      <Doughnut data={data} options={options} />
    </div>
  );
};

const ConsolidationOutcomes: React.FC = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm flex flex-col justify-between">
      <h2 className="text-lg font-heading font-semibold text-foreground">Consolidation outcomes</h2>
      <div className="mt-5 space-y-4 text-sm flex-1 flex flex-col justify-center">
        <div className="flex justify-between">
          <span className="text-foreground">Completed as planned</span>
          <strong className="text-tertiary">633 · 92.6%</strong>
        </div>
        <div className="flex justify-between">
          <span className="text-foreground">Split after pickup constraint</span>
          <strong className="text-foreground">31 · 4.5%</strong>
        </div>
        <div className="flex justify-between">
          <span className="text-foreground">Deferred for readiness</span>
          <strong className="text-foreground">14 · 2.0%</strong>
        </div>
        <div className="flex justify-between">
          <span className="text-foreground">Cancelled or exception</span>
          <strong className="text-destructive">6 · 0.9%</strong>
        </div>
      </div>
      <div className="mt-5 rounded-lg bg-accent p-3 text-xs text-accent-foreground">
        Success rate reflects operational completion, not a guarantee of financial saving.
      </div>
    </div>
  );
};

const UtilizationGain: React.FC = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm flex flex-col justify-between">
      <div>
        <h2 className="text-lg font-heading font-semibold text-foreground">Utilization gain</h2>
        <p className="mt-1 text-sm text-muted-foreground">Planned payload utilization.</p>
      </div>
      <div className="mt-5 flex-1 flex flex-col justify-center">
        <div className="flex justify-between text-sm">
          <span className="text-foreground">Individual baseline</span>
          <strong className="text-foreground">38%</strong>
        </div>
        <div className="mt-2 h-3 bg-muted rounded-full overflow-hidden">
          <div className="h-full w-2/5 bg-accent rounded-full"></div>
        </div>
        <div className="mt-5 flex justify-between text-sm">
          <span className="text-foreground">Consolidated plan</span>
          <strong className="text-tertiary">74%</strong>
        </div>
        <div className="mt-2 h-3 bg-muted rounded-full overflow-hidden">
          <div className="h-full w-3/4 bg-tertiary rounded-full"></div>
        </div>
      </div>
      <p className="mt-5 text-xs text-muted-foreground">
        Fit approval still requires package dimensions, cargo opening, and handling checks.
      </p>
    </div>
  );
};

const CohortDetailTable: React.FC<CohortDetailTableProps> = ({
  cohorts,
  searchTerm,
  onSearchChange,
}) => {
  return (
    <section className="mt-6 rounded-xl border border-border bg-card overflow-hidden shadow-sm">
      <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Consolidation cohort detail</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Representative route groups with baseline logic and operational result.
          </p>
        </div>
        <div className="relative">
          <Icon
            icon="lucide:search"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4"
          />
          <Input
            type="text"
            placeholder="Search cohorts..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9 pr-4 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-card text-foreground w-full sm:w-64"
          />
        </div>
      </div>
      <div className="grid grid-cols-6 gap-4 bg-muted px-5 py-3 text-xs font-semibold text-muted-foreground">
        <span>COHORT</span>
        <span>SELLERS / STOPS</span>
        <span>BASELINE TRIPS</span>
        <span>CONS. TRIPS</span>
        <span>EST. SAVING</span>
        <span>OUTCOME</span>
      </div>
      <div className="divide-y divide-border">
        {cohorts.length > 0 ? (
          cohorts.map((item, index) => (
            <div key={index} className="grid grid-cols-6 gap-4 px-5 py-4 text-sm items-center hover:bg-muted/20 transition-colors">
              <span className="font-semibold text-foreground">{item.cohort}</span>
              <span className="text-foreground">{item.sellersStops}</span>
              <span className="text-foreground">{item.baselineTrips}</span>
              <span className="text-foreground">{item.consTrips}</span>
              <span className="text-foreground font-medium">{item.estSaving}</span>
              <span
                className={`font-semibold ${
                  item.outcomeType === 'success'
                    ? 'text-tertiary'
                    : item.outcomeType === 'warning'
                    ? 'text-accent-foreground'
                    : 'text-destructive'
                }`}
              >
                {item.outcome}
              </span>
            </div>
          ))
        ) : (
          <div className="p-8 text-center text-muted-foreground text-sm">
            No cohorts found matching your search.
          </div>
        )}
      </div>
    </section>
  );
};

// --- MAIN COMPONENT ---

const ConsolidationAnalytics: React.FC = () => {
  // State variables
  const [activeTab, setActiveTab] = useState<string>('Consolidation analytics');
  const [dateRange, setDateRange] = useState<string>('01–18 Nov 2025');
  const [selectedZone, setSelectedZone] = useState<string>('All zones');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [showToast, setShowToast] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string>('');

  // Cohort data state
  const [cohortData] = useState<Cohort[]>([
    {
      cohort: 'Lekki PM wave',
      sellersStops: '3.1 / 4.1',
      baselineTrips: 312,
      consTrips: 102,
      estSaving: '₦1.10m',
      outcome: '94.1% completed',
      outcomeType: 'success',
    },
    {
      cohort: 'Ajah corridor',
      sellersStops: '2.7 / 3.8',
      baselineTrips: 264,
      consTrips: 93,
      estSaving: '₦900k',
      outcome: '91.4% completed',
      outcomeType: 'success',
    },
    {
      cohort: 'Ikeja seller run',
      sellersStops: '2.5 / 3.2',
      baselineTrips: 201,
      consTrips: 78,
      estSaving: '₦660k',
      outcome: '7 splits reviewed',
      outcomeType: 'warning',
    },
  ]);

  // Event Handlers
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    triggerToast(`Switched to ${tab}`);
  };

  const handleDateRangeChange = (range: string) => {
    setDateRange(range);
    triggerToast(`Date range updated to ${range}`);
  };

  const handleZoneChange = (zone: string) => {
    setSelectedZone(zone);
    triggerToast(`Zone filter updated to ${zone}`);
  };

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      triggerToast('Comparison report exported successfully!');
    }, 1500);
  };

  const triggerToast = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
  };

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => {
        setShowToast(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  // Filter cohort data based on search term
  const filteredCohorts = cohortData.filter((item) =>
    item.cohort.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative text-foreground font-sans">
      {/* Toast Notification */}
      {showToast && (
        <NotificationRegion className="fixed bottom-5 right-5 bg-primary text-primary-foreground px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 z-50 animate-bounce">
          <Icon icon="lucide:info" className="w-5 h-5" />
          <span className="text-sm font-semibold">{toastMessage}</span>
        </NotificationRegion>
      )}

      <div className="flex flex-1">
        {/* Sidebar Component */}
        <Sidebar activeTab={activeTab} onTabChange={handleTabChange} />

        {/* Main Content Area */}
        <main className="flex-1 bg-background">
          {/* Header Component */}
          <Header
            dateRange={dateRange}
            onDateRangeChange={handleDateRangeChange}
            selectedZone={selectedZone}
            onZoneChange={handleZoneChange}
            onExport={handleExport}
            isExporting={isExporting}
          />

          <div className="p-7 max-w-[1600px] mx-auto">
            {/* Info Banner */}
            <div className="rounded-xl bg-accent p-4 flex gap-3 items-start shadow-sm">
              <Icon icon="lucide:info" className="text-primary text-xl shrink-0 mt-0.5" />
              <p className="text-sm text-accent-foreground">
                <span className="font-semibold">Comparison rule:</span> the individual-delivery baseline is a modeled
                estimate of separately dispatched seller pickups and customer deliveries for the same eligible orders.
                Savings are illustrative—not invoices or approved commercial results.
              </p>
            </div>

            {/* KPI Grid */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
              <KPICard
                title="CONSOLIDATED SHIPMENTS"
                value="684"
                subtextHighlight="31.6%"
                subtext="of eligible deliveries"
              />
              <KPICard
                title="AVG. SELLERS / SHIPMENT"
                value="2.8"
                subtext="Eligible seller handovers"
              />
              <KPICard
                title="TRIPS AVOIDED"
                value="1,225"
                subtext="Against individual baseline"
              />
              <KPICard
                title="EST. OPERATING COST SAVED"
                value="₦3.26m"
                subtext="Modeled comparison result"
                isPrimary={true}
              />
              <KPICard
                title="EST. DISTANCE SAVED"
                value="12,840 km"
                subtext="Road-distance estimates only"
              />
              <KPICard
                title="CUSTOMER FEE SAVINGS"
                value="₦1.14m"
                subtext="Illustrative charge scenarios"
              />
              <KPICard
                title="CONSOLIDATION SUCCESS RATE"
                value="92.6%"
                subtextHighlight="633 completed"
                subtext="within plan"
              />
              <KPICard
                title="AVG. VEHICLE UTILIZATION"
                value="74.2%"
                subtext="Payload-based planned utilization"
              />
            </section>

            {/* Charts Section 1 */}
            <section className="grid grid-cols-1 lg:grid-cols-5 gap-5 mt-6">
              {/* Cost Comparison Chart */}
              <div className="lg:col-span-3 rounded-xl border border-border bg-card p-5 shadow-sm flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-lg font-heading font-semibold text-foreground">
                      Cost and trip baseline comparison
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Estimated values in Nigerian naira against separately dispatched deliveries.
                    </p>
                  </div>
                  <Badge className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                    Illustrative model
                  </Badge>
                </div>
                <div className="mt-5">
                  <CostComparisonChart />
                </div>
              </div>

              {/* Baseline At A Glance */}
              <BaselineAtAGlance />
            </section>

            {/* Charts Section 2 */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
              {/* Savings by Corridor */}
              <div className="rounded-xl border border-border bg-card p-5 shadow-sm flex flex-col justify-between">
                <div>
                  <h2 className="text-lg font-heading font-semibold text-foreground">Savings by corridor</h2>
                  <p className="text-xs text-muted-foreground mt-1">
                    Direct labels show estimated avoided operating cost in ₦000.
                  </p>
                </div>
                <div className="mt-5">
                  <SavingsByCorridorChart />
                </div>
              </div>

              {/* Consolidation Outcomes */}
              <ConsolidationOutcomes />

              {/* Utilization Gain */}
              <UtilizationGain />
            </section>

            {/* Cohort Detail Table */}
            <CohortDetailTable
              cohorts={filteredCohorts}
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
            />
          </div>
        </main>
      </div>
    </div>
  );
};

export default ConsolidationAnalytics;