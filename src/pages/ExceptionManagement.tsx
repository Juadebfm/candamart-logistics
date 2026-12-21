import { NotificationRegion, Modal } from '../components/ui';
import { Select, Input, Textarea } from '../components/ui';
import React, { useState, useMemo } from 'react';
import { Icon } from '@iconify/react';

// ==========================================
// TYPES & INTERFACES
// ==========================================

interface ExceptionCase {
  id: string;
  shipmentId: string;
  dispatchId?: string;
  type: string;
  severity: 'Critical' | 'High' | 'Medium';
  owner: string;
  reportedTime: string;
  deadline: string;
  status: 'open' | 'resolved';
  category: 'Delivery execution' | 'Pickup readiness' | 'Route & fleet';
  description?: string;
}

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  openCasesCount: number;
}

interface HeaderProps {
  onExport: () => void;
  onCreateClick: () => void;
  isExporting: boolean;
}

interface StatCardProps {
  title: string;
  value: string | number;
  subtext: string;
  variant?: 'default' | 'destructive' | 'secondary';
}

interface StatsGridProps {
  openCount: number;
  criticalCount: number;
  delayedCount: number;
  failedPickupsCount: number;
  failedDeliveriesCount: number;
  resolvedCount: number;
}

interface ExceptionRowProps {
  exception: ExceptionCase;
  onAction: (exception: ExceptionCase) => void;
}

interface CategoryCoverageProps {
  deliveryCount: number;
  pickupCount: number;
  routeCount: number;
}

interface ToastMessage {
  id: string;
  text: string;
  type: 'success' | 'info' | 'warning';
}

// ==========================================
// HELPER SUB-COMPONENTS
// ==========================================

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange, openCasesCount }) => {
  const navItems = [
    { name: 'Overview', icon: 'lucide:layout-dashboard', link: 'Logistics Overview' },
    { name: 'Dispatch', icon: 'lucide:send', link: 'Dispatch Board' },
    { name: 'Exceptions', icon: 'lucide:circle-alert', link: 'Exception Management' },
    { name: 'Returns', icon: 'lucide:refresh-cw', link: 'Returns Management' },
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
          const isActive = activeTab === item.link;
          return (
            <button
              key={item.name}
              onClick={() => onTabChange(item.link)}
              className={`w-full min-h-11 px-3 rounded-lg flex items-center gap-3 transition-colors text-left ${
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
        <p className="text-xs font-semibold text-accent-foreground/80">CONTROL ROOM</p>
        <p className="mt-1 text-sm font-heading font-bold text-accent-foreground">
          {openCasesCount} open cases
        </p>
        <p className="mt-1 text-xs text-accent-foreground/70">Deadlines shown in WAT</p>
      </div>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({ onExport, onCreateClick, isExporting }) => {
  return (
    <header className="flex items-center justify-between mb-7">
      <div>
        <p className="text-sm text-muted-foreground">Operations / Exceptions</p>
        <h1 className="mt-1 text-2xl font-heading font-bold text-foreground">Exception Management</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Triage delivery, pickup, route and package incidents with accountable ownership.
        </p>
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
            <>
              <Icon icon="lucide:download" className="w-4 h-4" />
              Export cases
            </>
          )}
        </button>
        <button
          onClick={onCreateClick}
          className="min-h-11 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2"
        >
          <Icon icon="lucide:plus" className="w-4 h-4" />
          Create exception
        </button>
      </div>
    </header>
  );
};

const StatCard: React.FC<StatCardProps> = ({ title, value, subtext, variant = 'default' }) => {
  if (variant === 'destructive') {
    return (
      <div className="rounded-xl bg-destructive text-destructive-foreground p-4 shadow-sm">
        <p className="text-xs opacity-90">{title}</p>
        <p className="mt-1 text-2xl font-heading font-bold">{value}</p>
        <p className="mt-1 text-xs opacity-80">{subtext}</p>
      </div>
    );
  }

  if (variant === 'secondary') {
    return (
      <div className="rounded-xl bg-secondary text-secondary-foreground p-4 shadow-sm">
        <p className="text-xs opacity-90">{title}</p>
        <p className="mt-1 text-2xl font-heading font-bold">{value}</p>
        <p className="mt-1 text-xs opacity-80">{subtext}</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
      <p className="text-xs text-muted-foreground">{title}</p>
      <p className="mt-1 text-2xl font-heading font-bold text-foreground">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{subtext}</p>
    </div>
  );
};

const StatsGrid: React.FC<StatsGridProps> = ({
  openCount,
  criticalCount,
  delayedCount,
  failedPickupsCount,
  failedDeliveriesCount,
  resolvedCount,
}) => {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
      <StatCard
        title="Open exceptions"
        value={openCount}
        subtext="+5 since 08:00"
      />
      <StatCard
        title="Critical"
        value={criticalCount}
        subtext="Immediate review"
        variant="destructive"
      />
      <StatCard
        title="Delayed deliveries"
        value={delayedCount}
        subtext="Route / traffic"
      />
      <StatCard
        title="Failed pickups"
        value={failedPickupsCount}
        subtext="Seller readiness"
      />
      <StatCard
        title="Failed deliveries"
        value={failedDeliveriesCount}
        subtext="Customer / address"
      />
      <StatCard
        title="Resolved today"
        value={resolvedCount}
        subtext="Audit trail retained"
        variant="secondary"
      />
    </section>
  );
};

const ExceptionRow: React.FC<ExceptionRowProps> = ({ exception, onAction }) => {
  const getSeverityClass = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return 'text-destructive font-semibold';
      case 'High':
        return 'text-primary font-semibold';
      default:
        return 'text-muted-foreground font-semibold';
    }
  };

  const getActionLabel = (exception: ExceptionCase) => {
    if (exception.status === 'resolved') return 'View Details';
    switch (exception.type) {
      case 'Damaged package':
        return 'Investigate';
      case 'Vehicle breakdown':
        return 'Assign owner';
      case 'Partial pickup':
        return 'Review evidence';
      case 'Incorrect address':
        return 'Triage';
      default:
        return 'Monitor';
    }
  };

  return (
    <div className="grid grid-cols-8 gap-3 px-5 py-4 text-sm border-t border-border items-center hover:bg-muted/20 transition-colors">
      <span className="font-mono font-semibold text-primary">{exception.id}</span>
      <span className="font-mono">
        {exception.shipmentId}
        {exception.dispatchId && (
          <>
            <br />
            <span className="font-sans text-xs text-muted-foreground">{exception.dispatchId}</span>
          </>
        )}
      </span>
      <span className="text-foreground">{exception.type}</span>
      <span className={getSeverityClass(exception.severity)}>{exception.severity}</span>
      <span className="text-foreground">{exception.owner}</span>
      <span className="text-foreground">{exception.reportedTime}</span>
      <span className={exception.severity === 'Critical' ? 'text-destructive font-semibold' : 'text-foreground'}>
        {exception.deadline}
      </span>
      <button
        onClick={() => onAction(exception)}
        className="text-primary font-semibold hover:underline text-left focus:outline-none"
      >
        {getActionLabel(exception)}
      </button>
    </div>
  );
};

const CategoryCoverage: React.FC<CategoryCoverageProps> = ({
  deliveryCount,
  pickupCount,
  routeCount,
}) => {
  return (
    <div className="col-span-2 rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-heading font-semibold text-foreground">Coverage by category</h2>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
        <div className="rounded-lg bg-muted p-3">
          <p className="font-semibold text-foreground">Delivery execution</p>
          <p className="mt-2 text-2xl font-heading font-bold text-foreground">{deliveryCount}</p>
          <p className="text-xs text-muted-foreground">Failed delivery, customer unavailable, address</p>
        </div>
        <div className="rounded-lg bg-muted p-3">
          <p className="font-semibold text-foreground">Pickup readiness</p>
          <p className="mt-2 text-2xl font-heading font-bold text-foreground">{pickupCount}</p>
          <p className="text-xs text-muted-foreground">Seller unavailable, partial pickup, missing item</p>
        </div>
        <div className="rounded-lg bg-muted p-3">
          <p className="font-semibold text-foreground">Route &amp; fleet</p>
          <p className="mt-2 text-2xl font-heading font-bold text-foreground">{routeCount}</p>
          <p className="text-xs text-muted-foreground">Breakdown, driver unavailable, traffic delay</p>
        </div>
      </div>
    </div>
  );
};

const TriageSafeguard: React.FC = () => {
  return (
    <div className="rounded-xl bg-accent p-5 flex flex-col justify-between">
      <div>
        <h2 className="text-lg font-heading font-semibold text-accent-foreground">Triage safeguard</h2>
        <p className="mt-2 text-sm text-accent-foreground/90 leading-relaxed">
          Resolving a case records an owner, outcome, timestamp and supporting evidence. Financial adjustments remain outside logistics controls.
        </p>
      </div>
      <div className="mt-4 flex items-center gap-2 text-xs text-accent-foreground/80">
        <Icon icon="lucide:shield-check" className="w-5 h-5 text-primary" />
        <span>Compliance & Audit Trail Active</span>
      </div>
    </div>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const ExceptionManagement: React.FC = () => {
  // State Variables
  const [activeTab, setActiveTab] = useState<string>('Exception Management');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [severityFilter, setSeverityFilter] = useState<string>('all');
  const [ownerFilter, setOwnerFilter] = useState<string>('all');
  const [deadlineFilterActive, setDeadlineFilterActive] = useState<boolean>(false);
  const [statusFilter, setStatusFilter] = useState<string>('open');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
  const [isActionModalOpen, setIsActionModalOpen] = useState<boolean>(false);
  const [selectedException, setSelectedException] = useState<ExceptionCase | null>(null);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Form State for Create Exception
  const [newShipmentId, setNewShipmentId] = useState('');
  const [newDispatchId, setNewDispatchId] = useState('');
  const [newType, setNewType] = useState('Damaged package');
  const [newSeverity, setNewSeverity] = useState<'Critical' | 'High' | 'Medium'>('Medium');
  const [newOwner, setNewOwner] = useState('Unassigned');
  const [newCategory, setNewCategory] = useState<'Delivery execution' | 'Pickup readiness' | 'Route & fleet'>('Delivery execution');
  const [newDescription, setNewDescription] = useState('');

  // Action Modal State
  const [actionOwner, setActionOwner] = useState('');
  const [actionStatus, setActionStatus] = useState<'open' | 'resolved'>('open');

  // Initial Mock Data
  const [exceptionsList, setExceptionsList] = useState<ExceptionCase[]>([
    {
      id: 'EXC-LAG-0928',
      shipmentId: 'CM-LAG-2184',
      dispatchId: 'DSP-LAG-0398',
      type: 'Damaged package',
      severity: 'Critical',
      owner: 'Ada Okafor',
      reportedTime: '11:52',
      deadline: '13:00',
      status: 'open',
      category: 'Delivery execution',
      description: 'Package outer box crushed during transit. Contents potentially damaged.',
    },
    {
      id: 'EXC-LAG-0927',
      shipmentId: 'DSP-LAG-0412',
      type: 'Vehicle breakdown',
      severity: 'Critical',
      owner: 'Chidi Musa',
      reportedTime: '11:28',
      deadline: '12:30',
      status: 'open',
      category: 'Route & fleet',
      description: 'Delivery van engine overheated on Third Mainland Bridge.',
    },
    {
      id: 'EXC-LAG-0923',
      shipmentId: 'PU-LAG-4064',
      type: 'Partial pickup',
      severity: 'High',
      owner: 'Amaka Bello',
      reportedTime: '10:52',
      deadline: '14:00',
      status: 'open',
      category: 'Pickup readiness',
      description: 'Seller only had 3 out of 5 items ready for pickup.',
    },
    {
      id: 'EXC-LAG-0918',
      shipmentId: 'CM-LAG-2171',
      type: 'Incorrect address',
      severity: 'High',
      owner: 'Unassigned',
      reportedTime: '10:04',
      deadline: '15:00',
      status: 'open',
      category: 'Delivery execution',
      description: 'Customer address does not exist on the mapped route.',
    },
    {
      id: 'EXC-LAG-0915',
      shipmentId: 'RT-LAG-1187',
      type: 'Traffic delay',
      severity: 'Medium',
      owner: 'Michael Eze',
      reportedTime: '09:34',
      deadline: '16:30',
      status: 'open',
      category: 'Route & fleet',
      description: 'Severe gridlock due to road construction.',
    },
    {
      id: 'EXC-LAG-0910',
      shipmentId: 'CM-LAG-2150',
      type: 'Customer unavailable',
      severity: 'Medium',
      owner: 'Ada Okafor',
      reportedTime: '08:15',
      deadline: '12:00',
      status: 'resolved',
      category: 'Delivery execution',
      description: 'Customer was not at home. Package returned to hub.',
    },
  ]);

  // Toast Helper
  const showToast = (text: string, type: 'success' | 'info' | 'warning' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // Event Handlers
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    showToast(`Navigated to ${tab}`, 'info');
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const toggleDeadlineFilter = () => {
    setDeadlineFilterActive(!deadlineFilterActive);
  };

  const toggleStatusFilter = () => {
    setStatusFilter((prev) => (prev === 'open' ? 'all' : prev === 'all' ? 'resolved' : 'open'));
  };

  const handleExportCases = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      showToast('Successfully exported filtered cases to CSV!', 'success');
    }, 1200);
  };

  const handleCreateExceptionClick = () => {
    setIsCreateModalOpen(true);
  };

  const handleActionClick = (exception: ExceptionCase) => {
    setSelectedException(exception);
    setActionOwner(exception.owner);
    setActionStatus(exception.status);
    setIsActionModalOpen(true);
  };

  const handleSaveAction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedException) return;

    setExceptionsList((prev) =>
      prev.map((item) =>
        item.id === selectedException.id
          ? { ...item, owner: actionOwner, status: actionStatus }
          : item
      )
    );

    showToast(`Updated case ${selectedException.id} successfully!`, 'success');
    setIsActionModalOpen(false);
    setSelectedException(null);
  };

  const handleCreateExceptionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newShipmentId) {
      showToast('Shipment ID is required', 'warning');
      return;
    }

    const newId = `EXC-LAG-0${929 + exceptionsList.length}`;
    const now = new Date();
    const reportedTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    // Set deadline to 2 hours from now
    const deadlineTime = new Date(now.getTime() + 2 * 60 * 60 * 1000);
    const deadline = `${String(deadlineTime.getHours()).padStart(2, '0')}:${String(deadlineTime.getMinutes()).padStart(2, '0')}`;

    const newException: ExceptionCase = {
      id: newId,
      shipmentId: newShipmentId,
      dispatchId: newDispatchId || undefined,
      type: newType,
      severity: newSeverity,
      owner: newOwner,
      reportedTime,
      deadline,
      status: 'open',
      category: newCategory,
      description: newDescription,
    };

    setExceptionsList((prev) => [newException, ...prev]);
    showToast(`Created exception ${newId} successfully!`, 'success');
    setIsCreateModalOpen(false);

    // Reset Form
    setNewShipmentId('');
    setNewDispatchId('');
    setNewType('Damaged package');
    setNewSeverity('Medium');
    setNewOwner('Unassigned');
    setNewCategory('Delivery execution');
    setNewDescription('');
  };

  // Filtered Exceptions List
  const filteredExceptions = useMemo(() => {
    return exceptionsList.filter((item) => {
      // Search Query Filter
      const matchesSearch =
        item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.shipmentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.dispatchId && item.dispatchId.toLowerCase().includes(searchQuery.toLowerCase())) ||
        item.owner.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.type.toLowerCase().includes(searchQuery.toLowerCase());

      // Category Filter
      const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;

      // Severity Filter
      const matchesSeverity = severityFilter === 'all' || item.severity === severityFilter;

      // Owner Filter
      const matchesOwner =
        ownerFilter === 'all' ||
        (ownerFilter === 'unassigned' && item.owner === 'Unassigned') ||
        (ownerFilter !== 'unassigned' && item.owner === ownerFilter);

      // Status Filter
      const matchesStatus = statusFilter === 'all' || item.status === statusFilter;

      // Deadline Filter (Simulated: next 4 hours means deadline is within a certain range, we'll filter by specific critical/high deadlines)
      const matchesDeadline = !deadlineFilterActive || item.severity === 'Critical' || item.deadline <= '14:00';

      return matchesSearch && matchesCategory && matchesSeverity && matchesOwner && matchesStatus && matchesDeadline;
    });
  }, [exceptionsList, searchQuery, categoryFilter, severityFilter, ownerFilter, statusFilter, deadlineFilterActive]);

  // Derived Stats
  const stats = useMemo(() => {
    const open = exceptionsList.filter((e) => e.status === 'open');
    return {
      openCount: open.length,
      criticalCount: open.filter((e) => e.severity === 'Critical').length,
      delayedCount: open.filter((e) => e.type === 'Traffic delay').length,
      failedPickupsCount: open.filter((e) => e.type === 'Partial pickup').length,
      failedDeliveriesCount: open.filter((e) => e.type === 'Incorrect address' || e.type === 'Damaged package').length,
      resolvedCount: exceptionsList.filter((e) => e.status === 'resolved').length,
    };
  }, [exceptionsList]);

  // Category Counts
  const categoryCounts = useMemo(() => {
    return {
      delivery: exceptionsList.filter((e) => e.category === 'Delivery execution' && e.status === 'open').length,
      pickup: exceptionsList.filter((e) => e.category === 'Pickup readiness' && e.status === 'open').length,
      route: exceptionsList.filter((e) => e.category === 'Route & fleet' && e.status === 'open').length,
    };
  }, [exceptionsList]);

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative">
      {/* Inject Custom CSS Variables to ensure Tailwind v4 theme compatibility */}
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
        }
        .bg-card { color: var(--card-foreground); }
        .bg-primary { color: var(--primary-foreground); }
        .bg-secondary { color: var(--secondary-foreground); }
        .bg-accent { color: var(--accent-foreground); }
        .bg-destructive { color: var(--destructive-foreground); }
      `}} />

      {/* Toast Notifications */}
      <NotificationRegion className="fixed bottom-5 right-5 z-50 flex flex-col gap-2">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`p-4 rounded-lg shadow-lg flex items-center gap-3 text-sm font-semibold animate-slide-in ${
              toast.type === 'success'
                ? 'bg-tertiary text-white'
                : toast.type === 'warning'
                ? 'bg-destructive text-white'
                : 'bg-primary text-white'
            }`}
          >
            <Icon
              icon={
                toast.type === 'success'
                  ? 'lucide:check-circle'
                  : toast.type === 'warning'
                  ? 'lucide:alert-triangle'
                  : 'lucide:info'
              }
              className="w-5 h-5"
            />
            <span>{toast.text}</span>
          </div>
        ))}
      </NotificationRegion>

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onTabChange={handleTabChange}
          openCasesCount={stats.openCount}
        />

        {/* Main Content */}
        <main className="flex-1 p-7 max-w-[1600px] mx-auto w-full">
          {/* Header */}
          <Header
            onExport={handleExportCases}
            onCreateClick={handleCreateExceptionClick}
            isExporting={isExporting}
          />

          {/* Stats Grid */}
          <StatsGrid
            openCount={stats.openCount}
            criticalCount={stats.criticalCount}
            delayedCount={stats.delayedCount}
            failedPickupsCount={stats.failedPickupsCount}
            failedDeliveriesCount={stats.failedDeliveriesCount}
            resolvedCount={stats.resolvedCount}
          />

          {/* Triage Queue Section */}
          <section className="mt-6 rounded-xl border border-border bg-card shadow-sm">
            <div className="p-5 border-b border-border flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-heading font-semibold text-foreground">Exception triage queue</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Illustrative Lagos operational cases. Prioritize by severity and resolution deadline.
                </p>
              </div>
              
              {/* Dropdown Filters */}
              <div className="flex flex-wrap gap-2">
                {/* Category Filter */}
                <div className="relative">
                  <Select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="min-h-10 rounded-lg border border-border px-3 text-sm font-semibold bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
                  >
                    <option value="all">All categories</option>
                    <option value="Delivery execution">Delivery execution</option>
                    <option value="Pickup readiness">Pickup readiness</option>
                    <option value="Route & fleet">Route & fleet</option>
                  </Select>
                </div>

                {/* Severity Filter */}
                <div className="relative">
                  <Select
                    value={severityFilter}
                    onChange={(e) => setSeverityFilter(e.target.value)}
                    className="min-h-10 rounded-lg border border-border px-3 text-sm font-semibold bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
                  >
                    <option value="all">All severities</option>
                    <option value="Critical">Critical</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                  </Select>
                </div>

                {/* Owner Filter */}
                <div className="relative">
                  <Select
                    value={ownerFilter}
                    onChange={(e) => setOwnerFilter(e.target.value)}
                    className="min-h-10 rounded-lg border border-border px-3 text-sm font-semibold bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
                  >
                    <option value="all">Owner: all</option>
                    <option value="Ada Okafor">Ada Okafor</option>
                    <option value="Chidi Musa">Chidi Musa</option>
                    <option value="Amaka Bello">Amaka Bello</option>
                    <option value="Michael Eze">Michael Eze</option>
                    <option value="unassigned">Unassigned</option>
                  </Select>
                </div>
              </div>
            </div>

            {/* Search & Quick Filters */}
            <div className="p-4 grid grid-cols-1 md:grid-cols-4 gap-3">
              <div className="h-11 rounded-lg border border-input px-3 flex items-center gap-2 text-sm text-muted-foreground col-span-1 md:col-span-2 bg-card">
                <Icon icon="lucide:search" className="w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search ID, shipment, driver or seller"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  className="w-full bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground"
                />
              </div>

              {/* Deadline Toggle */}
              <button
                onClick={toggleDeadlineFilter}
                className={`h-11 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2 ${
                  deadlineFilterActive
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                <Icon icon="lucide:clock" className="w-4 h-4" />
                Deadline: next 4 hours
              </button>

              {/* Status Toggle */}
              <button
                onClick={toggleStatusFilter}
                className="h-11 rounded-lg bg-muted text-muted-foreground hover:bg-muted/80 text-sm font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <Icon icon="lucide:filter" className="w-4 h-4" />
                Status: {statusFilter === 'all' ? 'All' : statusFilter}
              </button>
            </div>

            {/* Table Header */}
            <div className="border-t border-border overflow-x-auto">
              <div className="min-w-[900px]">
                <div className="grid grid-cols-8 gap-3 bg-muted px-5 py-3 text-xs font-semibold text-muted-foreground">
                  <span>CASE</span>
                  <span>SHIPMENT / DISPATCH</span>
                  <span>TYPE</span>
                  <span>SEVERITY</span>
                  <span>OWNER</span>
                  <span>REPORTED</span>
                  <span>DEADLINE</span>
                  <span>ACTION</span>
                </div>

                {/* Table Rows */}
                <div className="divide-y divide-border">
                  {filteredExceptions.length > 0 ? (
                    filteredExceptions.map((exception) => (
                      <ExceptionRow
                        key={exception.id}
                        exception={exception}
                        onAction={handleActionClick}
                      />
                    ))
                  ) : (
                    <div className="p-8 text-center text-muted-foreground">
                      No exceptions found matching the selected filters.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Bottom Grid */}
          <section className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Coverage by Category */}
            <CategoryCoverage
              deliveryCount={categoryCounts.delivery}
              pickupCount={categoryCounts.pickup}
              routeCount={categoryCounts.route}
            />

            {/* Triage Safeguard */}
            <TriageSafeguard />
          </section>
        </main>
      </div>

      {/* ==========================================
          MODAL: CREATE EXCEPTION
          ========================================== */}
      {isCreateModalOpen && (
        <Modal onClose={() => setIsCreateModalOpen(false)} label="Create New Exception">
          <div className="bg-card rounded-xl border border-border max-w-lg w-full p-6 shadow-theme animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-border pb-4 mb-4">
              <h3 className="text-lg font-heading font-bold text-foreground">Create New Exception</h3>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Icon icon="lucide:x" className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleCreateExceptionSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1">
                  Shipment ID *
                </label>
                <Input
                  type="text"
                  required
                  placeholder="e.g. CM-LAG-2184"
                  value={newShipmentId}
                  onChange={(e) => setNewShipmentId(e.target.value)}
                  className="w-full h-11 rounded-lg border border-input px-3 text-sm bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1">
                  Dispatch ID (Optional)
                </label>
                <Input
                  type="text"
                  placeholder="e.g. DSP-LAG-0398"
                  value={newDispatchId}
                  onChange={(e) => setNewDispatchId(e.target.value)}
                  className="w-full h-11 rounded-lg border border-input px-3 text-sm bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">
                    Exception Type
                  </label>
                  <Select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value)}
                    className="w-full h-11 rounded-lg border border-input px-3 text-sm bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="Damaged package">Damaged package</option>
                    <option value="Vehicle breakdown">Vehicle breakdown</option>
                    <option value="Partial pickup">Partial pickup</option>
                    <option value="Incorrect address">Incorrect address</option>
                    <option value="Traffic delay">Traffic delay</option>
                  </Select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">
                    Severity
                  </label>
                  <Select
                    value={newSeverity}
                    onChange={(e) => setNewSeverity(e.target.value as 'Critical' | 'High' | 'Medium')}
                    className="w-full h-11 rounded-lg border border-input px-3 text-sm bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="Critical">Critical</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">
                    Category
                  </label>
                  <Select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full h-11 rounded-lg border border-input px-3 text-sm bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="Delivery execution">Delivery execution</option>
                    <option value="Pickup readiness">Pickup readiness</option>
                    <option value="Route & fleet">Route & fleet</option>
                  </Select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">
                    Assign Owner
                  </label>
                  <Select
                    value={newOwner}
                    onChange={(e) => setNewOwner(e.target.value)}
                    className="w-full h-11 rounded-lg border border-input px-3 text-sm bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="Unassigned">Unassigned</option>
                    <option value="Ada Okafor">Ada Okafor</option>
                    <option value="Chidi Musa">Chidi Musa</option>
                    <option value="Amaka Bello">Amaka Bello</option>
                    <option value="Michael Eze">Michael Eze</option>
                  </Select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1">
                  Description / Notes
                </label>
                <Textarea
                  rows={3}
                  placeholder="Provide details about the incident..."
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full rounded-lg border border-input p-3 text-sm bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-border">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-muted/50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-11 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  Create Exception
                </button>
              </div>
            </form>
          </div>
        </Modal>
      )}

      {/* ==========================================
          MODAL: ACTION / TRIAGE WORKFLOW
          ========================================== */}
      {isActionModalOpen && selectedException && (
        <Modal onClose={() => setIsActionModalOpen(false)} label="Triage Case: ">
          <div className="bg-card rounded-xl border border-border max-w-md w-full p-6 shadow-theme animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-border pb-4 mb-4">
              <div>
                <h3 className="text-lg font-heading font-bold text-foreground">
                  Triage Case: {selectedException.id}
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Shipment: {selectedException.shipmentId}
                </p>
              </div>
              <button
                onClick={() => setIsActionModalOpen(false)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Icon icon="lucide:x" className="w-6 h-6" />
              </button>
            </div>

            <div className="mb-4 bg-muted p-3 rounded-lg text-sm">
              <p className="font-semibold text-foreground mb-1">Incident Details:</p>
              <p className="text-muted-foreground">
                {selectedException.description || 'No additional details provided.'}
              </p>
            </div>

            <form onSubmit={handleSaveAction} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1">
                  Assign Owner
                </label>
                <Select
                  value={actionOwner}
                  onChange={(e) => setActionOwner(e.target.value)}
                  className="w-full h-11 rounded-lg border border-input px-3 text-sm bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="Unassigned">Unassigned</option>
                  <option value="Ada Okafor">Ada Okafor</option>
                  <option value="Chidi Musa">Chidi Musa</option>
                  <option value="Amaka Bello">Amaka Bello</option>
                  <option value="Michael Eze">Michael Eze</option>
                </Select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1">
                  Status
                </label>
                <Select
                  value={actionStatus}
                  onChange={(e) => setActionStatus(e.target.value as 'open' | 'resolved')}
                  className="w-full h-11 rounded-lg border border-input px-3 text-sm bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="open">Open (Active Triage)</option>
                  <option value="resolved">Resolved (Audit Trail Saved)</option>
                </Select>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-border">
                <button
                  type="button"
                  onClick={() => setIsActionModalOpen(false)}
                  className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-muted/50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-11 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default ExceptionManagement;