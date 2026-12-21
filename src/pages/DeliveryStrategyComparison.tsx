import { NotificationRegion } from '../components/ui';
import { Badge } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';

// ==========================================
// TYPES & INTERFACES
// ==========================================

interface Strategy {
  id: string;
  title: string;
  description: string;
  cost: number;
  costFormatted: string;
  isRecommended: boolean;
  badgeText?: string;
}

interface SidebarProps {
  currentNavigation: string;
  onNavigate: (item: string) => void;
}

interface HeaderProps {
  isExporting: boolean;
  onExport: () => void;
}

interface AlertBannerProps {
  onClose?: () => void;
}

interface StrategyCardProps {
  strategy: Strategy;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

interface DecisionMatrixProps {
  selectedOption: string;
  onSelectOption: (id: string) => void;
}

interface RecommendationPanelProps {
  selectedOption: string;
  onProceed: () => void;
}

// ==========================================
// CONSTANTS & DATA
// ==========================================

const STRATEGIES: Strategy[] = [
  {
    id: 'A',
    title: 'Individual seller deliveries',
    description: 'Separate pickup-to-customer movements.',
    cost: 31200,
    costFormatted: '₦31,200',
    isRecommended: false,
  },
  {
    id: 'B',
    title: 'One consolidated route',
    description: 'Three coordinated pickups into one delivery run.',
    cost: 18600,
    costFormatted: '₦18,600',
    isRecommended: true,
    badgeText: 'Best fit',
  },
  {
    id: 'C',
    title: 'Split by zone & capacity',
    description: 'Two routes: mainland and Lekki corridor.',
    cost: 23400,
    costFormatted: '₦23,400',
    isRecommended: false,
  },
  {
    id: 'D',
    title: 'Scheduled consolidation',
    description: 'Hold for next available consolidation window.',
    cost: 16900,
    costFormatted: '₦16,900',
    isRecommended: false,
  },
];

const MATRIX_ROWS = [
  {
    metric: 'Trips / pickup stops',
    A: '3 / 3',
    B: '1 / 3',
    C: '2 / 3',
    D: '1 / 3',
  },
  {
    metric: 'Road distance / travel time',
    A: '74.2 km / 4h 20m',
    B: '38.6 km / 2h 45m',
    C: '52.4 km / 3h 25m',
    D: '39.8 km / next day',
  },
  {
    metric: 'Vehicle requirement',
    A: '3 motor vans',
    B: '1 × 1.5T van',
    C: '2 motor vans',
    D: '1 × 1.5T van',
  },
  {
    metric: 'Weight / volume utilization',
    A: '28% / 21%',
    B: '61% / 58%',
    C: '42% / 40%',
    D: '61% / 58%',
  },
  {
    metric: 'Customer charge / savings',
    A: '₦28,500 / —',
    B: '₦24,500 / ₦7,900',
    C: '₦26,000 / ₦4,800',
    D: '₦19,500 / ₦9,600',
  },
  {
    metric: 'Service-level compliance',
    A: 'Meets',
    B: 'Meets',
    C: 'Meets',
    D: 'Deadline risk',
  },
];

// ==========================================
// HELPER SUB-COMPONENTS
// ==========================================

const Sidebar: React.FC<SidebarProps> = ({ currentNavigation, onNavigate }) => {
  const navItems = [
    { name: 'Operations Overview', icon: 'lucide:layout-dashboard' },
    { name: 'Orders & Shipments', icon: 'lucide:package' },
    { name: 'Delivery Planning Workspace', icon: 'lucide:route' },
    { name: 'Fleet Management', icon: 'lucide:truck' },
  ];

  return (
    <aside className="w-64 shrink-0 border-r border-border bg-card p-4 flex flex-col min-h-screen">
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
          const isActive = currentNavigation === item.name;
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
              <Icon icon={item.icon} className="w-5 h-5 shrink-0" />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>
      <div className="pt-4 border-t border-border text-xs text-muted-foreground px-2">
        <p>v2.4.1-prod</p>
      </div>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({ isExporting, onExport }) => {
  return (
    <header className="h-20 border-b border-border px-7 bg-card flex items-center justify-between">
      <div className="text-sm text-muted-foreground flex items-center gap-2">
        <span>Delivery planning</span>
        <span className="text-border">/</span>
        <span className="font-medium text-foreground">Strategy comparison</span>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={onExport}
          disabled={isExporting}
          className="h-11 px-4 rounded-lg border border-border text-sm font-semibold hover:bg-muted transition-colors flex items-center gap-2 disabled:opacity-50"
        >
          {isExporting ? (
            <>
              <Icon icon="lucide:loader-2" className="animate-spin w-4 h-4" />
              <span>Exporting...</span>
            </>
          ) : (
            <>
              <Icon icon="lucide:download" className="w-4 h-4" />
              <span>Export comparison</span>
            </>
          )}
        </button>
        <div className="h-9 w-9 rounded-full bg-accent flex items-center justify-center text-sm font-semibold text-accent-foreground">
          AO
        </div>
      </div>
    </header>
  );
};

const AlertBanner: React.FC<AlertBannerProps> = ({ onClose }) => {
  return (
    <div className="rounded-xl bg-accent p-4 mb-6 flex items-start gap-3 relative">
      <Icon icon="lucide:info" className="text-primary text-xl shrink-0 mt-0.5" />
      <div className="flex-1">
        <p className="text-sm text-foreground">
          <span className="font-semibold">Planning estimate only.</span> Costs and ETA use current traffic assumptions, readiness signals, and illustrative product measurements. Validate feasibility before approving.
        </p>
      </div>
      {onClose && (
        <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
          <Icon icon="lucide:x" className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

const StrategyCard: React.FC<StrategyCardProps> = ({ strategy, isSelected, onSelect }) => {
  const { id, title, description, costFormatted, isRecommended, badgeText } = strategy;

  return (
    <article
      onClick={() => onSelect(id)}
      className={`cursor-pointer rounded-xl p-5 transition-all duration-200 border-2 text-left relative flex flex-col justify-between h-full ${
        isSelected
          ? 'border-primary bg-secondary shadow-md'
          : 'border-border bg-card hover:border-muted-foreground/30 hover:shadow-sm'
      }`}
    >
      <div>
        <div className="flex justify-between items-start gap-2">
          <p className={`text-xs font-semibold ${isSelected || isRecommended ? 'text-primary' : 'text-muted-foreground'}`}>
            OPTION {id} {isRecommended && ' / RECOMMENDED'}
          </p>
          {badgeText && (
            <Badge className="rounded-full bg-primary text-primary-foreground px-2.5 py-0.5 text-xs font-semibold">
              {badgeText}
            </Badge>
          )}
        </div>
        <h2 className="mt-3 text-lg font-heading font-semibold text-foreground">{title}</h2>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{description}</p>
      </div>
      <div className="mt-6">
        <p className="text-2xl font-heading font-bold text-foreground">{costFormatted}</p>
        <p className="text-xs text-muted-foreground">Estimated operating cost</p>
      </div>
    </article>
  );
};

const DecisionMatrix: React.FC<DecisionMatrixProps> = ({ selectedOption, onSelectOption }) => {
  const options = [
    { id: 'A', label: 'A · Individual' },
    { id: 'B', label: 'B · Consolidated' },
    { id: 'C', label: 'C · Split route' },
    { id: 'D', label: 'D · Scheduled' },
  ];

  return (
    <section className="mt-6 rounded-xl border border-border bg-card overflow-hidden">
      <div className="p-5 border-b border-border">
        <h2 className="text-lg font-heading font-semibold text-foreground">Decision matrix</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Service performance and utilization should be reviewed alongside cost. Click headers to select options.
        </p>
      </div>
      <div className="overflow-x-auto">
        <div className="grid grid-cols-5 min-w-[800px] text-sm">
          {/* Header Row */}
          <div className="bg-muted p-4 font-semibold text-muted-foreground flex items-center">
            Scenario metric
          </div>
          {options.map((opt) => {
            const isSelected = selectedOption === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => onSelectOption(opt.id)}
                className={`p-4 font-semibold text-left transition-colors flex items-center justify-between ${
                  isSelected
                    ? 'bg-secondary text-primary border-b-2 border-primary'
                    : 'bg-muted text-foreground hover:bg-muted/80'
                }`}
              >
                <span>{opt.label}</span>
                {isSelected && <Icon icon="lucide:check-circle-2" className="w-4 h-4 text-primary" />}
              </button>
            );
          })}

          {/* Data Rows */}
          {MATRIX_ROWS.map((row, idx) => (
            <React.Fragment key={idx}>
              <div className="p-4 border-t border-border text-muted-foreground flex items-center">
                {row.metric}
              </div>
              {options.map((opt) => {
                const isSelected = selectedOption === opt.id;
                const val = row[opt.id as keyof typeof row];

                // Special styling for compliance
                const renderValue = () => {
                  if (val === 'Meets') {
                    return <span className="text-tertiary font-semibold flex items-center gap-1"><Icon icon="lucide:check" className="w-4 h-4" /> Meets</span>;
                  }
                  if (val === 'Deadline risk') {
                    return <span className="text-destructive font-semibold flex items-center gap-1"><Icon icon="lucide:alert-triangle" className="w-4 h-4" /> Deadline risk</span>;
                  }
                  return val;
                };

                return (
                  <div
                    key={opt.id}
                    className={`p-4 border-t border-border transition-colors flex items-center ${
                      isSelected ? 'bg-secondary font-semibold text-foreground' : 'text-foreground'
                    }`}
                  >
                    {renderValue()}
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

const RecommendationPanel: React.FC<RecommendationPanelProps> = ({ selectedOption, onProceed }) => {
  // Dynamic content based on selection
  const getPanelContent = () => {
    switch (selectedOption) {
      case 'A':
        return {
          title: 'Why Option A is selected',
          description: 'Individual deliveries offer maximum flexibility and zero coordination overhead, but result in duplicate travel paths and significantly higher overall costs.',
          tags: ['High Flexibility', 'No Coordination', 'Highest Cost'],
          benefitTitle: 'FLEXIBILITY FOCUS',
          benefitValue: '₦0',
          benefitDesc: 'No savings achieved compared to baseline',
          ctaText: 'Proceed with Option A',
        };
      case 'B':
        return {
          title: 'Why Option B is recommended',
          description: 'It reduces duplicate travel while keeping the 18:00 delivery window for Lekki Phase 1. It is not automatically approved: confirm the estimated 18.2 kg brake-disc weight and the Maryland seller handover before dispatch.',
          tags: ['Lowest same-day cost', 'Utilization within limit', '1 verification needed'],
          benefitTitle: 'ESTIMATED BENEFIT',
          benefitValue: '₦7,900',
          benefitDesc: 'Cost saving against individual deliveries',
          ctaText: 'Continue to builder',
        };
      case 'C':
        return {
          title: 'Why Option C is selected',
          description: 'Splitting by zone balances the load across two vehicles, reducing risk of delays in high-traffic corridors, though operating costs remain moderate.',
          tags: ['Balanced Load', 'Reduced Delay Risk', 'Moderate Cost'],
          benefitTitle: 'ESTIMATED BENEFIT',
          benefitValue: '₦4,800',
          benefitDesc: 'Cost saving against individual deliveries',
          ctaText: 'Proceed with Option C',
        };
      case 'D':
        return {
          title: 'Why Option D is selected',
          description: 'Scheduled consolidation offers the absolute lowest cost by holding shipments, but introduces a high risk of missing immediate delivery deadlines.',
          tags: ['Lowest Absolute Cost', 'Delayed Dispatch', 'Deadline Risk'],
          benefitTitle: 'ESTIMATED BENEFIT',
          benefitValue: '₦9,600',
          benefitDesc: 'Maximum potential savings (next day)',
          ctaText: 'Proceed with Option D',
        };
      default:
        return {
          title: 'Select a strategy',
          description: 'Please select a delivery strategy option above to view detailed recommendations and proceed.',
          tags: [],
          benefitTitle: 'ESTIMATED BENEFIT',
          benefitValue: '—',
          benefitDesc: 'Select an option to calculate savings',
          ctaText: 'Select a strategy',
        };
    }
  };

  const content = getPanelContent();

  return (
    <section className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-5">
      <div className="lg:col-span-2 rounded-xl border border-border bg-card p-5 flex flex-col justify-between">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">{content.title}</h2>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{content.description}</p>
        </div>
        {content.tags.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {content.tags.map((tag, idx) => (
              <Badge
                key={idx}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                  idx === content.tags.length - 1 && selectedOption === 'B'
                    ? 'bg-accent text-accent-foreground'
                    : 'bg-secondary text-secondary-foreground'
                }`}
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
      <div className="rounded-xl bg-primary text-primary-foreground p-5 flex flex-col justify-between">
        <div>
          <p className="text-xs font-semibold opacity-80 tracking-wider">{content.benefitTitle}</p>
          <p className="mt-2 text-3xl font-heading font-bold">{content.benefitValue}</p>
          <p className="mt-1 text-sm opacity-80">{content.benefitDesc}</p>
        </div>
        <button
          onClick={onProceed}
          className="mt-6 min-h-11 w-full rounded-lg bg-card text-foreground hover:bg-muted transition-colors flex justify-center items-center text-sm font-semibold gap-2"
        >
          <span>{content.ctaText}</span>
          <Icon icon="lucide:arrow-right" className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const DeliveryStrategyComparison: React.FC = () => {
  const [selectedOption, setSelectedOption] = useState<string>('B');
  const [currentNavigation, setCurrentNavigation] = useState<string>('Delivery Planning Workspace');
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [showAlert, setShowAlert] = useState<boolean>(true);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  const handleOptionSelect = (option: string) => {
    setSelectedOption(option);
    showNotification(`Switched to Option ${option}`, 'info');
  };

  const handleExportComparison = () => {
    setIsExporting(true);
    showNotification('Exporting comparison matrix...', 'info');
    setTimeout(() => {
      setIsExporting(false);
      showNotification('Comparison matrix exported successfully!', 'success');
    }, 1500);
  };

  const handleUseStrategy = () => {
    showNotification(`Proceeding to Consolidated Shipment Builder with Option ${selectedOption}!`, 'success');
  };

  const handleNavigation = (navItem: string) => {
    setCurrentNavigation(navItem);
    showNotification(`Navigated to ${navItem}`, 'info');
  };

  const showNotification = (message: string, type: 'success' | 'info') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative font-sans text-foreground">
      {/* Theme Styles Injection */}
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
        }
        .brand-gradient { background-image: linear-gradient(135deg, var(--primary), var(--accent)); }
        .text-primary { color: var(--primary); }
        .text-secondary { color: var(--secondary-foreground); }
        .text-tertiary { color: var(--tertiary); }
        .text-accent { color: var(--accent-foreground); }
        .text-destructive { color: var(--destructive); }
      `}} />

      {/* Toast Notification */}
      {notification && (
        <NotificationRegion className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-foreground text-background px-4 py-3 rounded-lg shadow-lg transition-all transform translate-y-0 animate-bounce">
          <Icon
            icon={notification.type === 'success' ? 'lucide:check-circle' : 'lucide:info'}
            className={notification.type === 'success' ? 'text-green-400' : 'text-blue-400'}
          />
          <span className="text-sm font-medium">{notification.message}</span>
        </NotificationRegion>
      )}

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar currentNavigation={currentNavigation} onNavigate={handleNavigation} />

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col min-h-screen bg-background">
          {/* Header */}
          <Header isExporting={isExporting} onExport={handleExportComparison} />

          {/* Page Body */}
          <div className="p-7 max-w-[1600px] w-full mx-auto flex-1">
            {/* Title & Top CTA */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
              <div>
                <p className="text-sm text-primary font-semibold tracking-wider">PLAN-24019 / SCENARIO REVIEW</p>
                <h1 className="mt-1 text-3xl font-heading font-bold text-foreground tracking-tight">
                  Delivery Strategy Comparison
                </h1>
                <p className="mt-2 text-sm text-muted-foreground">
                  Compare routing estimates for three eligible orders serving Lekki Phase 1 and Ajah.
                </p>
              </div>
              <button
                onClick={handleUseStrategy}
                className="min-h-11 rounded-lg bg-primary text-primary-foreground px-5 flex items-center justify-center gap-2 text-sm font-semibold hover:bg-primary/90 transition-colors shadow-sm self-start md:self-auto"
              >
                <span>Use selected strategy</span>
                <Icon icon="lucide:arrow-right" className="w-4 h-4" />
              </button>
            </div>

            {/* Alert Banner */}
            {showAlert && <AlertBanner onClose={() => setShowAlert(false)} />}

            {/* Strategy Cards Grid */}
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {STRATEGIES.map((strategy) => (
                <StrategyCard
                  key={strategy.id}
                  strategy={strategy}
                  isSelected={selectedOption === strategy.id}
                  onSelect={handleOptionSelect}
                />
              ))}
            </section>

            {/* Decision Matrix */}
            <DecisionMatrix selectedOption={selectedOption} onSelectOption={handleOptionSelect} />

            {/* Recommendation Panel */}
            <RecommendationPanel selectedOption={selectedOption} onProceed={handleUseStrategy} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DeliveryStrategyComparison;