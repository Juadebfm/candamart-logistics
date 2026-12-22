import { PageHeader } from '../components/AppNavigation';
import { SharedSidebar } from '../components/AppNavigation';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';

// --- TYPES & INTERFACES ---
interface SidebarProps {
  activeTab: string;
  onNavigate: (tab: string) => void;
}

interface HeaderProps {
  onExport: () => void;
  onOpenRecommended: () => void;
  isExporting: boolean;
}

interface RecommendationCardProps {
  icon: string;
  title: string;
  description: string;
}

interface RequiredReviewAlertProps {
  onAdjust: () => void;
}

interface RouteComparisonTableProps {
  selectedRouteId: string;
  onSelectRoute: (routeId: string) => void;
}

// --- SUB-COMPONENTS ---

const Sidebar: React.FC<SidebarProps> = () => <SharedSidebar />;

const Header: React.FC<HeaderProps> = ({ onExport, onOpenRecommended, isExporting }) => {
  return (
    <PageHeader className="h-20 border-b border-border bg-card px-7 flex items-center justify-between">
      <div className="text-sm text-muted-foreground">
        <span className="text-primary font-medium cursor-pointer hover:underline">Route optimization</span>
        <span className="px-2">/</span>
        <span className="font-medium text-foreground">Compare routes</span>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onExport}
          disabled={isExporting}
          className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-muted/50 transition-colors flex items-center gap-2 disabled:opacity-50"
        >
          {isExporting ? (
            <>
              <Icon icon="lucide:loader-2" className="animate-spin w-4 h-4" />
              Exporting...
            </>
          ) : (
            'Export comparison'
          )}
        </button>
        <button
          onClick={onOpenRecommended}
          className="min-h-11 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          Open recommended route
        </button>
      </div>
    </PageHeader>
  );
};

const RecommendationCard: React.FC<RecommendationCardProps> = ({ icon, title, description }) => {
  return (
    <div className="rounded-lg bg-secondary p-4 flex flex-col justify-between">
      <div>
        <Icon icon={icon} className="text-primary text-xl mb-2" />
        <p className="text-sm font-semibold text-secondary-foreground">{title}</p>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">{description}</p>
    </div>
  );
};

const RecommendationSection: React.FC = () => {
  const recommendations = [
    {
      icon: 'lucide:check',
      title: 'Service confidence',
      description: 'Keeps both customer windows with an estimated 35-minute buffer.',
    },
    {
      icon: 'lucide:truck',
      title: 'One available vehicle',
      description: 'Uses Van 12 at a practical 72% weight utilization.',
    },
    {
      icon: 'lucide:shield',
      title: 'Reviewable risk',
      description: 'Traffic and measurement risks are visible before dispatch.',
    },
  ];

  return (
    <section className="col-span-2 rounded-xl border border-border bg-card p-6">
      <h2 className="text-lg font-heading font-semibold text-foreground">Why this route is recommended</h2>
      <div className="grid grid-cols-3 gap-4 mt-5">
        {recommendations.map((rec, idx) => (
          <RecommendationCard
            key={idx}
            icon={rec.icon}
            title={rec.title}
            description={rec.description}
          />
        ))}
      </div>
    </section>
  );
};

const RequiredReviewAlert: React.FC<RequiredReviewAlertProps> = ({ onAdjust }) => {
  return (
    <aside className="rounded-xl bg-accent p-6 flex flex-col justify-between">
      <div className="flex gap-2">
        <Icon icon="lucide:circle-alert" className="text-destructive text-xl shrink-0 mt-0.5" />
        <div>
          <h2 className="text-lg font-heading font-semibold text-accent-foreground">Required review</h2>
          <p className="mt-2 text-sm text-accent-foreground/90 leading-relaxed">
            This comparison does not assume consolidation is faster or cheaper. Confirm the Gbagada measurement and current road restriction before approving Route B.
          </p>
        </div>
      </div>
      <button
        onClick={onAdjust}
        className="mt-5 min-h-11 w-full rounded-lg bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold hover:opacity-90 transition-opacity"
      >
        Adjust stop sequence
      </button>
    </aside>
  );
};

const RouteComparisonTable: React.FC<RouteComparisonTableProps> = ({ selectedRouteId, onSelectRoute }) => {
  const routes = [
    {
      id: 'A',
      tag: 'SHORTEST',
      title: 'Shortest distance',
      approach: 'Ikeja → Maryland → Lekki',
      distance: '41.2 km',
      time: '3h 50m',
      cost: '₦20,800',
      vehicle: '1.5T van',
      utilization: '72% / 64%',
      deadline: 'At risk · Ajah 20 min late',
      deadlineStatus: 'destructive',
      tradeoff: 'Restricted corridor exposure',
    },
    {
      id: 'B',
      tag: 'RECOMMENDED',
      title: 'Balanced traffic route',
      approach: 'Ikeja → Maryland → Gbagada → Lekki → Ajah',
      distance: '46.8 km',
      time: '3h 35m',
      cost: '₦21,400',
      vehicle: '1.5T van',
      utilization: '72% / 64%',
      deadline: 'Within window · 35 min buffer',
      deadlineStatus: 'success',
      tradeoff: 'Best deadline buffer with one driver',
    },
    {
      id: 'C',
      tag: 'FASTEST',
      title: 'Fastest estimated',
      approach: 'Via Third Mainland Bridge',
      distance: '50.6 km',
      time: '3h 18m',
      cost: '₦23,900',
      vehicle: '1.5T van',
      utilization: '72% / 64%',
      deadline: 'Within window · 52 min buffer',
      deadlineStatus: 'success',
      tradeoff: 'Stale traffic signal near bridge',
    },
    {
      id: 'D',
      tag: 'ALTERNATIVE',
      title: 'Split delivery route',
      approach: 'Two vehicles by zone',
      distance: '52.4 km total',
      time: '2h 45m / 2h 20m',
      cost: '₦31,600',
      vehicle: '2 × 1T van',
      utilization: '46% / 39% each',
      deadline: 'Within windows',
      deadlineStatus: 'success',
      tradeoff: 'Higher cost and driver demand',
    },
  ];

  const getColBg = (id: string) => {
    return selectedRouteId === id ? 'bg-secondary' : 'bg-card';
  };

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden shadow-sm">
      {/* Table Header */}
      <div className="grid grid-cols-5 bg-muted border-b border-border">
        <div className="p-5 flex flex-col justify-center">
          <p className="text-sm font-semibold text-foreground">Decision criteria</p>
          <p className="mt-1 text-xs text-muted-foreground">Estimated route attributes</p>
        </div>
        {routes.map((route) => (
          <div
            key={route.id}
            onClick={() => onSelectRoute(route.id)}
            className={`p-5 border-l border-border cursor-pointer transition-colors hover:bg-secondary/40 ${getColBg(route.id)}`}
          >
            <p className={`text-xs font-semibold ${route.id === 'B' ? 'text-primary' : 'text-muted-foreground'}`}>
              {route.id} · {route.tag}
            </p>
            <p className="mt-1 font-heading font-semibold text-foreground">{route.title}</p>
          </div>
        ))}
      </div>

      {/* Table Body */}
      <div className="grid grid-cols-5 text-sm">
        {/* Row 1: Route approach */}
        <div className="p-4 border-b border-border font-semibold text-foreground flex items-center">Route approach</div>
        {routes.map((route) => (
          <div key={route.id} className={`p-4 border-l border-b border-border transition-colors ${getColBg(route.id)} ${selectedRouteId === route.id ? 'font-semibold' : ''}`}>
            {route.approach}
          </div>
        ))}

        {/* Row 2: Estimated distance */}
        <div className="p-4 border-b border-border font-semibold text-foreground flex items-center">Estimated distance</div>
        {routes.map((route) => (
          <div key={route.id} className={`p-4 border-l border-b border-border transition-colors ${getColBg(route.id)} ${selectedRouteId === route.id ? 'font-semibold' : ''}`}>
            {route.distance}
          </div>
        ))}

        {/* Row 3: Estimated travel time */}
        <div className="p-4 border-b border-border font-semibold text-foreground flex items-center">Estimated travel time</div>
        {routes.map((route) => (
          <div key={route.id} className={`p-4 border-l border-b border-border transition-colors ${getColBg(route.id)} ${selectedRouteId === route.id ? 'font-semibold' : ''}`}>
            {route.time}
          </div>
        ))}

        {/* Row 4: Operating cost */}
        <div className="p-4 border-b border-border font-semibold text-foreground flex items-center">Operating cost</div>
        {routes.map((route) => (
          <div key={route.id} className={`p-4 border-l border-b border-border transition-colors ${getColBg(route.id)} ${selectedRouteId === route.id ? 'font-semibold' : ''}`}>
            {route.cost}
          </div>
        ))}

        {/* Row 5: Vehicle requirement */}
        <div className="p-4 border-b border-border font-semibold text-foreground flex items-center">Vehicle requirement</div>
        {routes.map((route) => (
          <div key={route.id} className={`p-4 border-l border-b border-border transition-colors ${getColBg(route.id)} ${selectedRouteId === route.id ? 'font-semibold' : ''}`}>
            {route.vehicle}
          </div>
        ))}

        {/* Row 6: Weight / volume use */}
        <div className="p-4 border-b border-border font-semibold text-foreground flex items-center">Weight / volume use</div>
        {routes.map((route) => (
          <div key={route.id} className={`p-4 border-l border-b border-border transition-colors ${getColBg(route.id)} ${selectedRouteId === route.id ? 'font-semibold' : ''}`}>
            {route.utilization}
          </div>
        ))}

        {/* Row 7: Delivery deadline */}
        <div className="p-4 border-b border-border font-semibold text-foreground flex items-center">Delivery deadline</div>
        {routes.map((route) => {
          const isDestructive = route.deadlineStatus === 'destructive';
          return (
            <div
              key={route.id}
              className={`p-4 border-l border-b border-border transition-colors font-semibold ${getColBg(route.id)} ${
                isDestructive ? 'text-destructive' : 'text-tertiary'
              }`}
            >
              {route.deadline}
            </div>
          );
        })}

        {/* Row 8: Operational trade-off */}
        <div className="p-4 font-semibold text-foreground flex items-center">Operational trade-off</div>
        {routes.map((route) => (
          <div key={route.id} className={`p-4 border-l border-border transition-colors ${getColBg(route.id)}`}>
            {route.tradeoff}
          </div>
        ))}
      </div>
    </div>
  );
};

// --- MAIN PAGE COMPONENT ---

const RouteComparison: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('Route Optimization');
  const [selectedRouteId, setSelectedRouteId] = useState<string>('B');
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [trafficSnapshotTime] = useState<string>('08:12 WAT');

  const handleNavigation = (tab: string) => {
    setActiveTab(tab);
  };

  const handleExportComparison = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert('Route comparison data exported successfully!');
    }, 1500);
  };

  const handleOpenRecommendedRoute = () => {
    alert('Navigating to detailed view of the recommended route (Route B)...');
  };

  const handleAdjustStopSequence = () => {
    alert('Redirecting to Route Planning Workspace to adjust stop sequences...');
  };

  const handleSelectRoute = (routeId: string) => {
    setSelectedRouteId(routeId);
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative font-sans text-foreground">
      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar activeTab={activeTab} onNavigate={handleNavigation} />

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col">
          {/* Header */}
          <Header
            onExport={handleExportComparison}
            onOpenRecommended={handleOpenRecommendedRoute}
            isExporting={isExporting}
          />

          {/* Content Body */}
          <div className="p-7 max-w-[1560px] w-full mx-auto flex-1 flex flex-col justify-between">
            <div>
              {/* Title Section */}
              <div className="flex justify-between items-end mb-6">
                <div>
                  <p className="text-sm text-primary font-semibold tracking-wider">SCENARIO REVIEW</p>
                  <h1 className="mt-1 text-2xl font-heading font-bold text-foreground">Route Comparison</h1>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Compare illustrative routing scenarios for PLAN-24019. Estimates are not dispatch instructions.
                  </p>
                </div>
                <span className="rounded-full bg-accent px-3 py-2 text-sm font-semibold text-accent-foreground flex items-center gap-1.5">
                  <Icon icon="lucide:clock" className="w-4 h-4" />
                  Traffic model snapshot · {trafficSnapshotTime}
                </span>
              </div>

              {/* Comparison Table */}
              <RouteComparisonTable
                selectedRouteId={selectedRouteId}
                onSelectRoute={handleSelectRoute}
              />
            </div>

            {/* Bottom Grid: Recommendations & Required Review */}
            <div className="grid grid-cols-3 gap-5 mt-6">
              <RecommendationSection />
              <RequiredReviewAlert onAdjust={handleAdjustStopSequence} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default RouteComparison;