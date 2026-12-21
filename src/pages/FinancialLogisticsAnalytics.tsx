import { NotificationRegion } from '../components/ui';
import { Input, Badge } from '../components/ui';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Icon } from '@iconify/react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

// --- TYPES & INTERFACES ---

interface DateRange {
  startDate: string;
  endDate: string;
}

interface SidebarProps {
  activeNavigation: string;
  onNavigate: (view: string) => void;
}

interface HeaderProps {
  selectedDateRange: DateRange;
  selectedZone: string;
  selectedVehicle: string;
  isExporting: boolean;
  onDateRangeChange: (range: DateRange) => void;
  onZoneChange: (zone: string) => void;
  onVehicleChange: (vehicle: string) => void;
  onExport: () => void;
}

interface KPICardProps {
  title: string;
  value: string;
  subtext: string;
  subtextColorClass?: string;
  isPrimary?: boolean;
}

interface KPIGridProps {
  metrics: {
    customerCharges: string;
    estOperatingCosts: string;
    actualRecordedCosts: string;
    estDeliveryMargin: string;
    platformSubsidies: string;
    sellerContributions: string;
    costDiscrepancies: string;
    actualVsEstVariance: string;
    discrepancyCount: number;
    captureCoverage: string;
  };
}

interface FinanceTrendChartProps {
  selectedZone: string;
  selectedVehicle: string;
}

interface CostProvenanceBreakdownProps {
  actualRecorded: string;
  estimated: string;
  captureGap: string;
}

interface VehicleCostChartProps {
  selectedZone: string;
}

interface ZoneCostListProps {
  selectedVehicle: string;
}

interface MarginBridgeListProps {
  customerCharges: string;
  sellerContributions: string;
  platformSubsidies: string;
  estOperatingCosts: string;
  estMargin: string;
}

interface DiscrepancyItem {
  id: string;
  dispatch: string;
  vehicleZone: string;
  estimatedCost: string;
  actualRecorded: string;
  variance: string;
  varianceType: 'positive' | 'negative';
  status: string;
}

interface DiscrepancyRegisterProps {
  items: DiscrepancyItem[];
  onResolve: (id: string) => void;
}

// --- HELPER SUB-COMPONENTS ---

const Sidebar: React.FC<SidebarProps> = ({ activeNavigation, onNavigate }) => {
  const navItems = [
    { name: 'Analytics Overview', icon: 'lucide:chart-bar' },
    { name: 'Consolidation Analytics', icon: 'lucide:layers' },
    { name: 'Financial Logistics Analytics', icon: 'lucide:credit-card' },
    { name: 'Pricing Rules', icon: 'lucide:tag' },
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
      <nav className="space-y-1 text-sm flex-1">
        {navItems.map((item) => {
          const isActive = activeNavigation === item.name;
          return (
            <button
              key={item.name}
              onClick={() => onNavigate(item.name)}
              className={`w-full min-h-11 rounded-lg px-3 flex items-center gap-3 font-medium transition-colors text-left ${
                isActive
                  ? 'bg-secondary text-secondary-foreground font-semibold'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <Icon icon={item.icon} className="w-5 h-5" />
              {item.name === 'Financial Logistics Analytics' ? 'Financial analytics' : item.name}
            </button>
          );
        })}
      </nav>
      <div className="mt-auto rounded-xl bg-accent p-4 border border-pink-100">
        <p className="text-xs font-semibold text-accent-foreground tracking-wider">COST PROVENANCE</p>
        <p className="mt-1 text-xs text-accent-foreground/80 leading-relaxed">
          Actual records only where captured; remaining values are estimated and visibly labelled.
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
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showZoneDropdown, setShowZoneDropdown] = useState(false);
  const [showVehicleDropdown, setShowVehicleDropdown] = useState(false);

  const datePickerRef = useRef<HTMLDivElement>(null);
  const zoneRef = useRef<HTMLDivElement>(null);
  const vehicleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (datePickerRef.current && !datePickerRef.current.contains(event.target as Node)) {
        setShowDatePicker(false);
      }
      if (zoneRef.current && !zoneRef.current.contains(event.target as Node)) {
        setShowZoneDropdown(false);
      }
      if (vehicleRef.current && !vehicleRef.current.contains(event.target as Node)) {
        setShowVehicleDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const zones = ['All Lagos zones', 'Lekki & Victoria Island', 'Ajah & Ibeju-Lekki', 'Ikeja & Mainland', 'Yaba & Surulere'];
  const vehicles = ['All vehicles', 'Motorcycle', 'Van', 'Light truck', 'Heavy truck'];

  return (
    <header className="h-20 border-b border-border bg-card px-7 flex items-center justify-between sticky top-0 z-10">
      <div>
        <p className="text-xs text-muted-foreground">Reports &amp; analytics / Finance view</p>
        <h1 className="mt-1 text-2xl font-heading font-bold text-foreground">Financial Logistics Analytics</h1>
      </div>
      <div className="flex gap-2 items-center">
        {/* Date Range Picker */}
        <div className="relative" ref={datePickerRef}>
          <button
            onClick={() => setShowDatePicker(!showDatePicker)}
            className="min-h-11 rounded-lg border border-border bg-card px-3 text-sm font-semibold flex items-center gap-2 hover:bg-muted transition-colors"
          >
            <Icon icon="lucide:calendar" className="w-4 h-4 text-muted-foreground" />
            {selectedDateRange.startDate === '2025-11-01' && selectedDateRange.endDate === '2025-11-18'
              ? '01–18 Nov 2025'
              : `${selectedDateRange.startDate} to ${selectedDateRange.endDate}`}
          </button>
          {showDatePicker && (
            <div className="absolute right-0 mt-2 w-72 bg-card border border-border rounded-xl shadow-lg p-4 z-20">
              <p className="text-xs font-semibold text-muted-foreground mb-3">Select Date Range</p>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-muted-foreground block mb-1">Start Date</label>
                  <Input
                    type="date"
                    value={selectedDateRange.startDate}
                    onChange={(e) => onDateRangeChange({ ...selectedDateRange, startDate: e.target.value })}
                    className="w-full border border-border rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground block mb-1">End Date</label>
                  <Input
                    type="date"
                    value={selectedDateRange.endDate}
                    onChange={(e) => onDateRangeChange({ ...selectedDateRange, endDate: e.target.value })}
                    className="w-full border border-border rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="flex gap-2 pt-2">
                  <button
                    onClick={() => onDateRangeChange({ startDate: '2025-11-01', endDate: '2025-11-18' })}
                    className="flex-1 text-xs py-2 border border-border rounded-lg hover:bg-muted transition-colors"
                  >
                    Reset
                  </button>
                  <button
                    onClick={() => setShowDatePicker(false)}
                    className="flex-1 text-xs py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
                  >
                    Apply
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Zone Filter */}
        <div className="relative" ref={zoneRef}>
          <button
            onClick={() => setShowZoneDropdown(!showZoneDropdown)}
            className="min-h-11 rounded-lg border border-border bg-card px-3 text-sm font-semibold flex items-center gap-2 hover:bg-muted transition-colors"
          >
            <Icon icon="lucide:map-pin" className="w-4 h-4 text-muted-foreground" />
            {selectedZone}
          </button>
          {showZoneDropdown && (
            <div className="absolute right-0 mt-2 w-56 bg-card border border-border rounded-xl shadow-lg py-1 z-20">
              {zones.map((zone) => (
                <button
                  key={zone}
                  onClick={() => {
                    onZoneChange(zone);
                    setShowZoneDropdown(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-muted transition-colors ${
                    selectedZone === zone ? 'font-semibold text-primary bg-secondary' : 'text-foreground'
                  }`}
                >
                  {zone}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Vehicle Filter */}
        <div className="relative" ref={vehicleRef}>
          <button
            onClick={() => setShowVehicleDropdown(!showVehicleDropdown)}
            className="min-h-11 rounded-lg border border-border bg-card px-3 text-sm font-semibold flex items-center gap-2 hover:bg-muted transition-colors"
          >
            <Icon icon="lucide:truck" className="w-4 h-4 text-muted-foreground" />
            {selectedVehicle}
          </button>
          {showVehicleDropdown && (
            <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-xl shadow-lg py-1 z-20">
              {vehicles.map((vehicle) => (
                <button
                  key={vehicle}
                  onClick={() => {
                    onVehicleChange(vehicle);
                    setShowVehicleDropdown(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-muted transition-colors ${
                    selectedVehicle === vehicle ? 'font-semibold text-primary bg-secondary' : 'text-foreground'
                  }`}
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
          className="min-h-11 rounded-lg border border-border bg-card px-4 text-sm font-semibold flex items-center gap-2 hover:bg-muted transition-colors disabled:opacity-50"
        >
          {isExporting ? (
            <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
          ) : (
            <Icon icon="lucide:download" className="w-4 h-4" />
          )}
          {isExporting ? 'Exporting...' : 'Export'}
        </button>
      </div>
    </header>
  );
};

const AlertBanner: React.FC = () => (
  <div className="rounded-xl bg-accent p-4 flex items-start gap-3 border border-pink-100">
    <Icon icon="lucide:circle-alert" className="text-destructive text-xl shrink-0 mt-0.5" />
    <p className="text-sm text-accent-foreground leading-relaxed">
      <span className="font-semibold">Financial interpretation:</span> customer charges and contributions are illustrative reporting data. “Actual recorded cost” means a captured operational record; all other cost values are estimates and are not invoices, tariff approvals, or accounting postings.
    </p>
  </div>
);

const KPICard: React.FC<KPICardProps> = ({ title, value, subtext, subtextColorClass = 'text-muted-foreground', isPrimary = false }) => {
  return (
    <div className={`rounded-xl p-5 transition-all border ${
      isPrimary 
        ? 'bg-primary text-primary-foreground border-primary shadow-md' 
        : 'bg-card text-foreground border-border hover:border-muted-foreground/30'
    }`}>
      <p className={`text-xs font-semibold tracking-wider ${isPrimary ? 'opacity-80' : 'text-muted-foreground'}`}>
        {title}
      </p>
      <p className="mt-3 text-2xl font-heading font-bold">
        {value}
      </p>
      <p className={`mt-2 text-xs ${isPrimary ? 'opacity-80' : subtextColorClass}`}>
        {subtext}
      </p>
    </div>
  );
};

const KPIGrid: React.FC<KPIGridProps> = ({ metrics }) => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
      <KPICard
        title="CUSTOMER DELIVERY CHARGES"
        value={metrics.customerCharges}
        subtext="Illustrative billed-fee view"
      />
      <KPICard
        title="EST. OPERATING COSTS"
        value={metrics.estOperatingCosts}
        subtext="Modeled from rate inputs"
      />
      <KPICard
        title="ACTUAL RECORDED COSTS"
        value={metrics.actualRecordedCosts}
        subtext={`${metrics.captureCoverage} cost capture coverage`}
        subtextColorClass="text-emerald-600 font-semibold"
      />
      <KPICard
        title="EST. DELIVERY MARGIN"
        value={metrics.estDeliveryMargin}
        subtext="Before unreconciled actual costs"
        isPrimary={true}
      />
      <KPICard
        title="PLATFORM SUBSIDIES"
        value={metrics.platformSubsidies}
        subtext="Illustrative funded adjustments"
      />
      <KPICard
        title="SELLER CONTRIBUTIONS"
        value={metrics.sellerContributions}
        subtext="Reported contribution value"
      />
      <KPICard
        title="COST DISCREPANCIES"
        value={metrics.costDiscrepancies}
        subtext={`${metrics.discrepancyCount} records need reconciliation`}
        subtextColorClass="text-destructive font-semibold"
      />
      <KPICard
        title="ACTUAL VS EST. VARIANCE"
        value={metrics.actualVsEstVariance}
        subtext="On captured-cost cohort"
        subtextColorClass="text-destructive font-semibold"
      />
    </section>
  );
};

const FinanceTrendChart: React.FC<FinanceTrendChartProps> = ({ selectedZone, selectedVehicle }) => {
  // Simulate data variation based on filters
  const multiplier = selectedZone === 'All Lagos zones' ? 1 : 0.35;
  const vehicleMultiplier = selectedVehicle === 'All vehicles' ? 1 : 0.45;
  const scale = multiplier * vehicleMultiplier;

  const data = {
    labels: ['01–04 Nov', '05–08 Nov', '09–12 Nov', '13–15 Nov', '16–18 Nov'],
    datasets: [
      {
        label: 'Customer charges',
        data: [3.48, 3.92, 4.02, 4.36, 4.04].map(v => Number((v * scale).toFixed(2))),
        backgroundColor: '#5B35F5',
        borderRadius: 4,
      },
      {
        label: 'Est. operating cost',
        data: [3.20, 3.54, 3.68, 3.94, 3.58].map(v => Number((v * scale).toFixed(2))),
        backgroundColor: '#EC4899',
        borderRadius: 4,
      },
      {
        label: 'Actual recorded cost',
        data: [2.10, 2.24, 2.38, 2.56, 2.00].map(v => Number((v * scale).toFixed(2))),
        backgroundColor: '#16A34A',
        borderRadius: 4,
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
            family: 'Inter',
            size: 11,
          }
        },
      },
      tooltip: {
        callbacks: {
          label: function (context: any) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            if (context.parsed.y !== null) {
              label += '₦' + context.parsed.y + 'm';
            }
            return label;
          }
        }
      }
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
          font: {
            family: 'Inter',
            size: 10,
          }
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            family: 'Inter',
            size: 10,
          }
        }
      },
    },
  };

  return (
    <div className="col-span-1 lg:col-span-3 rounded-xl border border-border bg-card p-5">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Charges, estimated costs &amp; actual recorded costs</h2>
          <p className="mt-1 text-sm text-muted-foreground">Monthly totals in ₦m. Actual is absent where no record was captured.</p>
        </div>
        <Badge className="rounded-full bg-secondary text-secondary-foreground px-3 py-1 text-xs font-semibold">
          ₦ million
        </Badge>
      </div>
      <div className="mt-5 h-64">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
};

const CostProvenanceBreakdown: React.FC<CostProvenanceBreakdownProps> = ({ actualRecorded, estimated, captureGap }) => {
  return (
    <div className="col-span-1 lg:col-span-2 rounded-xl border border-border bg-card p-5 flex flex-col justify-between">
      <div>
        <h2 className="text-lg font-heading font-semibold text-foreground">Cost provenance</h2>
        <p className="text-xs text-muted-foreground mt-1">Breakdown of data reliability and capture status</p>
      </div>
      <div className="mt-5 space-y-4 flex-1 flex flex-col justify-center">
        <div className="rounded-lg bg-muted p-3 border border-border/50">
          <p className="text-xs text-muted-foreground font-semibold tracking-wider">ACTUAL RECORDED</p>
          <p className="mt-1 text-xl font-heading font-bold text-foreground">{actualRecorded}</p>
          <p className="mt-1 text-xs text-muted-foreground">Driver fuel claims, vendor invoices, toll records received</p>
        </div>
        <div className="rounded-lg bg-secondary p-3 border border-purple-100">
          <p className="text-xs text-secondary-foreground/80 font-semibold tracking-wider">ESTIMATED / UNRECORDED</p>
          <p className="mt-1 text-xl font-heading font-bold text-secondary-foreground">{estimated}</p>
          <p className="mt-1 text-xs text-secondary-foreground/70">Rate-card and route-model assumptions</p>
        </div>
        <div className="rounded-lg bg-accent p-3 border border-pink-100">
          <p className="text-xs text-accent-foreground font-semibold tracking-wider">CAPTURE GAP</p>
          <p className="mt-1 text-xl font-heading font-bold text-accent-foreground">{captureGap}</p>
          <p className="mt-1 text-xs text-accent-foreground/80">Do not treat margin as final while this gap remains.</p>
        </div>
      </div>
    </div>
  );
};

const VehicleCostChart: React.FC<VehicleCostChartProps> = ({ selectedZone }) => {
  const multiplier = selectedZone === 'All Lagos zones' ? 1 : 0.4;

  const data = {
    labels: ['Motorcycle', 'Van', 'Light truck', 'Heavy truck'],
    datasets: [
      {
        label: 'Estimated cost (₦m)',
        data: [2.12, 8.84, 4.90, 2.08].map(v => Number((v * multiplier).toFixed(2))),
        backgroundColor: '#5B35F5',
        borderRadius: 6,
      },
      {
        label: 'Actual recorded (₦m)',
        data: [1.68, 5.92, 2.44, 1.24].map(v => Number((v * multiplier).toFixed(2))),
        backgroundColor: '#16A34A',
        borderRadius: 6,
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
            family: 'Inter',
            size: 11,
          }
        },
      },
      tooltip: {
        callbacks: {
          label: function (context: any) {
            return `${context.dataset.label}: ₦${context.parsed.y}m`;
          }
        }
      }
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
          font: {
            family: 'Inter',
            size: 10,
          }
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            family: 'Inter',
            size: 10,
          }
        }
      },
    },
  };

  return (
    <div className="rounded-xl border border-border bg-card p-5 flex flex-col justify-between">
      <div>
        <h2 className="text-lg font-heading font-semibold text-foreground">Cost by vehicle type</h2>
        <p className="text-xs text-muted-foreground mt-1">Comparison of estimated vs actual recorded costs</p>
      </div>
      <div className="mt-5 h-52">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
};

const ZoneCostList: React.FC<ZoneCostListProps> = ({ selectedVehicle }) => {
  const multiplier = selectedVehicle === 'All vehicles' ? 1 : 0.3;
  const zonesData = [
    { name: 'Lekki & Victoria Island', cost: 6.12 },
    { name: 'Ajah & Ibeju-Lekki', cost: 4.78 },
    { name: 'Ikeja & Mainland', cost: 3.82 },
    { name: 'Yaba & Surulere', cost: 3.22 },
  ];

  return (
    <div className="rounded-xl border border-border bg-card p-5 flex flex-col justify-between">
      <div>
        <h2 className="text-lg font-heading font-semibold text-foreground">Cost by delivery zone</h2>
        <p className="text-xs text-muted-foreground mt-1">Estimated operating costs by region</p>
      </div>
      <div className="mt-4 space-y-4 text-sm flex-1 flex flex-col justify-center">
        {zonesData.map((zone) => (
          <div key={zone.name} className="flex justify-between items-center border-b border-border/50 pb-2 last:border-0 last:pb-0">
            <span className="text-muted-foreground">{zone.name}</span>
            <strong className="text-foreground font-semibold">₦{(zone.cost * multiplier).toFixed(2)}m est.</strong>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-lg bg-muted p-3 text-xs text-muted-foreground border border-border/50">
        Zone costs include recorded and estimated components; compare provenance before decisions.
      </div>
    </div>
  );
};

const MarginBridgeList: React.FC<MarginBridgeListProps> = ({
  customerCharges,
  sellerContributions,
  platformSubsidies,
  estOperatingCosts,
  estMargin,
}) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 flex flex-col justify-between">
      <div>
        <h2 className="text-lg font-heading font-semibold text-foreground">Margin bridge</h2>
        <p className="text-xs text-muted-foreground mt-1">Waterfall calculation to estimated margin</p>
      </div>
      <div className="mt-5 space-y-4 text-sm flex-1 flex flex-col justify-center">
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground">Customer charges</span>
          <strong className="text-foreground font-semibold">{customerCharges}</strong>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground">+ Seller contributions</span>
          <strong className="text-emerald-600 font-semibold">{sellerContributions}</strong>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground">− Platform subsidies</span>
          <strong className="text-destructive font-semibold">{platformSubsidies}</strong>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground">− Estimated operating costs</span>
          <strong className="text-destructive font-semibold">{estOperatingCosts}</strong>
        </div>
        <div className="border-t border-border pt-3 flex justify-between font-semibold text-base">
          <span className="text-foreground">Estimated margin</span>
          <strong className="text-primary">{estMargin}</strong>
        </div>
      </div>
      <p className="mt-4 text-xs text-muted-foreground leading-relaxed">
        The headline margin includes a separate adjustment cohort; values are illustrative and not a financial statement.
      </p>
    </div>
  );
};

const DiscrepancyRegister: React.FC<DiscrepancyRegisterProps> = ({ items, onResolve }) => {
  return (
    <section className="mt-6 rounded-xl border border-border bg-card overflow-hidden">
      <div className="p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Cost discrepancy register</h2>
          <p className="mt-1 text-sm text-muted-foreground">Illustrative reconciliation queue for records with captured actuals.</p>
        </div>
        <Badge className="rounded-full bg-accent text-accent-foreground px-3 py-1.5 text-xs font-semibold border border-pink-100">
          {items.length} review items
        </Badge>
      </div>
      <div className="overflow-x-auto">
        <div className="min-w-[800px]">
          <div className="grid grid-cols-7 gap-4 bg-muted px-5 py-3 text-xs font-semibold text-muted-foreground border-t border-border">
            <span>DISPATCH</span>
            <span>VEHICLE / ZONE</span>
            <span>ESTIMATED COST</span>
            <span>ACTUAL RECORDED</span>
            <span>VARIANCE</span>
            <span>STATUS</span>
            <span className="text-right">ACTION</span>
          </div>
          {items.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground text-sm">
              No discrepancies found. All records reconciled!
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="grid grid-cols-7 gap-4 px-5 py-4 text-sm border-t border-border items-center hover:bg-muted/30 transition-colors">
                <span className="font-semibold text-foreground">{item.dispatch}</span>
                <span className="text-muted-foreground">{item.vehicleZone}</span>
                <span className="text-foreground">{item.estimatedCost}</span>
                <span className="text-foreground">{item.actualRecorded}</span>
                <span className={item.varianceType === 'positive' ? 'text-destructive font-semibold' : 'text-emerald-600 font-semibold'}>
                  {item.variance}
                </span>
                <span className="text-muted-foreground">{item.status}</span>
                <div className="text-right">
                  <button
                    onClick={() => onResolve(item.id)}
                    className="text-xs bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground px-3 py-1.5 rounded-lg font-semibold transition-all"
                  >
                    Resolve
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

// --- MAIN PAGE COMPONENT ---

const FinancialLogisticsAnalytics: React.FC = () => {
  // State variables
  const [selectedDateRange, setSelectedDateRange] = useState<DateRange>({
    startDate: '2025-11-01',
    endDate: '2025-11-18',
  });
  const [selectedZone, setSelectedZone] = useState<string>('All Lagos zones');
  const [selectedVehicle, setSelectedVehicle] = useState<string>('All vehicles');
  const [activeNavigation, setActiveNavigation] = useState<string>('Financial Logistics Analytics');
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Discrepancy Register State
  const [discrepancies, setDiscrepancies] = useState<DiscrepancyItem[]>([
    {
      id: '1',
      dispatch: 'DSP-LAG-0412',
      vehicleZone: 'Van 12 · Lekki',
      estimatedCost: '₦28,400',
      actualRecorded: '₦30,100',
      variance: '+₦1,700',
      varianceType: 'positive',
      status: 'Fuel claim review',
    },
    {
      id: '2',
      dispatch: 'DSP-LAG-0398',
      vehicleZone: 'Bike 04 · Yaba',
      estimatedCost: '₦9,600',
      actualRecorded: '₦9,220',
      variance: '−₦380',
      varianceType: 'negative',
      status: 'Matched',
    },
    {
      id: '3',
      dispatch: 'DSP-LAG-0407',
      vehicleZone: 'Truck 03 · Ajah',
      estimatedCost: '₦44,800',
      actualRecorded: '₦48,220',
      variance: '+₦3,420',
      varianceType: 'positive',
      status: 'Toll evidence pending',
    },
  ]);

  // Toast helper
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Event Handlers
  const handleDateRangeChange = (range: DateRange) => {
    setSelectedDateRange(range);
    triggerToast(`Date range updated: ${range.startDate} to ${range.endDate}`);
  };

  const handleZoneChange = (zone: string) => {
    setSelectedZone(zone);
    triggerToast(`Filtered by zone: ${zone}`);
  };

  const handleVehicleChange = (vehicle: string) => {
    setSelectedVehicle(vehicle);
    triggerToast(`Filtered by vehicle: ${vehicle}`);
  };

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      triggerToast('Financial report exported successfully as CSV!');
    }, 1500);
  };

  const handleNavigation = (view: string) => {
    setActiveNavigation(view);
    triggerToast(`Navigated to ${view}`);
  };

  const handleResolveDiscrepancy = (id: string) => {
    setDiscrepancies(prev => prev.filter(item => item.id !== id));
    triggerToast('Discrepancy record resolved and archived.');
  };

  // Dynamic Metrics Calculation based on filters
  const getFilteredMetrics = useCallback(() => {
    let zoneFactor = 1.0;
    if (selectedZone === 'Lekki & Victoria Island') zoneFactor = 0.34;
    else if (selectedZone === 'Ajah & Ibeju-Lekki') zoneFactor = 0.26;
    else if (selectedZone === 'Ikeja & Mainland') zoneFactor = 0.21;
    else if (selectedZone === 'Yaba & Surulere') zoneFactor = 0.19;

    let vehicleFactor = 1.0;
    if (selectedVehicle === 'Motorcycle') vehicleFactor = 0.15;
    else if (selectedVehicle === 'Van') vehicleFactor = 0.50;
    else if (selectedVehicle === 'Light truck') vehicleFactor = 0.25;
    else if (selectedVehicle === 'Heavy truck') vehicleFactor = 0.10;

    const factor = zoneFactor * vehicleFactor;

    const customerChargesVal = 19.82 * factor;
    const estOperatingCostsVal = 17.94 * factor;
    const actualRecordedCostsVal = 11.28 * factor;
    const estDeliveryMarginVal = 1.88 * factor;
    const platformSubsidiesVal = 1.46 * factor;
    const sellerContributionsVal = 620 * factor;
    const costDiscrepanciesVal = 284 * factor;

    const formatNaira = (val: number, isK: boolean = false) => {
      if (isK || val < 1) {
        return `₦${Math.round(val * 1000)}k`;
      }
      return `₦${val.toFixed(2)}m`;
    };

    return {
      customerCharges: formatNaira(customerChargesVal),
      estOperatingCosts: formatNaira(estOperatingCostsVal),
      actualRecordedCosts: formatNaira(actualRecordedCostsVal),
      estDeliveryMargin: formatNaira(estDeliveryMarginVal),
      platformSubsidies: formatNaira(platformSubsidiesVal),
      sellerContributions: formatNaira(sellerContributionsVal / 1000, true),
      costDiscrepancies: formatNaira(costDiscrepanciesVal / 1000, true),
      actualVsEstVariance: '+3.4%',
      discrepancyCount: Math.max(1, Math.round(18 * factor)),
      captureCoverage: '62.9%',
      actualRecordedRaw: formatNaira(actualRecordedCostsVal),
      estimatedRaw: formatNaira((estOperatingCostsVal - actualRecordedCostsVal) > 0 ? (estOperatingCostsVal - actualRecordedCostsVal) : 0.5),
      captureGap: '37.1%',
    };
  }, [selectedZone, selectedVehicle]);

  const metrics = getFilteredMetrics();

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative text-foreground font-sans">
      {/* Toast Notification */}
      {toastMessage && (
        <NotificationRegion className="fixed bottom-5 right-5 bg-foreground text-background px-4 py-3 rounded-xl shadow-2xl z-50 flex items-center gap-2 animate-bounce">
          <Icon icon="lucide:info" className="w-5 h-5 text-primary" />
          <span className="text-sm font-semibold">{toastMessage}</span>
        </NotificationRegion>
      )}

      {/* CSS Variables Injection */}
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
        }
      `}</style>

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar activeNavigation={activeNavigation} onNavigate={handleNavigation} />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto h-screen">
          {/* Header */}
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

          {/* Dashboard Body */}
          <div className="p-7 max-w-[1600px] mx-auto space-y-6">
            {/* Alert Banner */}
            <AlertBanner />

            {/* KPI Grid */}
            <KPIGrid metrics={metrics} />

            {/* Charts & Provenance Section */}
            <section className="grid grid-cols-1 lg:grid-cols-5 gap-5">
              <FinanceTrendChart selectedZone={selectedZone} selectedVehicle={selectedVehicle} />
              <CostProvenanceBreakdown
                actualRecorded={metrics.actualRecordedRaw}
                estimated={metrics.estimatedRaw}
                captureGap={metrics.captureGap}
              />
            </section>

            {/* Vehicle, Zone & Margin Bridge Section */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <VehicleCostChart selectedZone={selectedZone} />
              <ZoneCostList selectedVehicle={selectedVehicle} />
              <MarginBridgeList
                customerCharges={metrics.customerCharges}
                sellerContributions={metrics.sellerContributions}
                platformSubsidies={metrics.platformSubsidies}
                estOperatingCosts={metrics.estOperatingCosts}
                estMargin={metrics.estDeliveryMargin}
              />
            </section>

            {/* Discrepancy Register */}
            <DiscrepancyRegister items={discrepancies} onResolve={handleResolveDiscrepancy} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default FinancialLogisticsAnalytics;