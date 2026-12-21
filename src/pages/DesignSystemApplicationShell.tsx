import { Input, Badge } from '../components/ui';
import React, { useState, useRef } from 'react';
import { Icon } from '@iconify/react';

// ==========================================
// TYPES & INTERFACES
// ==========================================

interface Shipment {
  id: string;
  route: string;
  assignee: string;
  status: 'Planned' | 'Awaiting pickup' | 'In transit' | 'Delivered' | 'Exception';
  date: 'Today' | 'Tomorrow' | 'All';
  zone: 'Lagos West' | 'Lagos Island' | 'Lagos Mainland';
}

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  activeLink: string;
  onLinkClick: (link: string) => void;
}

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isProfileOpen: boolean;
  onToggleProfile: () => void;
  onLogout: () => void;
}

interface StatCardProps {
  title: string;
  value: string;
  trend: string;
  trendColorClass?: string;
  isPrimary?: boolean;
}

interface StatsGridProps {
  totalConsignments: number;
  onTimeRate: string;
  atRiskCount: number;
  capacity: string;
}

interface OperationalTableProps {
  shipments: Shipment[];
  currentPage: number;
  onPageChange: (page: number) => void;
  onOpenShipment: (id: string) => void;
}

interface SystemFeedbackProps {
  isLoadingCapacity: boolean;
  onReloadCapacity: () => void;
}

interface ConfirmationDialogProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  isProcessing: boolean;
}

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning';
}

// ==========================================
// MOCK DATA
// ==========================================

const MOCK_SHIPMENTS: Shipment[] = [
  { id: 'CM-LAG-2184', route: 'Ikeja → Lekki', assignee: 'M. Eze / Van 12', status: 'In transit', date: 'Today', zone: 'Lagos West' },
  { id: 'CM-LAG-2185', route: 'Victoria Island → Ikoyi', assignee: 'A. Bello / Van 03', status: 'Delivered', date: 'Today', zone: 'Lagos Island' },
  { id: 'CM-LAG-2186', route: 'Surulere → Yaba', assignee: 'O. Okafor / Van 08', status: 'Planned', date: 'Tomorrow', zone: 'Lagos Mainland' },
  { id: 'CM-LAG-2187', route: 'Apapa → Maryland', assignee: 'J. Ibrahim / Van 15', status: 'Exception', date: 'Today', zone: 'Lagos West' },
  { id: 'CM-LAG-2188', route: 'Ikeja → Agege', assignee: 'S. Adebayo / Van 02', status: 'Awaiting pickup', date: 'Today', zone: 'Lagos West' },
  { id: 'CM-LAG-2189', route: 'Lekki → Ajah', assignee: 'C. Nwosu / Van 09', status: 'In transit', date: 'Tomorrow', zone: 'Lagos Island' },
  { id: 'CM-LAG-2190', route: 'Gbagada → Oshodi', assignee: 'K. Usman / Van 11', status: 'Delivered', date: 'Today', zone: 'Lagos Mainland' },
  { id: 'CM-LAG-2191', route: 'Yaba → Surulere', assignee: 'T. Alao / Van 05', status: 'Planned', date: 'Tomorrow', zone: 'Lagos Mainland' },
  { id: 'CM-LAG-2192', route: 'Ikeja → Maryland', assignee: 'P. Okoye / Van 07', status: 'In transit', date: 'Today', zone: 'Lagos West' },
];

// ==========================================
// HELPER SUB-COMPONENTS
// ==========================================

const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle, activeLink, onLinkClick }) => {
  const navigationGroups = [
    {
      title: 'OPERATIONS',
      links: [
        { name: 'Operations Overview', icon: 'lucide:layout-dashboard' },
        { name: 'Orders & Shipments', icon: 'lucide:package' },
        { name: 'Delivery Planning Workspace', icon: 'lucide:calendar', label: 'Delivery Planning' },
        { name: 'Pickup Overview', icon: 'lucide:map-pin', label: 'Pickup Management' },
        { name: 'Route Planning Workspace', icon: 'lucide:route', label: 'Route Optimization' },
        { name: 'Dispatch Board', icon: 'lucide:send', label: 'Dispatch Management' },
        { name: 'Live Tracking Map', icon: 'lucide:activity', label: 'Live Tracking' },
      ],
    },
    {
      title: 'RESOURCES',
      links: [
        { name: 'Driver Directory', icon: 'lucide:user', label: 'Drivers' },
        { name: 'Vehicle Directory', icon: 'lucide:truck', label: 'Fleet Management' },
        { name: 'Weight Catalogue', icon: 'lucide:scale', label: 'Weight & Dimensions' },
      ],
    },
    {
      title: 'CONFIGURATION',
      links: [
        { name: 'Zone Management', icon: 'lucide:map', label: 'Delivery Zones' },
        { name: 'Pricing Rules', icon: 'lucide:credit-card', label: 'Delivery Pricing' },
      ],
    },
    {
      title: 'SERVICE MANAGEMENT',
      links: [
        { name: 'Exception Management', icon: 'lucide:circle-alert', label: 'Delivery Exceptions' },
        { name: 'Returns Management', icon: 'lucide:refresh-cw', label: 'Returns & Reverse Logistics' },
      ],
    },
    {
      title: 'INSIGHTS & SYSTEM',
      links: [
        { name: 'Analytics Overview', icon: 'lucide:chart-bar', label: 'Reports & Analytics' },
        { name: 'Notification Centre', icon: 'lucide:bell', label: 'Notifications' },
        { name: 'Logistics Settings', icon: 'lucide:settings', label: 'Settings' },
      ],
    },
  ];

  return (
    <aside className={`shrink-0 border-r border-[var(--border)] bg-[var(--card)] px-4 py-5 flex flex-col transition-all duration-300 ${collapsed ? 'w-20' : 'w-72'}`}>
      <div className="flex items-center gap-3 px-2 mb-8">
        <div className="h-10 w-10 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] flex items-center justify-center font-heading font-bold text-lg shadow-md shrink-0">
          C
        </div>
        {!collapsed && (
          <div className="transition-opacity duration-200">
            <p className="font-heading font-bold tracking-tight text-[var(--foreground)]">CADNA MART</p>
            <p className="text-xs text-[var(--muted-foreground)]">Logistics Portal</p>
          </div>
        )}
        <button 
          onClick={onToggle}
          className="ml-auto h-9 w-9 rounded-lg border border-[var(--border)] flex items-center justify-center text-[var(--muted-foreground)] hover:bg-[var(--secondary)] transition-colors"
          title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          <Icon icon={collapsed ? "lucide:panel-left-open" : "lucide:panel-left-close"} className="text-lg" />
        </button>
      </div>

      <nav className="space-y-5 text-sm overflow-y-auto flex-1 pr-1 custom-scrollbar">
        {navigationGroups.map((group, gIdx) => (
          <div key={gIdx}>
            {!collapsed && (
              <p className="px-3 mb-2 text-xs font-semibold tracking-wider text-[var(--muted-foreground)]">
                {group.title}
              </p>
            )}
            <div className="space-y-1">
              {group.links.map((link, lIdx) => {
                const isActive = activeLink === link.name;
                const displayLabel = link.label || link.name;
                return (
                  <button
                    key={lIdx}
                    onClick={() => onLinkClick(link.name)}
                    className={`w-full min-h-10 px-3 rounded-lg flex items-center gap-3 transition-all ${
                      isActive
                        ? 'bg-[var(--secondary)] text-[var(--secondary-foreground)] font-semibold'
                        : 'text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--secondary-foreground)]'
                    }`}
                    title={collapsed ? displayLabel : undefined}
                  >
                    <Icon icon={link.icon} className="text-lg shrink-0" />
                    {!collapsed && <span className="truncate">{displayLabel}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="mt-auto pt-4 border-t border-[var(--border)]">
        <div className={`rounded-xl bg-[var(--secondary)] p-4 transition-all ${collapsed ? 'p-2' : 'p-4'}`}>
          <div className="flex gap-3 items-center">
            <div className="h-9 w-9 rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] flex items-center justify-center shrink-0">
              <Icon icon="lucide:headphones" className="text-lg" />
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[var(--secondary-foreground)] truncate">Operations support</p>
                <p className="text-xs text-[var(--muted-foreground)] mt-0.5 truncate">Response &lt; 15 mins</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({ searchQuery, onSearchChange, isProfileOpen, onToggleProfile, onLogout }) => {
  const dropdownRef = useRef<HTMLDivElement>(null);

  return (
    <header className="h-20 px-8 border-b border-[var(--border)] bg-[var(--card)] flex items-center gap-6 justify-between">
      <div className="flex items-center gap-2 text-sm text-[var(--muted-foreground)]">
        <span>System</span>
        <span className="px-1">/</span>
        <span className="text-[var(--foreground)] font-medium">Design system</span>
      </div>

      <div className="flex items-center gap-4 flex-1 max-w-md justify-end ml-auto">
        <div className="relative w-full max-w-xs">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-[var(--muted-foreground)]">
            <Icon icon="lucide:search" className="text-lg" />
          </span>
          <Input
            type="text"
            value={searchQuery}
            onChange={onSearchChange}
            placeholder="Search shipments, drivers, routes..."
            className="w-full h-11 pl-10 pr-4 rounded-lg border border-[var(--input)] bg-[var(--card)] text-sm text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent transition-all"
          />
        </div>

        <button className="h-11 w-11 rounded-lg border border-[var(--border)] flex items-center justify-center text-[var(--muted-foreground)] hover:bg-[var(--secondary)] transition-colors relative">
          <Icon icon="lucide:bell" className="text-xl" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-[var(--destructive)] rounded-full"></span>
        </button>

        <div className="relative" ref={dropdownRef}>
          <button 
            onClick={onToggleProfile}
            className="h-11 px-3 rounded-lg border border-[var(--border)] flex items-center gap-2 hover:bg-[var(--secondary)] transition-colors"
          >
            <div className="h-7 w-7 rounded-full bg-[var(--accent)] text-[var(--accent-foreground)] flex items-center justify-center font-semibold text-sm shrink-0">
              AO
            </div>
            <div className="text-left hidden md:block">
              <p className="text-xs font-semibold text-[var(--foreground)]">Ada Okafor</p>
              <p className="text-[10px] text-[var(--muted-foreground)]">Logistics Manager</p>
            </div>
            <Icon icon="lucide:chevron-down" className="text-[var(--muted-foreground)] text-sm" />
          </button>

          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-[var(--card)] border border-[var(--border)] rounded-lg shadow-lg py-1 z-50">
              <div className="px-4 py-2 border-b border-[var(--border)]">
                <p className="text-xs text-[var(--muted-foreground)]">Signed in as</p>
                <p className="text-sm font-semibold text-[var(--foreground)] truncate">ada.okafor@cadnamart.com</p>
              </div>
              <button className="w-full text-left px-4 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--secondary)] flex items-center gap-2">
                <Icon icon="lucide:user" /> My Profile
              </button>
              <button className="w-full text-left px-4 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--secondary)] flex items-center gap-2">
                <Icon icon="lucide:settings" /> Settings
              </button>
              <hr className="border-[var(--border)]" />
              <button 
                onClick={onLogout}
                className="w-full text-left px-4 py-2 text-sm text-[var(--destructive)] hover:bg-[var(--secondary)] flex items-center gap-2"
              >
                <Icon icon="lucide:log-out" /> Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

const StatCard: React.FC<StatCardProps> = ({ title, value, trend, trendColorClass = "text-[var(--foreground)]", isPrimary = false }) => {
  return (
    <div className={`rounded-xl border border-[var(--border)] p-5 shadow-sm transition-all hover:shadow-md ${isPrimary ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-transparent' : 'bg-[var(--card)] text-[var(--foreground)]'}`}>
      <p className={`text-xs font-semibold ${isPrimary ? 'opacity-80' : 'text-[var(--muted-foreground)]'}`}>{title}</p>
      <p className="mt-3 text-2xl font-heading font-bold">{value}</p>
      <p className={`mt-2 text-xs font-semibold ${isPrimary ? 'opacity-80' : trendColorClass}`}>
        {trend}
      </p>
    </div>
  );
};

const StatsGrid: React.FC<StatsGridProps> = ({ totalConsignments, onTimeRate, atRiskCount, capacity }) => {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
      <StatCard 
        title="TOTAL CONSIGNMENTS" 
        value={totalConsignments.toLocaleString()} 
        trend="+12.4% this week" 
        trendColorClass="text-[var(--foreground)]"
      />
      <StatCard 
        title="ON-TIME DELIVERY" 
        value={onTimeRate} 
        trend="Above 92% target" 
        trendColorClass="text-[var(--foreground)]"
      />
      <StatCard 
        title="AT-RISK ROUTES" 
        value={atRiskCount.toString().padStart(2, '0')} 
        trend="Requires attention" 
        trendColorClass="text-[var(--destructive)]"
      />
      <StatCard 
        title="DISPATCH CAPACITY" 
        value={capacity} 
        trend="Across Lagos fleet" 
        isPrimary={true}
      />
    </section>
  );
};

const OperationalTable: React.FC<OperationalTableProps> = ({ shipments, currentPage, onPageChange, onOpenShipment }) => {
  const itemsPerPage = 3;
  const totalPages = Math.ceil(shipments.length / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedShipments = shipments.slice(startIndex, startIndex + itemsPerPage);

  const getStatusBadgeClass = (status: Shipment['status']) => {
    switch (status) {
      case 'Planned':
        return 'bg-[var(--secondary)] text-[var(--secondary-foreground)]';
      case 'Awaiting pickup':
        return 'bg-[var(--accent)] text-[var(--accent-foreground)]';
      case 'In transit':
        return 'bg-blue-100 text-blue-800';
      case 'Delivered':
        return 'bg-green-100 text-green-800';
      case 'Exception':
        return 'bg-[var(--destructive)] text-[var(--destructive-foreground)]';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="mt-6 border-t border-[var(--border)] pt-5">
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-semibold text-[var(--muted-foreground)]">TABLE / DENSE OPERATIONAL ROW</p>
        <div className="flex gap-2">
          <button 
            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="h-8 px-3 rounded-lg border border-[var(--border)] text-xs font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[var(--secondary)] transition-colors"
          >
            Previous
          </button>
          <button className="h-8 px-3 rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] text-xs font-semibold">
            {currentPage}
          </button>
          <button 
            onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="h-8 px-3 rounded-lg border border-[var(--border)] text-xs font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[var(--secondary)] transition-colors"
          >
            Next
          </button>
        </div>
      </div>
      
      <div className="rounded-lg border border-[var(--border)] overflow-hidden bg-[var(--card)]">
        <div className="grid grid-cols-5 bg-[var(--secondary)] px-4 py-3 text-xs font-semibold text-[var(--muted-foreground)]">
          <span>SHIPMENT</span>
          <span>ROUTE</span>
          <span>ASSIGNEE</span>
          <span>STATUS</span>
          <span className="text-right">ACTION</span>
        </div>
        
        {paginatedShipments.length === 0 ? (
          <div className="p-8 text-center text-sm text-[var(--muted-foreground)]">
            No shipments match the current filters.
          </div>
        ) : (
          paginatedShipments.map((shipment) => (
            <div key={shipment.id} className="grid grid-cols-5 items-center px-4 py-4 text-sm border-b border-[var(--border)] last:border-none hover:bg-slate-50 transition-colors">
              <span className="font-semibold text-[var(--foreground)]">{shipment.id}</span>
              <span className="text-[var(--muted-foreground)]">{shipment.route}</span>
              <span className="text-[var(--muted-foreground)]">{shipment.assignee}</span>
              <div>
                <Badge className={`rounded-full px-2.5 py-1 text-xs font-semibold inline-block ${getStatusBadgeClass(shipment.status)}`}>
                  {shipment.status}
                </Badge>
              </div>
              <div className="text-right">
                <button 
                  onClick={() => onOpenShipment(shipment.id)}
                  className="text-[var(--primary)] font-semibold hover:underline text-sm"
                >
                  Open
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const SystemFeedback: React.FC<SystemFeedbackProps> = ({ isLoadingCapacity, onReloadCapacity }) => {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6">
      <h2 className="text-lg font-heading font-semibold text-[var(--foreground)]">System feedback</h2>
      <div className="mt-4 space-y-3">
        <div className="rounded-lg bg-[var(--secondary)] p-3 flex gap-3 items-start">
          <Icon icon="lucide:info" className="text-[var(--primary)] text-lg shrink-0 mt-0.5" />
          <p className="text-sm text-[var(--secondary-foreground)]">Pickup cut-off is at 16:00 WAT.</p>
        </div>
        <div className="rounded-lg bg-[var(--accent)] p-3 flex gap-3 items-start">
          <Icon icon="lucide:circle-alert" className="text-[var(--destructive)] text-lg shrink-0 mt-0.5" />
          <p className="text-sm text-[var(--accent-foreground)]">3 manifests require reconciliation.</p>
        </div>
        <div className="rounded-lg bg-[var(--secondary)] p-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Icon icon="lucide:loader" className={`text-[var(--primary)] text-lg ${isLoadingCapacity ? 'animate-spin' : ''}`} />
            <p className="text-sm text-[var(--muted-foreground)]">
              {isLoadingCapacity ? 'Loading route capacity...' : 'Route capacity loaded.'}
            </p>
          </div>
          {!isLoadingCapacity && (
            <button 
              onClick={onReloadCapacity}
              className="text-xs text-[var(--primary)] font-semibold hover:underline"
            >
              Refresh
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({ isOpen, onConfirm, onCancel, isProcessing }) => {
  if (!isOpen) return null;

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-theme">
      <h2 className="text-lg font-heading font-semibold text-[var(--foreground)]">Overlay pattern</h2>
      <p className="mt-2 text-sm text-[var(--muted-foreground)]">Drawers and confirmation dialogs preserve operations context.</p>
      <div className="mt-4 rounded-lg border border-[var(--border)] p-4 bg-slate-50">
        <p className="font-semibold text-sm text-[var(--foreground)]">Confirm dispatch?</p>
        <p className="text-xs text-[var(--muted-foreground)] mt-1">14 consignments will be assigned to Van 12.</p>
        <div className="flex gap-2 mt-4 justify-end">
          <button 
            onClick={onCancel}
            disabled={isProcessing}
            className="h-9 px-3 border border-[var(--border)] rounded-lg text-xs font-semibold hover:bg-white transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button 
            onClick={onConfirm}
            disabled={isProcessing}
            className="h-9 px-3 bg-[var(--primary)] text-[var(--primary-foreground)] rounded-lg text-xs font-semibold hover:opacity-90 transition-opacity flex items-center gap-1 disabled:opacity-50"
          >
            {isProcessing && <Icon icon="lucide:loader" className="animate-spin" />}
            {isProcessing ? 'Processing...' : 'Confirm'}
          </button>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const DesignSystemApplicationShell: React.FC = () => {
  // State variables
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeNavigationLink, setActiveNavigationLink] = useState<string>('Operations Overview');
  const [shipmentReferenceInput, setShipmentReferenceInput] = useState<string>('');
  const [selectedDateFilter, setSelectedDateFilter] = useState<string>('Today');
  const [selectedZoneFilter, setSelectedZoneFilter] = useState<string>('All zones');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState<boolean>(false);
  const [showConfirmDispatchModal, setShowConfirmDispatchModal] = useState<boolean>(true);

  // Additional UI states
  const [isDateDropdownOpen, setIsDateDropdownOpen] = useState<boolean>(false);
  const [isZoneDropdownOpen, setIsZoneDropdownOpen] = useState<boolean>(false);
  const [isSavingDraft, setIsSavingDraft] = useState<boolean>(false);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [isConfirmingDispatch, setIsConfirmingDispatch] = useState<boolean>(false);
  const [isLoadingCapacity, setIsLoadingCapacity] = useState<boolean>(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Toast helper
  const showToast = (message: string, type: Toast['type'] = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  // Event Handlers
  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleNavigationClick = (link: string) => {
    setActiveNavigationLink(link);
    showToast(`Navigated to ${link}`, 'info');
  };

  const handleShipmentReferenceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setShipmentReferenceInput(e.target.value);
  };

  const toggleProfileDropdown = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  const handleDateFilterClick = (option: string) => {
    setSelectedDateFilter(option);
    setIsDateDropdownOpen(false);
    setCurrentPage(1);
    showToast(`Filtered by date: ${option}`, 'info');
  };

  const handleZoneFilterClick = (option: string) => {
    setSelectedZoneFilter(option);
    setIsZoneDropdownOpen(false);
    setCurrentPage(1);
    showToast(`Filtered by zone: ${option}`, 'info');
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleCreateDispatch = () => {
    setShowConfirmDispatchModal(true);
    showToast('Dispatch confirmation dialog opened', 'info');
  };

  const handleSaveDraft = () => {
    setIsSavingDraft(true);
    setTimeout(() => {
      setIsSavingDraft(false);
      showToast('Dispatch configuration saved as draft!');
    }, 1200);
  };

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      showToast('Operational report downloaded successfully!');
    }, 1500);
  };

  const handleConfirmDispatch = () => {
    setIsConfirmingDispatch(true);
    setTimeout(() => {
      setIsConfirmingDispatch(false);
      setShowConfirmDispatchModal(false);
      showToast('Dispatch assignment executed successfully!', 'success');
    }, 1500);
  };

  const handleCancelDispatch = () => {
    setShowConfirmDispatchModal(false);
    showToast('Dispatch assignment cancelled', 'warning');
  };

  const handleReloadCapacity = () => {
    setIsLoadingCapacity(true);
    setTimeout(() => {
      setIsLoadingCapacity(false);
      showToast('Route capacity updated!');
    }, 1000);
  };

  const handleLogout = () => {
    showToast('Logging out...', 'warning');
    setIsProfileDropdownOpen(false);
  };

  // Filter shipments based on search, date, and zone
  const filteredShipments = MOCK_SHIPMENTS.filter((shipment) => {
    const matchesSearch = 
      shipment.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      shipment.route.toLowerCase().includes(searchQuery.toLowerCase()) ||
      shipment.assignee.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDate = 
      selectedDateFilter === 'All' || 
      shipment.date === selectedDateFilter;

    const matchesZone = 
      selectedZoneFilter === 'All zones' || 
      shipment.zone === selectedZoneFilter;

    const matchesRefInput = 
      !shipmentReferenceInput || 
      shipment.id.toLowerCase().includes(shipmentReferenceInput.toLowerCase());

    return matchesSearch && matchesDate && matchesZone && matchesRefInput;
  });

  return (
    <div className="min-h-screen w-full bg-[var(--background)] flex flex-col relative text-[var(--foreground)] font-sans">
      {/* CSS Variables Injection */}
      <style dangerouslySetInnerHTML={{__html: `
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
          --tertiary-foreground: #272727;
          --destructive-foreground: #FFFFFF;
          --secondary-text: #787580;
          --accent-text: #84717C;
          --destructive-text: #DC2626;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: var(--border);
          border-radius: 2px;
        }
      `}} />

      {/* Toast Notification Container */}
      <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm">
        {toasts.map((toast) => (
          <div 
            key={toast.id} 
            className={`p-4 rounded-lg shadow-lg flex items-center gap-3 text-sm border transition-all duration-300 animate-slide-in ${
              toast.type === 'success' ? 'bg-green-50 border-green-200 text-green-800' :
              toast.type === 'warning' ? 'bg-amber-50 border-amber-200 text-amber-800' :
              'bg-blue-50 border-blue-200 text-blue-800'
            }`}
          >
            <Icon icon={
              toast.type === 'success' ? 'lucide:check-circle' :
              toast.type === 'warning' ? 'lucide:alert-triangle' :
              'lucide:info'
            } className="text-lg shrink-0" />
            <p className="flex-1">{toast.message}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-1">
        {/* Sidebar Component */}
        <Sidebar 
          collapsed={sidebarCollapsed} 
          onToggle={toggleSidebar} 
          activeLink={activeNavigationLink} 
          onLinkClick={handleNavigationClick} 
        />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto flex flex-col">
          {/* Header Component */}
          <Header 
            searchQuery={searchQuery} 
            onSearchChange={handleSearchChange} 
            isProfileOpen={isProfileDropdownOpen} 
            onToggleProfile={toggleProfileDropdown}
            onLogout={handleLogout}
          />

          {/* Main Content Container */}
          <div className="p-8 max-w-[1440px] w-full mx-auto flex-1">
            {/* Page Title & Header Actions */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-sm text-[var(--primary)] font-semibold tracking-wider">FOUNDATION / 01</p>
                <h1 className="mt-1 text-2xl font-heading font-bold text-balance text-[var(--foreground)]">
                  Application shell &amp; operational components
                </h1>
                <p className="mt-2 text-sm text-[var(--muted-foreground)]">
                  A precise, reusable interface system for high-volume spare-parts fulfillment coordination.
                </p>
              </div>
              <button 
                onClick={() => handleNavigationClick('Operations Overview')}
                className="min-h-11 bg-[var(--primary)] text-[var(--primary-foreground)] px-4 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 shadow-md hover:opacity-90 transition-opacity self-start md:self-auto"
              >
                <Icon icon="lucide:arrow-right" className="text-lg" />
                View operations overview
              </button>
            </div>

            {/* Stats Grid Component */}
            <StatsGrid 
              totalConsignments={1284} 
              onTimeRate="94.8%" 
              atRiskCount={8} 
              capacity="76%" 
            />

            {/* Core Controls & Feedback Section */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left 2 Columns: Core Controls & Table */}
              <div className="lg:col-span-2 rounded-xl border border-[var(--border)] bg-[var(--card)] p-6">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <h2 className="text-lg font-heading font-semibold text-[var(--foreground)]">Core controls</h2>
                    <p className="text-sm text-[var(--muted-foreground)] mt-1">
                      Buttons, fields, selection patterns and semantic system feedback.
                    </p>
                  </div>
                  <button className="h-9 px-3 rounded-lg border border-[var(--border)] text-sm font-semibold hover:bg-[var(--secondary)] transition-colors">
                    View spec
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
                  {/* Actions & Status Badges */}
                  <div className="space-y-3">
                    <p className="text-xs font-semibold text-[var(--muted-foreground)]">ACTIONS</p>
                    <div className="flex flex-wrap gap-2">
                      <button 
                        onClick={handleCreateDispatch}
                        className="min-h-11 bg-[var(--primary)] text-[var(--primary-foreground)] px-4 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity"
                      >
                        Create dispatch
                      </button>
                      <button 
                        onClick={handleSaveDraft}
                        disabled={isSavingDraft}
                        className="min-h-11 border border-[var(--border)] px-4 rounded-lg text-sm font-semibold hover:bg-[var(--secondary)] transition-colors flex items-center gap-2 disabled:opacity-50"
                      >
                        {isSavingDraft && <Icon icon="lucide:loader" className="animate-spin" />}
                        {isSavingDraft ? 'Saving...' : 'Save draft'}
                      </button>
                      <button 
                        onClick={handleDownload}
                        disabled={isDownloading}
                        className="h-11 w-11 border border-[var(--border)] rounded-lg flex items-center justify-center hover:bg-[var(--secondary)] transition-colors disabled:opacity-50"
                        title="Download Report"
                      >
                        {isDownloading ? (
                          <Icon icon="lucide:loader" className="text-lg animate-spin" />
                        ) : (
                          <Icon icon="lucide:download" className="text-lg" />
                        )}
                      </button>
                    </div>

                    <p className="text-xs font-semibold text-[var(--muted-foreground)] pt-2">STATUS BADGES</p>
                    <div className="flex flex-wrap gap-2">
                      <Badge className="rounded-full bg-[var(--secondary)] text-[var(--secondary-foreground)] px-3 py-1 text-xs font-semibold">Planned</Badge>
                      <Badge className="rounded-full bg-[var(--accent)] text-[var(--accent-foreground)] px-3 py-1 text-xs font-semibold">Awaiting pickup</Badge>
                      <Badge className="rounded-full bg-green-100 text-green-800 px-3 py-1 text-xs font-semibold">Delivered</Badge>
                      <Badge className="rounded-full bg-[var(--destructive)] text-[var(--destructive-foreground)] px-3 py-1 text-xs font-semibold">Exception</Badge>
                    </div>
                  </div>

                  {/* Inputs & Filters */}
                  <div className="space-y-3">
                    <p className="text-xs font-semibold text-[var(--muted-foreground)]">INPUTS &amp; FILTERS</p>
                    <label className="block text-xs font-semibold text-[var(--foreground)]">
                      Shipment reference
                      <Input 
                        type="text"
                        value={shipmentReferenceInput}
                        onChange={handleShipmentReferenceChange}
                        className="mt-2 w-full h-11 rounded-lg border border-[var(--input)] px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                        placeholder="e.g. CM-LAG-2184"
                      />
                    </label>
                    
                    <div className="flex gap-2 relative">
                      {/* Date Filter Dropdown */}
                      <div className="flex-1 relative">
                        <button 
                          onClick={() => setIsDateDropdownOpen(!isDateDropdownOpen)}
                          className="w-full h-10 rounded-lg border border-[var(--input)] px-3 text-left text-sm text-[var(--foreground)] flex items-center justify-between hover:bg-slate-50"
                        >
                          <span>{selectedDateFilter}</span>
                          <Icon icon="lucide:calendar" className="text-lg text-[var(--muted-foreground)]" />
                        </button>
                        {isDateDropdownOpen && (
                          <div className="absolute left-0 right-0 mt-1 bg-[var(--card)] border border-[var(--border)] rounded-lg shadow-lg py-1 z-10">
                            {['Today', 'Tomorrow', 'All'].map((opt) => (
                              <button
                                key={opt}
                                onClick={() => handleDateFilterClick(opt)}
                                className="w-full text-left px-3 py-2 text-sm hover:bg-[var(--secondary)] text-[var(--foreground)]"
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Zone Filter Dropdown */}
                      <div className="flex-1 relative">
                        <button 
                          onClick={() => setIsZoneDropdownOpen(!isZoneDropdownOpen)}
                          className="w-full h-10 rounded-lg border border-[var(--input)] px-3 text-left text-sm text-[var(--foreground)] flex items-center justify-between hover:bg-slate-50"
                        >
                          <span className="truncate">{selectedZoneFilter}</span>
                          <Icon icon="lucide:chevron-down" className="text-lg text-[var(--muted-foreground)]" />
                        </button>
                        {isZoneDropdownOpen && (
                          <div className="absolute left-0 right-0 mt-1 bg-[var(--card)] border border-[var(--border)] rounded-lg shadow-lg py-1 z-10">
                            {['All zones', 'Lagos West', 'Lagos Island', 'Lagos Mainland'].map((opt) => (
                              <button
                                key={opt}
                                onClick={() => handleZoneFilterClick(opt)}
                                className="w-full text-left px-3 py-2 text-sm hover:bg-[var(--secondary)] text-[var(--foreground)] truncate"
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Operational Table Component */}
                <OperationalTable 
                  shipments={filteredShipments} 
                  currentPage={currentPage} 
                  onPageChange={handlePageChange}
                  onOpenShipment={(id) => showToast(`Opening shipment details for ${id}`, 'info')}
                />
              </div>

              {/* Right Column: System Feedback & Overlay Pattern */}
              <div className="space-y-6">
                {/* System Feedback Component */}
                <SystemFeedback 
                  isLoadingCapacity={isLoadingCapacity} 
                  onReloadCapacity={handleReloadCapacity} 
                />

                {/* Confirmation Dialog Component */}
                <ConfirmationDialog 
                  isOpen={showConfirmDispatchModal} 
                  onConfirm={handleConfirmDispatch} 
                  onCancel={handleCancelDispatch}
                  isProcessing={isConfirmingDispatch}
                />

                {/* Trigger button if dialog is closed */}
                {!showConfirmDispatchModal && (
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 text-center">
                    <p className="text-sm text-[var(--muted-foreground)] mb-3">Confirmation dialog is hidden.</p>
                    <button 
                      onClick={() => setShowConfirmDispatchModal(true)}
                      className="h-9 px-4 bg-[var(--primary)] text-[var(--primary-foreground)] rounded-lg text-xs font-semibold hover:opacity-90 transition-opacity"
                    >
                      Show Confirmation Dialog
                    </button>
                  </div>
                )}
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default DesignSystemApplicationShell;