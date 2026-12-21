import { NotificationRegion, Modal } from '../components/ui';
import { Input, Badge, Select } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';

// ==========================================
// TYPES & INTERFACES
// ==========================================

export interface ReturnRecord {
  id: string;
  originalOrder: string;
  customer: string;
  seller: string;
  product: string;
  reason: string;
  pickup: string;
  zone: string;
  weight: string;
  driver: string;
  status: 'Authorization pending' | 'Pickup scheduled' | 'Reverse route' | 'At inspection' | 'Seller handover';
}

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  activeCount: number;
}

interface HeaderProps {
  onExport: () => void;
  onRegisterClick: () => void;
  isExporting: boolean;
}

interface StatsSummaryProps {
  returns: ReturnRecord[];
}

interface ReturnsRegisterProps {
  returns: ReturnRecord[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  statusFilter: string;
  onStatusFilterChange: (status: string) => void;
  zoneFilter: string;
  onZoneFilterChange: (zone: string) => void;
  onActionClick: (id: string) => void;
}

interface ReturnRowProps {
  record: ReturnRecord;
  onActionClick: (id: string) => void;
}

interface ReturnFlowVisibilityProps {
  selectedReturn: ReturnRecord | null;
}

// ==========================================
// MOCK DATA
// ==========================================

const INITIAL_RETURNS: ReturnRecord[] = [
  {
    id: 'RET-LAG-0316',
    originalOrder: 'CM-98421',
    customer: 'Chinwe Nwosu',
    seller: 'Okey Auto Parts',
    product: 'Brake disc',
    reason: 'Damaged carton',
    pickup: 'Lekki Phase 1',
    zone: 'Lekki',
    weight: '12.8 kg',
    driver: 'Michael Eze',
    status: 'Pickup scheduled',
  },
  {
    id: 'RET-LAG-0312',
    originalOrder: 'CM-98377',
    customer: 'Tunde Lawal',
    seller: 'Yaba Battery & Filters',
    product: '75Ah battery',
    reason: 'Wrong specification',
    pickup: 'Surulere',
    zone: 'Surulere',
    weight: '18.0 kg',
    driver: 'Chidi Musa',
    status: 'At inspection',
  },
  {
    id: 'RET-LAG-0309',
    originalOrder: 'CM-98294',
    customer: 'Bola Adeyemi',
    seller: 'Rex Suspension Hub',
    product: 'Shock absorber',
    reason: 'Incomplete item',
    pickup: 'Ikeja',
    zone: 'Ikeja',
    weight: '7.4 kg',
    driver: 'Unassigned',
    status: 'Authorization pending',
  },
  {
    id: 'RET-LAG-0304',
    originalOrder: 'CM-98183',
    customer: 'Uche Kalu',
    seller: 'AutoPro Mainland',
    product: 'Cabin filter',
    reason: 'Damage claim',
    pickup: 'Yaba',
    zone: 'Yaba',
    weight: '1.6 kg',
    driver: 'Blessing James',
    status: 'Seller handover',
  },
];

// ==========================================
// SUB-COMPONENTS
// ==========================================

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange, activeCount }) => {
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
      <nav className="space-y-1 text-sm">
        <button
          onClick={() => onTabChange('exceptions')}
          className={`w-full min-h-10 px-3 flex items-center gap-3 rounded-lg transition-colors ${
            activeTab === 'exceptions'
              ? 'bg-secondary text-secondary-foreground font-semibold'
              : 'text-muted-foreground hover:bg-muted/50'
          }`}
        >
          <Icon icon="lucide:circle-alert" className="w-4 h-4" />
          Exceptions
        </button>
        <button
          onClick={() => onTabChange('returns')}
          className={`w-full min-h-11 px-3 flex items-center gap-3 rounded-lg transition-colors ${
            activeTab === 'returns'
              ? 'bg-secondary text-secondary-foreground font-semibold'
              : 'text-muted-foreground hover:bg-muted/50'
          }`}
        >
          <Icon icon="lucide:refresh-cw" className="w-4 h-4" />
          Returns
        </button>
        <button
          onClick={() => onTabChange('pickups')}
          className={`w-full min-h-10 px-3 flex items-center gap-3 rounded-lg transition-colors ${
            activeTab === 'pickups'
              ? 'bg-secondary text-secondary-foreground font-semibold'
              : 'text-muted-foreground hover:bg-muted/50'
          }`}
        >
          <Icon icon="lucide:map-pin" className="w-4 h-4" />
          Pickups
        </button>
      </nav>
      <div className="mt-auto rounded-xl bg-secondary p-4">
        <p className="text-xs font-semibold text-secondary-foreground">REVERSE LOGISTICS</p>
        <p className="mt-1 text-sm font-heading font-bold text-secondary-foreground">
          {activeCount} active returns
        </p>
        <p className="mt-1 text-xs text-muted-foreground">Handover evidence required</p>
      </div>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({ onExport, onRegisterClick, isExporting }) => {
  return (
    <header className="flex justify-between items-center mb-7">
      <div>
        <p className="text-sm text-muted-foreground">Operations / Reverse logistics</p>
        <h1 className="mt-1 text-2xl font-heading font-bold text-foreground">Returns Management</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Track return authorization, pickup, inspection, reverse routing and seller handover.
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
              Export register
            </>
          )}
        </button>
        <button
          onClick={onRegisterClick}
          className="min-h-11 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2"
        >
          <Icon icon="lucide:plus" className="w-4 h-4" />
          Register return
        </button>
      </div>
    </header>
  );
};

const StatsSummary: React.FC<StatsSummaryProps> = ({ returns }) => {
  const openRequests = returns.filter((r) => r.status === 'Authorization pending').length;
  const scheduledPickups = returns.filter((r) => r.status === 'Pickup scheduled').length;
  const atInspection = returns.filter((r) => r.status === 'At inspection').length;
  const completedHandovers = returns.filter((r) => r.status === 'Seller handover').length;

  return (
    <section className="grid grid-cols-4 gap-4">
      <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
        <p className="text-xs text-muted-foreground">Open return requests</p>
        <p className="mt-1 text-2xl font-heading font-bold text-foreground">{openRequests}</p>
        <p className="mt-1 text-xs text-primary font-semibold">Requires review</p>
      </div>
      <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
        <p className="text-xs text-muted-foreground">Pickup scheduled</p>
        <p className="mt-1 text-2xl font-heading font-bold text-foreground">{scheduledPickups}</p>
        <p className="mt-1 text-xs text-muted-foreground">Lagos routes</p>
      </div>
      <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
        <p className="text-xs text-muted-foreground">At inspection</p>
        <p className="mt-1 text-2xl font-heading font-bold text-foreground">{atInspection}</p>
        <p className="mt-1 text-xs text-muted-foreground">Evidence pending</p>
      </div>
      <div className="rounded-xl bg-secondary text-secondary-foreground p-4 shadow-sm">
        <p className="text-xs">Seller handovers complete</p>
        <p className="mt-1 text-2xl font-heading font-bold">{completedHandovers}</p>
        <p className="mt-1 text-xs opacity-80">This week</p>
      </div>
    </section>
  );
};

const ReturnRow: React.FC<ReturnRowProps> = ({ record, onActionClick }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Authorization pending':
        return 'text-destructive';
      case 'Pickup scheduled':
        return 'text-primary';
      case 'At inspection':
        return 'text-muted-foreground';
      case 'Seller handover':
        return 'text-tertiary';
      default:
        return 'text-foreground';
    }
  };

  const getActionText = (status: string) => {
    switch (status) {
      case 'Authorization pending':
        return 'Triage';
      case 'Pickup scheduled':
        return 'Open';
      case 'At inspection':
        return 'Review';
      default:
        return 'View';
    }
  };

  return (
    <div className="grid grid-cols-10 gap-3 px-5 py-4 text-xs border-t border-border items-center hover:bg-muted/30 transition-colors">
      <button
        onClick={() => onActionClick(record.id)}
        className="font-mono font-semibold text-primary text-left hover:underline"
      >
        {record.id}
      </button>
      <span className="font-mono text-foreground">{record.originalOrder}</span>
      <span className="text-foreground truncate">{record.customer}</span>
      <span className="text-foreground truncate">{record.seller}</span>
      <span className="text-foreground truncate">{record.product}</span>
      <span className="text-foreground truncate">{record.reason}</span>
      <span className="text-foreground truncate">{record.pickup}</span>
      <span className="text-foreground">{record.weight}</span>
      <span className="text-foreground">
        {record.driver}
        <br />
        <b className={getStatusColor(record.status)}>{record.status}</b>
      </span>
      <button
        onClick={() => onActionClick(record.id)}
        className="font-semibold text-primary hover:underline text-left"
      >
        {getActionText(record.status)}
      </button>
    </div>
  );
};

const ReturnsRegister: React.FC<ReturnsRegisterProps> = ({
  returns,
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  zoneFilter,
  onZoneFilterChange,
  onActionClick,
}) => {
  const [isStatusDropdownOpen, setIsStatusDropdownOpen] = useState(false);
  const [isZoneDropdownOpen, setIsZoneDropdownOpen] = useState(false);

  const statuses = ['all', 'Authorization pending', 'Pickup scheduled', 'Reverse route', 'At inspection', 'Seller handover'];
  const zones = ['all', 'Lekki', 'Surulere', 'Ikeja', 'Yaba'];

  return (
    <section className="mt-6 rounded-xl border border-border bg-card shadow-sm">
      <div className="p-5 border-b border-border flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Reverse-logistics register</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Return and recovery records use illustrative Lagos data; payment outcomes are not managed here.
          </p>
        </div>
        <div className="flex gap-2 relative">
          {/* Status Filter */}
          <div className="relative">
            <button
              onClick={() => {
                setIsStatusDropdownOpen(!isStatusDropdownOpen);
                setIsZoneDropdownOpen(false);
              }}
              className="min-h-10 rounded-lg border border-border px-3 text-sm font-semibold flex items-center gap-2 hover:bg-muted/50 transition-colors"
            >
              <span>Status: {statusFilter === 'all' ? 'All statuses' : statusFilter}</span>
              <Icon icon="lucide:chevron-down" className="w-4 h-4" />
            </button>
            {isStatusDropdownOpen && (
              <div className="absolute right-0 mt-1 w-56 bg-card border border-border rounded-lg shadow-lg z-10 py-1">
                {statuses.map((status) => (
                  <button
                    key={status}
                    onClick={() => {
                      onStatusFilterChange(status);
                      setIsStatusDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-muted transition-colors ${
                      statusFilter === status ? 'bg-secondary text-secondary-foreground font-semibold' : 'text-foreground'
                    }`}
                  >
                    {status === 'all' ? 'All statuses' : status}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Zone Filter */}
          <div className="relative">
            <button
              onClick={() => {
                setIsZoneDropdownOpen(!isZoneDropdownOpen);
                setIsStatusDropdownOpen(false);
              }}
              className="min-h-10 rounded-lg border border-border px-3 text-sm font-semibold flex items-center gap-2 hover:bg-muted/50 transition-colors"
            >
              <span>Zone: {zoneFilter === 'all' ? 'All zones' : zoneFilter}</span>
              <Icon icon="lucide:chevron-down" className="w-4 h-4" />
            </button>
            {isZoneDropdownOpen && (
              <div className="absolute right-0 mt-1 w-48 bg-card border border-border rounded-lg shadow-lg z-10 py-1">
                {zones.map((zone) => (
                  <button
                    key={zone}
                    onClick={() => {
                      onZoneFilterChange(zone);
                      setIsZoneDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-muted transition-colors ${
                      zoneFilter === zone ? 'bg-secondary text-secondary-foreground font-semibold' : 'text-foreground'
                    }`}
                  >
                    {zone === 'all' ? 'All zones' : zone}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="h-11 rounded-lg border border-input px-3 flex items-center gap-2 text-sm text-muted-foreground focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
          <Icon icon="lucide:search" className="w-5 h-5" />
          <Input
            type="text"
            placeholder="Search return, original order, customer or seller"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground"
          />
          {searchQuery && (
            <button onClick={() => onSearchChange('')} className="hover:text-foreground">
              <Icon icon="lucide:x" className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="border-t border-border overflow-x-auto">
        <div className="min-w-[1000px]">
          <div className="grid grid-cols-10 gap-3 bg-muted px-5 py-3 text-xs font-semibold text-muted-foreground">
            <span>RETURN</span>
            <span>ORIGINAL ORDER</span>
            <span>CUSTOMER</span>
            <span>SELLER</span>
            <span>PRODUCT</span>
            <span>REASON</span>
            <span>PICKUP</span>
            <span>WEIGHT</span>
            <span>DRIVER / STATUS</span>
            <span>ACTION</span>
          </div>
          <div className="divide-y divide-border">
            {returns.length > 0 ? (
              returns.map((record) => (
                <ReturnRow key={record.id} record={record} onActionClick={onActionClick} />
              ))
            ) : (
              <div className="p-8 text-center text-muted-foreground">
                No returns found matching the filters.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const ReturnFlowVisibility: React.FC<ReturnFlowVisibilityProps> = ({ selectedReturn }) => {
  const steps = [
    { name: 'Authorization', icon: 'lucide:circle-check', status: 'Authorization pending' },
    { name: 'Pickup', icon: 'lucide:calendar', status: 'Pickup scheduled' },
    { name: 'Reverse route', icon: 'lucide:truck', status: 'Reverse route' },
    { name: 'Inspection', icon: 'lucide:search', status: 'At inspection' },
    { name: 'Seller handover', icon: 'lucide:circle-check', status: 'Seller handover' },
  ];

  const getStepIndex = (status: string) => {
    return steps.findIndex((step) => step.status === status);
  };

  const currentStepIndex = selectedReturn ? getStepIndex(selectedReturn.status) : 1; // Default to Pickup scheduled if none selected

  return (
    <div className="col-span-2 rounded-xl border border-border bg-card p-5 shadow-sm">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-heading font-semibold text-foreground">Return flow visibility</h2>
        {selectedReturn && (
          <Badge className="text-xs bg-secondary text-secondary-foreground px-2.5 py-1 rounded-full font-mono font-semibold">
            Tracking: {selectedReturn.id}
          </Badge>
        )}
      </div>
      <div className="mt-5 grid grid-cols-5 gap-2 text-center text-xs">
        {steps.map((step, index) => {
          const isCompleted = index < currentStepIndex;
          const isActive = index === currentStepIndex;

          return (
            <div
              key={step.name}
              className={`rounded-lg p-3 transition-all duration-300 ${
                isActive
                  ? 'bg-secondary border border-primary/30 shadow-sm scale-105'
                  : isCompleted
                  ? 'bg-secondary/50 opacity-80'
                  : 'bg-muted opacity-60'
              }`}
            >
              <Icon
                icon={step.icon}
                className={`text-xl mx-auto ${
                  isActive ? 'text-primary' : isCompleted ? 'text-tertiary' : 'text-muted-foreground'
                }`}
              />
              <p className={`mt-2 font-semibold ${isActive ? 'text-primary-text' : 'text-foreground'}`}>
                {step.name}
              </p>
              {isActive && <span className="text-[10px] text-primary font-medium">Active Step</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const FinancialBoundaryAlert: React.FC = () => {
  return (
    <div className="rounded-xl bg-accent p-5 shadow-sm border border-accent/20">
      <div className="flex items-start gap-3">
        <Icon icon="lucide:info" className="text-accent-foreground text-xl shrink-0 mt-0.5" />
        <div>
          <h2 className="text-lg font-heading font-semibold text-accent-foreground">Financial boundary</h2>
          <p className="mt-2 text-sm text-accent-foreground/90 leading-relaxed">
            Refund status is displayed only as read-only context from the appropriate order or payment system.
            Logistics actions cannot approve or release funds.
          </p>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const ReturnsManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('returns');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [zoneFilter, setZoneFilter] = useState<string>('all');
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState<boolean>(false);
  const [selectedReturnId, setSelectedReturnId] = useState<string | null>(null);
  const [returns, setReturns] = useState<ReturnRecord[]>(INITIAL_RETURNS);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Form State for Register Return
  const [newOrder, setNewOrder] = useState('');
  const [newCustomer, setNewCustomer] = useState('');
  const [newSeller, setNewSeller] = useState('');
  const [newProduct, setNewProduct] = useState('');
  const [newReason, setNewReason] = useState('');
  const [newPickup, setNewPickup] = useState('');
  const [newZone, setNewZone] = useState('Lekki');
  const [newWeight, setNewWeight] = useState('');
  const [newDriver, setNewDriver] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Toast helper
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Handlers
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    showToast(`Switched view to ${tab}`);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  const handleStatusFilterClick = (status: string) => {
    setStatusFilter(status);
  };

  const handleZoneFilterClick = (zone: string) => {
    setZoneFilter(zone);
  };

  const handleExportRegister = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      showToast('Register exported successfully as CSV!');
    }, 1500);
  };

  const handleRegisterReturnClick = () => {
    setIsRegisterModalOpen(true);
  };

  const handleActionClick = (id: string) => {
    setSelectedReturnId(id);
  };

  const handleCreateReturn = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const newRecord: ReturnRecord = {
        id: `RET-LAG-0${Math.floor(100 + Math.random() * 900)}`,
        originalOrder: newOrder || 'CM-98000',
        customer: newCustomer || 'Anonymous Customer',
        seller: newSeller || 'General Seller',
        product: newProduct || 'Auto Part',
        reason: newReason || 'Unspecified',
        pickup: newPickup || 'Lagos Central',
        zone: newZone,
        weight: newWeight ? `${newWeight} kg` : '1.0 kg',
        driver: newDriver || 'Unassigned',
        status: 'Authorization pending',
      };

      setReturns([newRecord, ...returns]);
      setIsRegisterModalOpen(false);
      setIsSubmitting(false);
      showToast(`Successfully registered return ${newRecord.id}`);

      // Reset form
      setNewOrder('');
      setNewCustomer('');
      setNewSeller('');
      setNewProduct('');
      setNewReason('');
      setNewPickup('');
      setNewZone('Lekki');
      setNewWeight('');
      setNewDriver('');
    }, 1000);
  };

  const handleUpdateStatus = (id: string, newStatus: ReturnRecord['status']) => {
    setReturns(
      returns.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    );
    showToast(`Updated ${id} status to ${newStatus}`);
  };

  // Filtered returns list
  const filteredReturns = returns.filter((item) => {
    const matchesSearch =
      item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.originalOrder.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.seller.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.product.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    const matchesZone = zoneFilter === 'all' || item.zone === zoneFilter;

    return matchesSearch && matchesStatus && matchesZone;
  });

  const selectedReturn = returns.find((r) => r.id === selectedReturnId) || null;

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative">
      {/* Injecting CSS Variables & Custom Styles */}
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
          --secondary-text: #787580;
          --accent-text: #84717C;
          --destructive-text: #DC2626;
        }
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
      `}} />

      {/* Toast Notification */}
      {toastMessage && (
        <NotificationRegion className="fixed bottom-5 right-5 bg-foreground text-background px-4 py-3 rounded-lg shadow-lg z-50 flex items-center gap-2 animate-bounce">
          <Icon icon="lucide:info" className="w-5 h-5 text-primary" />
          <span className="text-sm font-semibold">{toastMessage}</span>
        </NotificationRegion>
      )}

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onTabChange={handleTabChange}
          activeCount={returns.length}
        />

        {/* Main Content */}
        <main className="flex-1 p-7 max-w-[1600px]">
          {/* Header */}
          <Header
            onExport={handleExportRegister}
            onRegisterClick={handleRegisterReturnClick}
            isExporting={isExporting}
          />

          {/* Stats Summary */}
          <StatsSummary returns={returns} />

          {/* Returns Register Table */}
          <ReturnsRegister
            returns={filteredReturns}
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            statusFilter={statusFilter}
            onStatusFilterChange={handleStatusFilterClick}
            zoneFilter={zoneFilter}
            onZoneFilterChange={handleZoneFilterClick}
            onActionClick={handleActionClick}
          />

          {/* Bottom Section: Flow Visibility & Financial Boundary */}
          <section className="mt-6 grid grid-cols-3 gap-5">
            <ReturnFlowVisibility selectedReturn={selectedReturn} />
            <FinancialBoundaryAlert />
          </section>
        </main>
      </div>

      {/* Register Return Modal */}
      {isRegisterModalOpen && (
        <Modal onClose={() => setIsRegisterModalOpen(false)} label="Register New Return">
          <div className="bg-card rounded-xl border border-border max-w-lg w-full p-6 shadow-theme animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center border-b border-border pb-3 mb-4">
              <h3 className="text-lg font-heading font-bold text-foreground">Register New Return</h3>
              <button
                onClick={() => setIsRegisterModalOpen(false)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Icon icon="lucide:x" className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleCreateReturn} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">Original Order ID</label>
                  <Input
                    type="text"
                    required
                    placeholder="e.g. CM-98421"
                    value={newOrder}
                    onChange={(e) => setNewOrder(e.target.value)}
                    className="w-full h-10 rounded-lg border border-input px-3 text-sm bg-transparent text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">Customer Name</label>
                  <Input
                    type="text"
                    required
                    placeholder="e.g. Chinwe Nwosu"
                    value={newCustomer}
                    onChange={(e) => setNewCustomer(e.target.value)}
                    className="w-full h-10 rounded-lg border border-input px-3 text-sm bg-transparent text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">Seller Name</label>
                  <Input
                    type="text"
                    required
                    placeholder="e.g. Okey Auto Parts"
                    value={newSeller}
                    onChange={(e) => setNewSeller(e.target.value)}
                    className="w-full h-10 rounded-lg border border-input px-3 text-sm bg-transparent text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">Product</label>
                  <Input
                    type="text"
                    required
                    placeholder="e.g. Brake disc"
                    value={newProduct}
                    onChange={(e) => setNewProduct(e.target.value)}
                    className="w-full h-10 rounded-lg border border-input px-3 text-sm bg-transparent text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1">Reason for Return</label>
                <Input
                  type="text"
                  required
                  placeholder="e.g. Damaged carton"
                  value={newReason}
                  onChange={(e) => setNewReason(e.target.value)}
                  className="w-full h-10 rounded-lg border border-input px-3 text-sm bg-transparent text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">Pickup Address</label>
                  <Input
                    type="text"
                    required
                    placeholder="e.g. Lekki Phase 1"
                    value={newPickup}
                    onChange={(e) => setNewPickup(e.target.value)}
                    className="w-full h-10 rounded-lg border border-input px-3 text-sm bg-transparent text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">Zone</label>
                  <Select
                    value={newZone}
                    onChange={(e) => setNewZone(e.target.value)}
                    className="w-full h-10 rounded-lg border border-input px-3 text-sm bg-card text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  >
                    <option value="Lekki">Lekki</option>
                    <option value="Surulere">Surulere</option>
                    <option value="Ikeja">Ikeja</option>
                    <option value="Yaba">Yaba</option>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">Weight (kg)</label>
                  <Input
                    type="number"
                    step="0.1"
                    required
                    placeholder="e.g. 12.8"
                    value={newWeight}
                    onChange={(e) => setNewWeight(e.target.value)}
                    className="w-full h-10 rounded-lg border border-input px-3 text-sm bg-transparent text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">Assigned Driver</label>
                  <Input
                    type="text"
                    placeholder="e.g. Michael Eze (Optional)"
                    value={newDriver}
                    onChange={(e) => setNewDriver(e.target.value)}
                    className="w-full h-10 rounded-lg border border-input px-3 text-sm bg-transparent text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-border">
                <button
                  type="button"
                  onClick={() => setIsRegisterModalOpen(false)}
                  className="min-h-10 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-muted/50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="min-h-10 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Icon icon="lucide:loader-2" className="animate-spin w-4 h-4" />
                      Registering...
                    </>
                  ) : (
                    'Register Return'
                  )}
                </button>
              </div>
            </form>
          </div>
        </Modal>
      )}

      {/* Return Detail / Action Modal */}
      {selectedReturn && (
        <Modal onClose={() => setSelectedReturnId(null)} label="Return Details">
          <div className="bg-card rounded-xl border border-border max-w-xl w-full p-6 shadow-theme animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center border-b border-border pb-3 mb-4">
              <div>
                <h3 className="text-lg font-heading font-bold text-foreground">Return Details</h3>
                <p className="text-xs text-muted-foreground font-mono">{selectedReturn.id}</p>
              </div>
              <button
                onClick={() => setSelectedReturnId(null)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Icon icon="lucide:x" className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 bg-muted/30 p-4 rounded-lg">
                <div>
                  <p className="text-xs text-muted-foreground">Original Order</p>
                  <p className="text-sm font-semibold text-foreground font-mono">{selectedReturn.originalOrder}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Customer</p>
                  <p className="text-sm font-semibold text-foreground">{selectedReturn.customer}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Seller</p>
                  <p className="text-sm font-semibold text-foreground">{selectedReturn.seller}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Product</p>
                  <p className="text-sm font-semibold text-foreground">{selectedReturn.product}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">Reason for Return</p>
                  <p className="text-sm font-semibold text-foreground">{selectedReturn.reason}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Pickup Location</p>
                  <p className="text-sm font-semibold text-foreground">{selectedReturn.pickup} ({selectedReturn.zone})</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Weight</p>
                  <p className="text-sm font-semibold text-foreground">{selectedReturn.weight}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Assigned Driver</p>
                  <p className="text-sm font-semibold text-foreground">{selectedReturn.driver}</p>
                </div>
              </div>

              <div className="border-t border-border pt-4">
                <p className="text-xs font-semibold text-muted-foreground mb-2">Update Pipeline Status</p>
                <div className="flex flex-wrap gap-2">
                  {(['Authorization pending', 'Pickup scheduled', 'Reverse route', 'At inspection', 'Seller handover'] as const).map((status) => (
                    <button
                      key={status}
                      onClick={() => handleUpdateStatus(selectedReturn.id, status)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                        selectedReturn.status === status
                          ? 'bg-primary text-primary-foreground shadow-sm'
                          : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-6 mt-6 border-t border-border">
              <button
                onClick={() => setSelectedReturnId(null)}
                className="min-h-10 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-semibold hover:bg-primary/90 transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default ReturnsManagement;