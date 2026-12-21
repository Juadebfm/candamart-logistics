import { NotificationRegion, Modal } from '../components/ui';
import { Input, Textarea, Select, Badge } from '../components/ui';
import React, { useState, useEffect, useRef } from 'react';
import { Icon } from '@iconify/react';

// ==========================================
// TYPES & INTERFACES
// ==========================================

export interface Integration {
  id: number;
  name: string;
  description: string;
  token: string;
  status: 'Connected' | 'Attention needed';
  type: 'routing' | 'telemetry' | 'sync';
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actor: string;
  domain: string;
  change: string;
  state: 'Pending approval' | 'Approved' | 'Released';
}

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

interface HeaderProps {
  onAddIntegration: () => void;
}

interface IntegrationRowProps {
  integration: Integration;
  onManage: (integration: Integration) => void;
}

interface IntegrationsSectionProps {
  integrations: Integration[];
  onManage: (integration: Integration) => void;
  onCheckHealth: () => void;
  isCheckingHealth: boolean;
}

interface AuditLogRowProps {
  log: AuditLog;
}

interface AuditLogSectionProps {
  logs: AuditLog[];
  domainFilter: string;
  onDomainFilterChange: (domain: string) => void;
  timeFilter: string;
  onTimeFilterChange: (time: string) => void;
  onExport: () => void;
  isExporting: boolean;
}

// ==========================================
// HELPER SUB-COMPONENTS
// ==========================================

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const navItems = [
    { name: 'Logistics settings', icon: 'lucide:settings' },
    { name: 'Notification preferences', icon: 'lucide:mail' },
    { name: 'Integrations & audit', icon: 'lucide:layers' },
    { name: 'Roles & permissions', icon: 'lucide:shield' },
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
      <nav className="space-y-1 text-sm">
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
              <Icon icon={item.icon} className="w-4 h-4" />
              {item.name}
            </button>
          );
        })}
      </nav>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({ onAddIntegration }) => {
  return (
    <header className="flex justify-between items-start">
      <div>
        <p className="text-sm text-muted-foreground">Configuration / Integrations &amp; audit</p>
        <h1 className="mt-1 text-2xl font-heading font-bold text-foreground">Integrations &amp; Audit Logs</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Managed logistics connections and immutable administrator activity for sensitive operational changes.
        </p>
      </div>
      <button
        onClick={onAddIntegration}
        className="min-h-11 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2"
      >
        <Icon icon="lucide:plus" className="w-4 h-4" />
        Add integration
      </button>
    </header>
  );
};

const IntegrationRow: React.FC<IntegrationRowProps> = ({ integration, onManage }) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'routing':
        return <Icon icon="lucide:map" className="w-5 h-5" />;
      case 'telemetry':
        return <Icon icon="lucide:smartphone" className="w-5 h-5" />;
      case 'sync':
        return <Icon icon="lucide:refresh-cw" className="w-5 h-5" />;
      default:
        return <Icon icon="lucide:layers" className="w-5 h-5" />;
    }
  };

  const getIconBg = (status: string) => {
    return status === 'Connected' ? 'bg-secondary text-primary' : 'bg-accent text-destructive';
  };

  return (
    <div className="p-5 grid grid-cols-5 items-center text-sm hover:bg-muted/20 transition-colors">
      <div className="col-span-2 flex gap-3">
        <div className={`h-10 w-10 rounded-lg flex items-center justify-center shrink-0 ${getIconBg(integration.status)}`}>
          {getIcon(integration.type)}
        </div>
        <div>
          <p className="font-semibold text-foreground">{integration.name}</p>
          <p className="text-xs text-muted-foreground mt-1">{integration.description}</p>
        </div>
      </div>
      <span className="font-mono text-muted-foreground">{integration.token}</span>
      <span className={`font-semibold ${integration.status === 'Connected' ? 'text-tertiary' : 'text-destructive'}`}>
        {integration.status}
      </span>
      <button
        onClick={() => onManage(integration)}
        className="justify-self-end h-10 rounded-lg border border-border px-3 font-semibold hover:bg-muted/50 transition-colors text-foreground"
      >
        {integration.status === 'Connected' ? 'Manage' : 'Review'}
      </button>
    </div>
  );
};

const IntegrationsSection: React.FC<IntegrationsSectionProps> = ({
  integrations,
  onManage,
  onCheckHealth,
  isCheckingHealth,
}) => {
  return (
    <section className="mt-7 rounded-xl border border-border bg-card overflow-hidden">
      <div className="p-5 border-b border-border flex justify-between items-center">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Logistics integrations</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Credentials are masked. Rotation and activation require authorized approval.
          </p>
        </div>
        <button
          onClick={onCheckHealth}
          disabled={isCheckingHealth}
          className="h-10 rounded-lg border border-border px-3 text-sm font-semibold hover:bg-muted/50 transition-colors flex items-center gap-2 text-foreground disabled:opacity-50"
        >
          {isCheckingHealth ? (
            <>
              <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
              Checking...
            </>
          ) : (
            <>
              <Icon icon="lucide:activity" className="w-4 h-4" />
              Connection health
            </>
          )}
        </button>
      </div>
      <div className="divide-y divide-border">
        {integrations.map((integration) => (
          <IntegrationRow key={integration.id} integration={integration} onManage={onManage} />
        ))}
      </div>
    </section>
  );
};

const AuditLogRow: React.FC<AuditLogRowProps> = ({ log }) => {
  const getStateColor = (state: string) => {
    switch (state) {
      case 'Pending approval':
        return 'text-primary';
      case 'Approved':
      case 'Released':
        return 'text-tertiary';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className="grid grid-cols-5 px-5 py-4 items-center hover:bg-muted/20 transition-colors">
      <div>
        <p className="font-mono font-semibold text-foreground">{log.id}</p>
        <p className="text-xs text-muted-foreground mt-1">{log.timestamp}</p>
      </div>
      <span className="text-foreground">{log.actor}</span>
      <span className="text-foreground">{log.domain}</span>
      <span className="text-foreground pr-4">{log.change}</span>
      <span className={`font-semibold ${getStateColor(log.state)}`}>{log.state}</span>
    </div>
  );
};

const AuditLogSection: React.FC<AuditLogSectionProps> = ({
  logs,
  domainFilter,
  onDomainFilterChange,
  timeFilter,
  onTimeFilterChange,
  onExport,
  isExporting,
}) => {
  const [isDomainOpen, setIsDomainOpen] = useState(false);
  const [isTimeOpen, setIsTimeOpen] = useState(false);

  const domainDropdownRef = useRef<HTMLDivElement>(null);
  const timeDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (domainDropdownRef.current && !domainDropdownRef.current.contains(event.target as Node)) {
        setIsDomainOpen(false);
      }
      if (timeDropdownRef.current && !timeDropdownRef.current.contains(event.target as Node)) {
        setIsTimeOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const domains = ['All domains', 'Vehicle capacity rules', 'Driver telemetry', 'Notification policy'];
  const times = ['Last 7 days', 'Last 30 days', 'All time'];

  return (
    <section className="mt-6 rounded-xl border border-border bg-card overflow-hidden">
      <div className="p-5 border-b border-border flex justify-between items-center">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Audit log</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Illustrative immutable record of settings, access and integration changes.
          </p>
        </div>
        <div className="flex gap-2 relative">
          {/* Domain Filter Dropdown */}
          <div className="relative" ref={domainDropdownRef}>
            <button
              onClick={() => setIsDomainOpen(!isDomainOpen)}
              className="h-10 rounded-lg border border-border px-3 text-sm font-semibold hover:bg-muted/50 transition-colors flex items-center gap-2 text-foreground"
            >
              <span>{domainFilter}</span>
              <Icon icon="lucide:chevron-down" className="w-4 h-4" />
            </button>
            {isDomainOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-lg border border-border bg-card shadow-lg z-10 py-1">
                {domains.map((domain) => (
                  <button
                    key={domain}
                    onClick={() => {
                      onDomainFilterChange(domain);
                      setIsDomainOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-muted/50 transition-colors ${
                      domainFilter === domain ? 'font-semibold text-primary' : 'text-foreground'
                    }`}
                  >
                    {domain}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Time Filter Dropdown */}
          <div className="relative" ref={timeDropdownRef}>
            <button
              onClick={() => setIsTimeOpen(!isTimeOpen)}
              className="h-10 rounded-lg border border-border px-3 text-sm font-semibold hover:bg-muted/50 transition-colors flex items-center gap-2 text-foreground"
            >
              <span>{timeFilter}</span>
              <Icon icon="lucide:chevron-down" className="w-4 h-4" />
            </button>
            {isTimeOpen && (
              <div className="absolute right-0 mt-2 w-44 rounded-lg border border-border bg-card shadow-lg z-10 py-1">
                {times.map((time) => (
                  <button
                    key={time}
                    onClick={() => {
                      onTimeFilterChange(time);
                      setIsTimeOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-muted/50 transition-colors ${
                      timeFilter === time ? 'font-semibold text-primary' : 'text-foreground'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Export Button */}
          <button
            onClick={onExport}
            disabled={isExporting}
            className="h-10 rounded-lg border border-border px-3 text-sm font-semibold hover:bg-muted/50 transition-colors flex items-center gap-2 text-foreground disabled:opacity-50"
          >
            {isExporting ? (
              <>
                <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
                Exporting...
              </>
            ) : (
              <>
                <Icon icon="lucide:download" className="w-4 h-4" />
                Export
              </>
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-5 bg-muted px-5 py-3 text-xs font-semibold text-muted-foreground">
        <span>TIME / REFERENCE</span>
        <span>ACTOR</span>
        <span>DOMAIN</span>
        <span>CHANGE</span>
        <span>REVIEW STATE</span>
      </div>

      <div className="divide-y divide-border text-sm">
        {logs.length > 0 ? (
          logs.map((log) => <AuditLogRow key={log.id} log={log} />)
        ) : (
          <div className="p-8 text-center text-muted-foreground">No audit logs found matching the filters.</div>
        )}
      </div>
    </section>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const IntegrationsAuditLogs: React.FC = () => {
  // State Variables
  const [activeTab, setActiveTab] = useState<string>('Integrations & audit');
  const [integrations, setIntegrations] = useState<Integration[]>([
    {
      id: 1,
      name: 'Lagos routing & geocoding provider',
      description: 'Road estimates, route constraints and zone lookup',
      token: 'key_••••••••72F9',
      status: 'Connected',
      type: 'routing',
    },
    {
      id: 2,
      name: 'Driver telemetry gateway',
      description: 'Last-known device updates and dispatch status events',
      token: 'token_••••••••9B18',
      status: 'Connected',
      type: 'telemetry',
    },
    {
      id: 3,
      name: 'Seller order sync',
      description: 'Eligible orders, return requests and seller readiness',
      token: 'secret_••••••••1C44',
      status: 'Attention needed',
      type: 'sync',
    },
  ]);

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([
    {
      id: 'AUD-LAG-78192',
      timestamp: '18 Nov · 11:45 WAT',
      actor: 'Ada Okafor',
      domain: 'Vehicle capacity rules',
      change: 'Drafted zero-payload tolerance update',
      state: 'Pending approval',
    },
    {
      id: 'AUD-LAG-78180',
      timestamp: '18 Nov · 10:18 WAT',
      actor: 'Chidi Musa',
      domain: 'Driver telemetry',
      change: 'Rotated access token',
      state: 'Approved',
    },
    {
      id: 'AUD-LAG-78144',
      timestamp: '17 Nov · 16:07 WAT',
      actor: 'Amaka Bello',
      domain: 'Notification policy',
      change: 'Adjusted stale-location escalation from 20 to 15 minutes',
      state: 'Released',
    },
  ]);

  const [domainFilter, setDomainFilter] = useState<string>('All domains');
  const [timeFilter, setTimeFilter] = useState<string>('Last 7 days');
  const [isAddIntegrationModalOpen, setIsAddIntegrationModalOpen] = useState<boolean>(false);

  // Additional UI states
  const [isCheckingHealth, setIsCheckingHealth] = useState<boolean>(false);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [selectedIntegration, setSelectedIntegration] = useState<Integration | null>(null);
  const [isManageModalOpen, setIsManageModalOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'info' | 'warning' } | null>(null);

  // Form states for adding integration
  const [newIntName, setNewIntName] = useState('');
  const [newIntDesc, setNewIntDesc] = useState('');
  const [newIntType, setNewIntType] = useState<'routing' | 'telemetry' | 'sync'>('routing');

  // Toast auto-dismiss
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  // Event Handlers
  const handleTabChange = (tabName: string) => {
    setActiveTab(tabName);
    setToastMessage({ text: `Navigated to ${tabName}`, type: 'info' });
  };

  const handleAddIntegration = () => {
    setIsAddIntegrationModalOpen(true);
  };

  const handleCheckConnectionHealth = () => {
    setIsCheckingHealth(true);
    setTimeout(() => {
      setIsCheckingHealth(false);
      const attentionNeededCount = integrations.filter((i) => i.status === 'Attention needed').length;
      if (attentionNeededCount > 0) {
        setToastMessage({
          text: `Health check complete. ${attentionNeededCount} integration(s) require attention.`,
          type: 'warning',
        });
      } else {
        setToastMessage({
          text: 'All logistics integration endpoints are healthy and responding.',
          type: 'success',
        });
      }
    }, 1500);
  };

  const handleManageIntegration = (integration: Integration) => {
    setSelectedIntegration(integration);
    setIsManageModalOpen(true);
  };

  const handleDomainFilterChange = (domain: string) => {
    setDomainFilter(domain);
  };

  const handleTimeFilterChange = (time: string) => {
    setTimeFilter(time);
  };

  const handleExportLogs = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setToastMessage({
        text: 'Audit logs exported successfully as CSV.',
        type: 'success',
      });
    }, 1200);
  };

  const submitAddIntegration = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newIntName || !newIntDesc) {
      setToastMessage({ text: 'Please fill in all fields.', type: 'warning' });
      return;
    }

    const randomSuffix = Math.random().toString(36).substring(2, 6).toUpperCase();
    const prefix = newIntType === 'routing' ? 'key_' : newIntType === 'telemetry' ? 'token_' : 'secret_';

    const newIntegration: Integration = {
      id: Date.now(),
      name: newIntName,
      description: newIntDesc,
      token: `${prefix}••••••••${randomSuffix}`,
      status: 'Connected',
      type: newIntType,
    };

    setIntegrations([...integrations, newIntegration]);

    // Add to audit log
    const newLog: AuditLog = {
      id: `AUD-LAG-${Math.floor(10000 + Math.random() * 90000)}`,
      timestamp: 'Just now',
      actor: 'Current Admin',
      domain: newIntType === 'routing' ? 'Vehicle capacity rules' : newIntType === 'telemetry' ? 'Driver telemetry' : 'Notification policy',
      change: `Added integration: ${newIntName}`,
      state: 'Released',
    };
    setAuditLogs([newLog, ...auditLogs]);

    setIsAddIntegrationModalOpen(false);
    setNewIntName('');
    setNewIntDesc('');
    setNewIntType('routing');
    setToastMessage({ text: `Successfully added ${newIntName}`, type: 'success' });
  };

  const handleRotateToken = (id: number) => {
    setIntegrations(
      integrations.map((item) => {
        if (item.id === id) {
          const randomSuffix = Math.random().toString(36).substring(2, 6).toUpperCase();
          const prefix = item.type === 'routing' ? 'key_' : item.type === 'telemetry' ? 'token_' : 'secret_';
          return {
            ...item,
            token: `${prefix}••••••••${randomSuffix}`,
            status: 'Connected',
          };
        }
        return item;
      })
    );

    // Add to audit log
    const target = integrations.find((i) => i.id === id);
    if (target) {
      const newLog: AuditLog = {
        id: `AUD-LAG-${Math.floor(10000 + Math.random() * 90000)}`,
        timestamp: 'Just now',
        actor: 'Current Admin',
        domain: target.type === 'routing' ? 'Vehicle capacity rules' : target.type === 'telemetry' ? 'Driver telemetry' : 'Notification policy',
        change: `Rotated access token for ${target.name}`,
        state: 'Approved',
      };
      setAuditLogs([newLog, ...auditLogs]);
    }

    setIsManageModalOpen(false);
    setToastMessage({ text: 'Access token rotated and status updated to Connected.', type: 'success' });
  };

  // Filtered Audit Logs
  const filteredLogs = auditLogs.filter((log) => {
    if (domainFilter !== 'All domains' && log.domain !== domainFilter) {
      return false;
    }
    // Simple mock time filter logic
    if (timeFilter === 'Last 7 days') {
      return log.timestamp.includes('18 Nov') || log.timestamp.includes('17 Nov') || log.timestamp.includes('now');
    }
    return true;
  });

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative">
      {/* Toast Notification */}
      {toastMessage && (
        <NotificationRegion className="fixed bottom-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg bg-card border border-border animate-bounce">
          {toastMessage.type === 'success' && <Icon icon="lucide:check-circle" className="text-tertiary w-5 h-5" />}
          {toastMessage.type === 'warning' && <Icon icon="lucide:alert-triangle" className="text-destructive w-5 h-5" />}
          {toastMessage.type === 'info' && <Icon icon="lucide:info" className="text-primary w-5 h-5" />}
          <span className="text-sm font-medium text-foreground">{toastMessage.text}</span>
        </NotificationRegion>
      )}

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar activeTab={activeTab} onTabChange={handleTabChange} />

        {/* Main Content Area */}
        <main className="flex-1 p-7 max-w-[1550px]">
          {activeTab === 'Integrations & audit' ? (
            <>
              {/* Header */}
              <Header onAddIntegration={handleAddIntegration} />

              {/* Integrations Section */}
              <IntegrationsSection
                integrations={integrations}
                onManage={handleManageIntegration}
                onCheckHealth={handleCheckConnectionHealth}
                isCheckingHealth={isCheckingHealth}
              />

              {/* Audit Log Section */}
              <AuditLogSection
                logs={filteredLogs}
                domainFilter={domainFilter}
                onDomainFilterChange={handleDomainFilterChange}
                timeFilter={timeFilter}
                onTimeFilterChange={handleTimeFilterChange}
                onExport={handleExportLogs}
                isExporting={isExporting}
              />
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-[60vh] text-center">
              <Icon icon="lucide:construction" className="w-16 h-16 text-muted-foreground mb-4" />
              <h2 className="text-xl font-heading font-bold text-foreground">{activeTab}</h2>
              <p className="text-muted-foreground mt-2 max-w-md">
                This section is currently under construction. Please navigate back to "Integrations &amp; audit" to view active configurations.
              </p>
              <button
                onClick={() => handleTabChange('Integrations & audit')}
                className="mt-6 min-h-10 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-semibold hover:bg-primary/90 transition-colors"
              >
                Go to Integrations &amp; Audit
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Add Integration Modal */}
      {isAddIntegrationModalOpen && (
        <Modal onClose={() => setIsAddIntegrationModalOpen(false)} label="Add Logistics Integration">
          <div className="bg-card border border-border rounded-xl max-w-md w-full p-6 shadow-theme">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-heading font-bold text-foreground">Add Logistics Integration</h3>
              <button
                onClick={() => setIsAddIntegrationModalOpen(false)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Icon icon="lucide:x" className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={submitAddIntegration} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-1">Integration Name</label>
                <Input
                  type="text"
                  value={newIntName}
                  onChange={(e) => setNewIntName(e.target.value)}
                  placeholder="e.g. Lagos routing & geocoding provider"
                  className="w-full h-10 px-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-1">Description</label>
                <Textarea
                  value={newIntDesc}
                  onChange={(e) => setNewIntDesc(e.target.value)}
                  placeholder="e.g. Road estimates, route constraints and zone lookup"
                  className="w-full p-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary h-20 resize-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-1">Type</label>
                <Select
                  value={newIntType}
                  onChange={(e) => setNewIntType(e.target.value as 'routing' | 'telemetry' | 'sync')}
                  className="w-full h-10 px-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="routing">Routing & Geocoding</option>
                  <option value="telemetry">Driver Telemetry</option>
                  <option value="sync">Order Sync</option>
                </Select>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddIntegrationModalOpen(false)}
                  className="h-10 px-4 rounded-lg border border-border text-sm font-semibold hover:bg-muted/50 transition-colors text-foreground"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  Create Integration
                </button>
              </div>
            </form>
          </div>
        </Modal>
      )}

      {/* Manage / Review Integration Modal */}
      {isManageModalOpen && selectedIntegration && (
        <Modal onClose={() => setIsManageModalOpen(false)} label=" ">
          <div className="bg-card border border-border rounded-xl max-w-md w-full p-6 shadow-theme">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-heading font-bold text-foreground">
                {selectedIntegration.status === 'Connected' ? 'Manage Integration' : 'Review Integration'}
              </h3>
              <button
                onClick={() => setIsManageModalOpen(false)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Icon icon="lucide:x" className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Name</p>
                <p className="text-sm font-semibold text-foreground mt-1">{selectedIntegration.name}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Description</p>
                <p className="text-sm text-foreground mt-1">{selectedIntegration.description}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Current Token</p>
                <p className="text-sm font-mono text-foreground mt-1 bg-muted p-2 rounded border border-border">
                  {selectedIntegration.token}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Status</p>
                <Badge
                  className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full mt-1 ${
                    selectedIntegration.status === 'Connected'
                      ? 'bg-secondary text-primary'
                      : 'bg-accent text-destructive'
                  }`}
                >
                  {selectedIntegration.status}
                </Badge>
              </div>

              {selectedIntegration.status === 'Attention needed' && (
                <div className="p-3 bg-accent/30 border border-destructive/20 rounded-lg text-xs text-destructive flex gap-2">
                  <Icon icon="lucide:alert-triangle" className="w-4 h-4 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Action Required</p>
                    <p className="mt-0.5">
                      This integration's credentials have expired or been flagged. Please rotate the access token to restore connection.
                    </p>
                  </div>
                </div>
              )}

              <div className="flex justify-between items-center pt-4 border-t border-border">
                <button
                  onClick={() => handleRotateToken(selectedIntegration.id)}
                  className="h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2"
                >
                  <Icon icon="lucide:key" className="w-4 h-4" />
                  Rotate Token
                </button>
                <button
                  onClick={() => setIsManageModalOpen(false)}
                  className="h-10 px-4 rounded-lg border border-border text-sm font-semibold hover:bg-muted/50 transition-colors text-foreground"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default IntegrationsAuditLogs;