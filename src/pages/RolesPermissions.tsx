import { NotificationRegion, Modal } from '../components/ui';
import { Input, Select, Textarea, Table, Badge } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';

// --- TYPES & INTERFACES ---

interface Role {
  id: string;
  name: string;
  count: number;
  accessType: string;
  key: string;
}

interface PermissionRow {
  permission: string;
  manager: string;
  dispatch: string;
  route: string;
  fleet: string;
  pickup: string;
  analyst: string;
}

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

interface HeaderProps {
  onOpenAudit: () => void;
  onOpenRoleChange: () => void;
}

interface RoleStatsGridProps {
  roles: Role[];
  selectedRoleFilter: string | null;
  onSelectRoleFilter: (roleKey: string | null) => void;
}

interface RoleStatCardProps {
  role: Role;
  isSelected: boolean;
  onSelect: () => void;
}

interface PermissionMatrixProps {
  filterQuery: string;
  onFilterQueryChange: (query: string) => void;
  isFilterOpen: boolean;
  onToggleFilter: () => void;
  onExport: () => void;
  matrixData: PermissionRow[];
  visibleColumns: { [key: string]: boolean };
  onToggleColumn: (column: string) => void;
}

interface AuditLog {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  target: string;
  reason: string;
  status: 'Approved' | 'Pending' | 'Rejected';
}

// --- STATIC DATA ---

const INITIAL_ROLES: Role[] = [
  { id: '1', name: 'Logistics manager', count: 4, accessType: 'Approval authority', key: 'manager' },
  { id: '2', name: 'Dispatch officer', count: 12, accessType: 'Execution access', key: 'dispatch' },
  { id: '3', name: 'Route planner', count: 5, accessType: 'Planning access', key: 'route' },
  { id: '4', name: 'Fleet manager', count: 3, accessType: 'Fleet controls', key: 'fleet' },
  { id: '5', name: 'Pickup coordinator', count: 8, accessType: 'Pickup controls', key: 'pickup' },
  { id: '6', name: 'Read-only analyst', count: 6, accessType: 'Reporting visibility', key: 'analyst' },
];

const INITIAL_MATRIX: PermissionRow[] = [
  { permission: 'View shipments', manager: 'Full', dispatch: 'Full', route: 'Full', fleet: 'Assigned', pickup: 'Full', analyst: 'Read-only' },
  { permission: 'Create delivery plans', manager: 'Allow', dispatch: 'No', route: 'Allow', fleet: 'No', pickup: 'No', analyst: 'No' },
  { permission: 'Approve delivery plans', manager: 'Approve', dispatch: 'No', route: 'No', fleet: 'No', pickup: 'No', analyst: 'No' },
  { permission: 'Assign drivers / vehicles', manager: 'Allow', dispatch: 'Allow', route: 'No', fleet: 'Allow', pickup: 'No', analyst: 'No' },
  { permission: 'Modify routes', manager: 'Allow', dispatch: 'No', route: 'Allow', fleet: 'No', pickup: 'No', analyst: 'No' },
  { permission: 'Manage vehicles', manager: 'Allow', dispatch: 'No', route: 'No', fleet: 'Allow', pickup: 'No', analyst: 'No' },
  { permission: 'Verify product weights', manager: 'Allow', dispatch: 'No', route: 'No', fleet: 'Allow', pickup: 'Allow', analyst: 'No' },
  { permission: 'Modify pricing rules', manager: 'Draft / approve', dispatch: 'No', route: 'No', fleet: 'No', pickup: 'No', analyst: 'No' },
  { permission: 'Resolve exceptions', manager: 'Allow', dispatch: 'Allow', route: 'No', fleet: 'No', pickup: 'Allow', analyst: 'No' },
  { permission: 'View reports', manager: 'Full', dispatch: 'Assigned', route: 'Assigned', fleet: 'Fleet only', pickup: 'Pickup only', analyst: 'Full' },
  { permission: 'Manage settings', manager: 'Request / approve', dispatch: 'No', route: 'No', fleet: 'Fleet domain', pickup: 'No', analyst: 'No' },
];

const INITIAL_AUDIT_LOGS: AuditLog[] = [
  { id: 'AUD-LAG-78171', timestamp: '2023-10-24 14:32', actor: 'Chidi Musa', action: 'Requested Fleet Manager access', target: 'Kelechi Obi', reason: 'Covering for leave', status: 'Pending' },
  { id: 'AUD-LAG-78169', timestamp: '2023-10-24 11:15', actor: 'Ada Okafor', action: 'Approved Logistics Manager access', target: 'Amara Nwosu', reason: 'Promotion to Lead', status: 'Approved' },
  { id: 'AUD-LAG-78160', timestamp: '2023-10-23 09:45', actor: 'Kofi Mensah', action: 'Revoked Dispatch Officer access', target: 'Kwame Asante', reason: 'Role transition', status: 'Approved' },
  { id: 'AUD-LAG-78155', timestamp: '2023-10-22 16:20', actor: 'Fatima Bello', action: 'Rejected Route Planner access', target: 'Yusuf Ali', reason: 'Insufficient training completed', status: 'Rejected' },
];

// --- HELPER SUB-COMPONENTS ---

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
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
        <button
          onClick={() => onTabChange('logistics-settings')}
          className={`w-full min-h-10 px-3 flex items-center gap-3 rounded-lg transition-colors text-left ${
            activeTab === 'logistics-settings'
              ? 'bg-secondary text-secondary-foreground font-semibold'
              : 'text-muted-foreground hover:bg-muted/50'
          }`}
        >
          <Icon icon="lucide:settings" className="w-4 h-4" />
          Logistics settings
        </button>
        <button
          onClick={() => onTabChange('integrations-audit')}
          className={`w-full min-h-10 px-3 flex items-center gap-3 rounded-lg transition-colors text-left ${
            activeTab === 'integrations-audit'
              ? 'bg-secondary text-secondary-foreground font-semibold'
              : 'text-muted-foreground hover:bg-muted/50'
          }`}
        >
          <Icon icon="lucide:layers" className="w-4 h-4" />
          Integrations &amp; audit
        </button>
        <button
          onClick={() => onTabChange('roles-permissions')}
          className={`w-full min-h-11 px-3 flex items-center gap-3 rounded-lg transition-colors text-left ${
            activeTab === 'roles-permissions'
              ? 'bg-secondary text-secondary-foreground font-semibold'
              : 'text-muted-foreground hover:bg-muted/50'
          }`}
        >
          <Icon icon="lucide:shield" className="w-4 h-4" />
          Roles &amp; permissions
        </button>
      </nav>
      <div className="mt-auto rounded-xl bg-accent p-4 text-accent-foreground">
        <p className="text-xs font-semibold tracking-wider">IDENTITY MODEL</p>
        <p className="mt-1 text-sm font-heading font-bold">CADNA MART Admin</p>
        <p className="mt-1 text-xs opacity-90">Shared authorization architecture</p>
      </div>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({ onOpenAudit, onOpenRoleChange }) => {
  return (
    <header className="flex flex-col md:flex-row justify-between items-start gap-4">
      <div>
        <p className="text-sm text-muted-foreground">Administration / Authorization</p>
        <h1 className="mt-1 text-2xl font-heading font-bold text-foreground">Roles &amp; Permissions</h1>
        <p className="mt-2 text-sm text-muted-foreground max-w-3xl">
          Logistics permissions extend the existing CADNA MART administrator identity—not a separate authentication system.
        </p>
      </div>
      <div className="flex gap-2 shrink-0 w-full md:w-auto">
        <button
          onClick={onOpenAudit}
          className="flex-1 md:flex-none min-h-11 rounded-lg border border-border bg-card hover:bg-muted/30 px-4 text-sm font-semibold text-foreground transition-colors flex items-center justify-center gap-2"
        >
          <Icon icon="lucide:history" className="w-4 h-4" />
          View role audit
        </button>
        <button
          onClick={onOpenRoleChange}
          className="flex-1 md:flex-none min-h-11 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground px-4 text-sm font-semibold transition-colors flex items-center justify-center gap-2"
        >
          <Icon icon="lucide:user-plus" className="w-4 h-4" />
          Request role change
        </button>
      </div>
    </header>
  );
};

const RoleStatCard: React.FC<RoleStatCardProps> = ({ role, isSelected, onSelect }) => {
  return (
    <button
      onClick={onSelect}
      className={`w-full text-left rounded-xl border p-4 transition-all duration-200 cursor-pointer ${
        isSelected
          ? 'border-primary bg-secondary text-secondary-foreground ring-2 ring-primary/20'
          : 'border-border bg-card hover:border-muted-foreground/30 text-foreground'
      }`}
    >
      <div className="flex justify-between items-start">
        <p className="text-xs text-muted-foreground font-medium">{role.name}</p>
        {isSelected && (
          <span className="text-primary text-xs font-semibold flex items-center gap-1">
            Active Filter <Icon icon="lucide:check" className="w-3 h-3" />
          </span>
        )}
      </div>
      <p className="mt-2 text-2xl font-heading font-bold">{role.count}</p>
      <p className="mt-1 text-xs text-muted-foreground">{role.accessType}</p>
    </button>
  );
};

const RoleStatsGrid: React.FC<RoleStatsGridProps> = ({ roles, selectedRoleFilter, onSelectRoleFilter }) => {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 mt-7">
      {roles.map((role) => (
        <RoleStatCard
          key={role.id}
          role={role}
          isSelected={selectedRoleFilter === role.key}
          onSelect={() => onSelectRoleFilter(selectedRoleFilter === role.key ? null : role.key)}
        />
      ))}
    </section>
  );
};

const PermissionMatrix: React.FC<PermissionMatrixProps> = ({
  filterQuery,
  onFilterQueryChange,
  isFilterOpen,
  onToggleFilter,
  onExport,
  matrixData,
  visibleColumns,
  onToggleColumn,
}) => {
  const getCellClass = (val: string) => {
    const lower = val.toLowerCase();
    if (lower === 'no') return 'text-muted-foreground';
    if (lower.includes('allow') || lower.includes('full')) return 'text-tertiary font-semibold';
    if (lower.includes('approve') || lower.includes('draft')) return 'text-primary font-semibold';
    return 'text-muted-foreground font-medium';
  };

  return (
    <section className="mt-6 rounded-xl border border-border bg-card overflow-hidden">
      <div className="p-5 border-b border-border flex flex-col md:flex-row justify-between gap-4">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Logistics permission matrix</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Inherited CADNA MART identity controls apply before these role permissions. Changes require a reason and approver.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Icon icon="lucide:search" className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              type="text"
              placeholder="Search permissions..."
              value={filterQuery}
              onChange={(e) => onFilterQueryChange(e.target.value)}
              className="h-10 pl-9 pr-4 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary w-64"
            />
          </div>
          <div className="relative">
            <button
              onClick={onToggleFilter}
              className="h-10 rounded-lg border border-border px-3 text-sm font-semibold flex items-center gap-2 hover:bg-muted/30 text-foreground"
            >
              <Icon icon="lucide:filter" className="w-4 h-4" />
              Filter columns
            </button>
            {isFilterOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-xl border border-border bg-card shadow-lg z-20 p-3">
                <p className="text-xs font-semibold text-muted-foreground mb-2 px-2">Toggle Columns</p>
                <div className="space-y-1">
                  {Object.keys(visibleColumns).map((col) => (
                    <label
                      key={col}
                      className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-muted/50 text-sm cursor-pointer text-foreground"
                    >
                      <Input
                        type="checkbox"
                        checked={visibleColumns[col]}
                        onChange={() => onToggleColumn(col)}
                        className="rounded border-border text-primary focus:ring-primary"
                      />
                      <span className="capitalize">{col}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>
          <button
            onClick={onExport}
            className="h-10 rounded-lg border border-border px-3 text-sm font-semibold flex items-center gap-2 hover:bg-muted/30 text-foreground"
          >
            <Icon icon="lucide:download" className="w-4 h-4" />
            Export matrix
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[800px]">
          {/* Header Row */}
          <div className="grid grid-cols-7 bg-muted px-5 py-3 text-xs font-semibold text-muted-foreground border-b border-border">
            <span>PERMISSION</span>
            {visibleColumns.manager && <span>MANAGER</span>}
            {visibleColumns.dispatch && <span>DISPATCH</span>}
            {visibleColumns.route && <span>ROUTE</span>}
            {visibleColumns.fleet && <span>FLEET</span>}
            {visibleColumns.pickup && <span>PICKUP</span>}
            {visibleColumns.analyst && <span>ANALYST</span>}
          </div>

          {/* Body Rows */}
          <div className="divide-y divide-border text-sm">
            {matrixData.length > 0 ? (
              matrixData.map((row, idx) => (
                <div key={idx} className="grid grid-cols-7 px-5 py-4 hover:bg-muted/20 transition-colors">
                  <span className="font-semibold text-foreground">{row.permission}</span>
                  {visibleColumns.manager && <span className={getCellClass(row.manager)}>{row.manager}</span>}
                  {visibleColumns.dispatch && <span className={getCellClass(row.dispatch)}>{row.dispatch}</span>}
                  {visibleColumns.route && <span className={getCellClass(row.route)}>{row.route}</span>}
                  {visibleColumns.fleet && <span className={getCellClass(row.fleet)}>{row.fleet}</span>}
                  {visibleColumns.pickup && <span className={getCellClass(row.pickup)}>{row.pickup}</span>}
                  {visibleColumns.analyst && <span className={getCellClass(row.analyst)}>{row.analyst}</span>}
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-muted-foreground">
                No permissions match your search query.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const InfoCards: React.FC<{ latestAudit: AuditLog }> = ({ latestAudit }) => {
  return (
    <section className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
      <div className="rounded-xl bg-accent p-5 text-accent-foreground">
        <h2 className="text-lg font-heading font-semibold flex items-center gap-2">
          <Icon icon="lucide:alert-triangle" className="w-5 h-5 text-primary" />
          Sensitive change confirmation
        </h2>
        <p className="mt-2 text-sm opacity-90 leading-relaxed">
          Granting approval, pricing, or settings access requires a documented business reason, an administrator confirmation dialog, and audit retention. No role change is applied from this prototype view.
        </p>
      </div>
      <div className="rounded-xl border border-border bg-card p-5 text-foreground">
        <h2 className="text-lg font-heading font-semibold flex items-center gap-2">
          <Icon icon="lucide:shield-alert" className="w-5 h-5 text-primary" />
          Latest access audit
        </h2>
        <div className="mt-2 text-sm">
          <span className="font-mono font-semibold bg-muted px-1.5 py-0.5 rounded text-xs mr-2">
            {latestAudit.id}
          </span>
          · {latestAudit.actor} requested {latestAudit.action.replace('Requested ', '')} for {latestAudit.target}; review is pending approval.
        </div>
      </div>
    </section>
  );
};

// --- MAIN COMPONENT ---

const RolesPermissions: React.FC = () => {
  // State variables
  const [activeTab, setActiveTab] = useState<string>('roles-permissions');
  const [isRoleChangeModalOpen, setIsRoleChangeModalOpen] = useState<boolean>(false);
  const [isAuditModalOpen, setIsAuditModalOpen] = useState<boolean>(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState<boolean>(false);
  const [matrixFilterQuery, setMatrixFilterQuery] = useState<string>('');
  const [selectedRoleFilter, setSelectedRoleFilter] = useState<string | null>(null);

  // Form states for Request Role Change
  const [requestUser, setRequestUser] = useState('');
  const [requestRole, setRequestRole] = useState('manager');
  const [requestReason, setRequestReason] = useState('');
  const [requestApprover, setRequestApprover] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Audit Logs State
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);

  // Column visibility state
  const [visibleColumns, setVisibleColumns] = useState<{ [key: string]: boolean }>({
    manager: true,
    dispatch: true,
    route: true,
    fleet: true,
    pickup: true,
    analyst: true,
  });

  // Toast notification state
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // Handlers
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    showToast(`Navigated to ${tab.replace('-', ' ')}`, 'success');
  };

  const handleOpenRoleChange = () => {
    setIsRoleChangeModalOpen(true);
  };

  const handleOpenAudit = () => {
    setIsAuditModalOpen(true);
  };

  const handleToggleFilter = () => {
    setIsFilterModalOpen(!isFilterModalOpen);
  };

  const handleToggleColumn = (column: string) => {
    setVisibleColumns((prev) => ({
      ...prev,
      [column]: !prev[column],
    }));
  };

  const handleExportMatrix = () => {
    showToast('Exporting permission matrix as CSV...', 'success');
    setTimeout(() => {
      const headers = ['Permission', ...Object.keys(visibleColumns).filter(k => visibleColumns[k])];
      const rows = filteredMatrix.map(row => [
        row.permission,
        ...(visibleColumns.manager ? [row.manager] : []),
        ...(visibleColumns.dispatch ? [row.dispatch] : []),
        ...(visibleColumns.route ? [row.route] : []),
        ...(visibleColumns.fleet ? [row.fleet] : []),
        ...(visibleColumns.pickup ? [row.pickup] : []),
        ...(visibleColumns.analyst ? [row.analyst] : []),
      ]);
      const csvContent = "data:text/csv;charset=utf-8," 
        + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", "logistics_permission_matrix.csv");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }, 1000);
  };

  const handleRoleChangeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requestUser || !requestReason || !requestApprover) {
      showToast('Please fill in all fields', 'error');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const newAudit: AuditLog = {
        id: `AUD-LAG-${Math.floor(10000 + Math.random() * 90000)}`,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
        actor: requestApprover,
        action: `Requested ${requestRole.charAt(0).toUpperCase() + requestRole.slice(1)} access`,
        target: requestUser,
        reason: requestReason,
        status: 'Pending',
      };

      setAuditLogs([newAudit, ...auditLogs]);
      setIsSubmitting(false);
      setIsRoleChangeModalOpen(false);
      showToast('Role change request submitted successfully!', 'success');
      // Reset form
      setRequestUser('');
      setRequestReason('');
      setRequestApprover('');
    }, 1200);
  };

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Filter matrix data based on search query and selected role filter
  const filteredMatrix = INITIAL_MATRIX.filter((row) => {
    const matchesSearch = row.permission.toLowerCase().includes(matrixFilterQuery.toLowerCase());
    if (!matchesSearch) return false;

    if (selectedRoleFilter) {
      const val = row[selectedRoleFilter as keyof PermissionRow];
      return val && val.toLowerCase() !== 'no';
    }
    return true;
  });

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative text-foreground">
      {/* CSS Variables Injection to match original styling */}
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
          --font-sans: Inter,sans-serif;
          --font-heading: Inter,sans-serif;
          --font-mono: JetBrains Mono, monospace;
        }
        .text-tertiary { color: #16A34A; }
      `}} />

      {/* Toast Notification */}
      {toast && (
        <NotificationRegion className="fixed bottom-5 right-5 z-50 flex items-center gap-3 bg-card border border-border shadow-theme p-4 rounded-xl animate-bounce">
          <div className={`p-2 rounded-lg ${toast.type === 'success' ? 'bg-tertiary/10 text-tertiary' : 'bg-destructive/10 text-destructive'}`}>
            <Icon icon={toast.type === 'success' ? 'lucide:check-circle' : 'lucide:alert-circle'} className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-semibold">{toast.message}</p>
          </div>
        </NotificationRegion>
      )}

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar activeTab={activeTab} onTabChange={handleTabChange} />

        {/* Main Content */}
        <main className="flex-1 p-7 max-w-[1650px] overflow-x-hidden">
          {activeTab === 'roles-permissions' ? (
            <>
              {/* Header */}
              <Header onOpenAudit={handleOpenAudit} onOpenRoleChange={handleOpenRoleChange} />

              {/* Role Stats Grid */}
              <div className="mt-4 flex justify-between items-center">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Select a role to filter permissions matrix
                </p>
                {selectedRoleFilter && (
                  <button
                    onClick={() => setSelectedRoleFilter(null)}
                    className="text-xs text-primary font-semibold flex items-center gap-1 hover:underline"
                  >
                    Clear Filter <Icon icon="lucide:x" className="w-3 h-3" />
                  </button>
                )}
              </div>
              <RoleStatsGrid
                roles={INITIAL_ROLES}
                selectedRoleFilter={selectedRoleFilter}
                onSelectRoleFilter={setSelectedRoleFilter}
              />

              {/* Permission Matrix */}
              <PermissionMatrix
                filterQuery={matrixFilterQuery}
                onFilterQueryChange={setMatrixFilterQuery}
                isFilterOpen={isFilterModalOpen}
                onToggleFilter={handleToggleFilter}
                onExport={handleExportMatrix}
                matrixData={filteredMatrix}
                visibleColumns={visibleColumns}
                onToggleColumn={handleToggleColumn}
              />

              {/* Info Cards */}
              <InfoCards latestAudit={auditLogs[0]} />
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-[60vh] text-center">
              <div className="p-4 bg-secondary rounded-full text-primary mb-4">
                <Icon icon="lucide:construction" className="w-12 h-12" />
              </div>
              <h2 className="text-xl font-heading font-bold">Under Construction</h2>
              <p className="text-muted-foreground mt-2 max-w-md">
                The "{activeTab.replace('-', ' ')}" section is currently being integrated with the CADNA MART core identity provider.
              </p>
              <button
                onClick={() => handleTabChange('roles-permissions')}
                className="mt-6 min-h-10 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-semibold hover:bg-primary/90 transition-colors"
              >
                Back to Roles &amp; Permissions
              </button>
            </div>
          )}
        </main>
      </div>

      {/* --- MODALS --- */}

      {/* Request Role Change Modal */}
      {isRoleChangeModalOpen && (
        <Modal onClose={() => setIsRoleChangeModalOpen(false)} label="Request Role Change">
          <div className="bg-card rounded-2xl border border-border w-full max-w-lg overflow-hidden shadow-theme animate-in fade-in zoom-in-95 duration-150">
            <div className="p-6 border-b border-border flex justify-between items-center">
              <h3 className="text-lg font-heading font-bold text-foreground">Request Role Change</h3>
              <button
                onClick={() => setIsRoleChangeModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground transition-colors"
              >
                <Icon icon="lucide:x" className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleRoleChangeSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-1.5">Target User Name</label>
                <Input
                  type="text"
                  required
                  placeholder="e.g. Kelechi Obi"
                  value={requestUser}
                  onChange={(e) => setRequestUser(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-1.5">Requested Role</label>
                <Select
                  value={requestRole}
                  onChange={(e) => setRequestRole(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                >
                  {INITIAL_ROLES.map((r) => (
                    <option key={r.id} value={r.key}>
                      {r.name}
                    </option>
                  ))}
                </Select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-1.5">Business Reason</label>
                <Textarea
                  required
                  rows={3}
                  placeholder="Provide a detailed justification for this access change..."
                  value={requestReason}
                  onChange={(e) => setRequestReason(e.target.value)}
                  className="w-full p-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-1.5">Approving Administrator</label>
                <Input
                  type="text"
                  required
                  placeholder="e.g. Ada Okafor"
                  value={requestApprover}
                  onChange={(e) => setRequestApprover(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
              <div className="pt-4 border-t border-border flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsRoleChangeModalOpen(false)}
                  className="h-11 px-4 rounded-lg border border-border text-sm font-semibold hover:bg-muted/50 text-foreground"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="h-11 px-5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    'Submit Request'
                  )}
                </button>
              </div>
            </form>
          </div>
        </Modal>
      )}

      {/* View Role Audit Modal */}
      {isAuditModalOpen && (
        <Modal onClose={() => setIsAuditModalOpen(false)} label="Role Audit Logs">
          <div className="bg-card rounded-2xl border border-border w-full max-w-4xl overflow-hidden shadow-theme animate-in fade-in zoom-in-95 duration-150">
            <div className="p-6 border-b border-border flex justify-between items-center">
              <div>
                <h3 className="text-lg font-heading font-bold text-foreground">Role Audit Logs</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Historical record of all authorization changes and requests.
                </p>
              </div>
              <button
                onClick={() => setIsAuditModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground transition-colors"
              >
                <Icon icon="lucide:x" className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-x-auto max-h-[60vh]">
              <Table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border text-xs font-semibold text-muted-foreground uppercase">
                    <th className="pb-3">Audit ID</th>
                    <th className="pb-3">Timestamp</th>
                    <th className="pb-3">Actor</th>
                    <th className="pb-3">Action</th>
                    <th className="pb-3">Target</th>
                    <th className="pb-3">Reason</th>
                    <th className="pb-3">Status</th>
                  </tr>
                </thead>
                <tbody className="text-sm divide-y divide-border">
                  {auditLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-muted/20">
                      <td className="py-3.5 font-mono text-xs font-semibold text-foreground">{log.id}</td>
                      <td className="py-3.5 text-muted-foreground">{log.timestamp}</td>
                      <td className="py-3.5 font-medium text-foreground">{log.actor}</td>
                      <td className="py-3.5 text-foreground">{log.action}</td>
                      <td className="py-3.5 text-foreground">{log.target}</td>
                      <td className="py-3.5 text-muted-foreground max-w-xs truncate" title={log.reason}>
                        {log.reason}
                      </td>
                      <td className="py-3.5">
                        <Badge
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
                            log.status === 'Approved'
                              ? 'bg-tertiary/10 text-tertiary'
                              : log.status === 'Pending'
                              ? 'bg-amber-500/10 text-amber-600'
                              : 'bg-destructive/10 text-destructive'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              log.status === 'Approved'
                                ? 'bg-tertiary'
                                : log.status === 'Pending'
                                ? 'bg-amber-500'
                                : 'bg-destructive'
                            }`}
                          />
                          {log.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
            <div className="p-6 border-t border-border flex justify-end">
              <button
                onClick={() => setIsAuditModalOpen(false)}
                className="h-11 px-5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
              >
                Close Audit Log
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default RolesPermissions;