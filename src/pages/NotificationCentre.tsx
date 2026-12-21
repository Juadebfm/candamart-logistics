import { Modal } from '../components/ui';
import { Input } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';

// --- TYPES & INTERFACES ---

interface Notification {
  id: string;
  title: string;
  description: string;
  time: string;
  type: 'critical' | 'warning' | 'operational' | 'system';
  code?: string;
  category: string;
  isRead: boolean;
}

interface SidebarProps {
  activeTab: string;
  onTabClick: (tab: string) => void;
}

interface HeaderProps {
  onMarkAllRead: () => void;
  onOpenPreferences: () => void;
}

interface StatCardProps {
  title: string;
  value: number;
  subtext: string;
  bgColorClass: string;
  textColorClass: string;
}

interface StatsGridProps {
  criticalCount: number;
  unreadCount: number;
  operationalCount: number;
  systemCount: number;
}

interface NotificationFiltersProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
  onToggleDropdown: () => void;
  isDropdownOpen: boolean;
  selectedCategories: string[];
  onCategoryToggle: (category: string) => void;
}

interface NotificationItemProps {
  notification: Notification;
  onMarkRead: (id: string) => void;
}

interface PreferencesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// --- SUB-COMPONENTS ---

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabClick }) => {
  const navItems = [
    { name: 'Overview', icon: 'lucide:layout-dashboard' },
    { name: 'Notifications', icon: 'lucide:bell' },
    { name: 'Settings', icon: 'lucide:settings' },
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
      <nav className="space-y-1 text-sm flex-1">
        {navItems.map((item) => {
          const isActive = activeTab === item.name;
          return (
            <button
              key={item.name}
              onClick={() => onTabClick(item.name)}
              className={`w-full min-h-11 rounded-lg px-3 flex items-center gap-3 font-semibold transition-colors ${
                isActive
                  ? 'bg-secondary text-secondary-foreground'
                  : 'text-muted-foreground hover:bg-muted/50'
              }`}
            >
              <Icon icon={item.icon} className="text-lg" />
              {item.name}
            </button>
          );
        })}
      </nav>
      <div className="mt-auto rounded-xl bg-accent p-4">
        <p className="text-xs font-semibold text-accent-foreground">ADA OKAFOR</p>
        <p className="mt-1 text-sm font-heading font-bold text-accent-foreground">Logistics Manager</p>
        <p className="mt-1 text-xs text-accent-foreground/80">Lagos control room</p>
      </div>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({ onMarkAllRead, onOpenPreferences }) => {
  return (
    <header className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-7">
      <div>
        <p className="text-sm text-muted-foreground">Operations / Notifications</p>
        <h1 className="mt-1 text-2xl font-heading font-bold text-foreground">Notification Centre</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Prioritized alerts for pickup readiness, route execution, fleet risk and delivery outcomes.
        </p>
      </div>
      <div className="flex gap-2 shrink-0">
        <button
          onClick={onMarkAllRead}
          className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-muted/50 transition-colors text-foreground"
        >
          Mark all read
        </button>
        <button
          onClick={onOpenPreferences}
          className="min-h-11 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          Notification preferences
        </button>
      </div>
    </header>
  );
};

const StatCard: React.FC<StatCardProps> = ({ title, value, subtext, bgColorClass, textColorClass }) => {
  return (
    <div className={`rounded-xl p-5 transition-all ${bgColorClass} ${textColorClass}`}>
      <p className="text-xs font-semibold opacity-80 uppercase tracking-wider">{title}</p>
      <p className="mt-2 text-2xl font-heading font-bold">{value}</p>
      <p className="mt-1 text-xs opacity-90">{subtext}</p>
    </div>
  );
};

const StatsGrid: React.FC<StatsGridProps> = ({
  criticalCount,
  unreadCount,
  operationalCount,
  systemCount,
}) => {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        title="Critical Alerts"
        value={criticalCount}
        subtext="Need action within 30 minutes"
        bgColorClass="bg-destructive"
        textColorClass="text-destructive-foreground"
      />
      <StatCard
        title="Unread"
        value={unreadCount}
        subtext="7 assigned to you"
        bgColorClass="border border-border bg-card"
        textColorClass="text-foreground"
      />
      <StatCard
        title="Operational"
        value={operationalCount}
        subtext="Dispatch and route updates"
        bgColorClass="border border-border bg-card"
        textColorClass="text-foreground"
      />
      <StatCard
        title="System"
        value={systemCount}
        subtext="Configuration and sync notices"
        bgColorClass="bg-secondary"
        textColorClass="text-secondary-foreground"
      />
    </section>
  );
};

const NotificationFilters: React.FC<NotificationFiltersProps> = ({
  activeFilter,
  onFilterChange,
  onToggleDropdown,
  isDropdownOpen,
  selectedCategories,
  onCategoryToggle,
}) => {
  const filters = [
    { id: 'all', label: 'All notifications' },
    { id: 'unread', label: 'Unread' },
    { id: 'critical', label: 'Critical alerts' },
    { id: 'operational', label: 'Operational' },
    { id: 'system', label: 'System' },
  ];

  const categories = ['Fleet & dispatch', 'Route execution', 'Seller readiness', 'System update'];

  return (
    <div className="p-5 border-b border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative">
      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => onFilterChange(filter.id)}
            className={`h-10 rounded-lg px-4 text-sm font-semibold transition-colors ${
              activeFilter === filter.id
                ? 'bg-primary text-primary-foreground'
                : 'border border-border text-foreground hover:bg-muted/50'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>
      <div className="relative self-stretch sm:self-auto">
        <button
          onClick={onToggleDropdown}
          className="h-10 w-full sm:w-auto rounded-lg border border-border px-3 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-muted/50 transition-colors text-foreground"
        >
          <Icon icon="lucide:filter" className="text-lg" />
          Filter
        </button>

        {isDropdownOpen && (
          <div className="absolute right-0 mt-2 w-64 bg-card border border-border rounded-xl shadow-lg p-4 z-10">
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">
              Filter by Category
            </p>
            <div className="space-y-2">
              {categories.map((category) => (
                <label key={category} className="flex items-center gap-2 text-sm font-medium text-foreground cursor-pointer">
                  <Input
                    type="checkbox"
                    checked={selectedCategories.includes(category)}
                    onChange={() => onCategoryToggle(category)}
                    className="rounded border-border text-primary focus:ring-primary h-4 w-4"
                  />
                  {category}
                </label>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const NotificationItem: React.FC<NotificationItemProps> = ({ notification, onMarkRead }) => {
  const getIconAndBg = () => {
    switch (notification.type) {
      case 'critical':
        return {
          icon: 'lucide:circle-alert',
          bg: 'bg-destructive text-destructive-foreground',
        };
      case 'warning':
        return {
          icon: 'lucide:route',
          bg: 'bg-accent text-destructive',
        };
      case 'operational':
        return {
          icon: 'lucide:package-check',
          bg: 'bg-secondary text-primary',
        };
      case 'system':
        default:
        return {
          icon: 'lucide:circle-check',
          bg: 'bg-tertiary text-tertiary-foreground',
        };
    }
  };

  const { icon, bg } = getIconAndBg();

  return (
    <div
      className={`p-5 flex flex-col sm:flex-row gap-4 transition-colors ${
        !notification.isRead ? 'bg-accent/40' : 'bg-card'
      }`}
    >
      <div className={`h-10 w-10 rounded-lg shrink-0 flex items-center justify-center ${bg}`}>
        <Icon icon={icon} className="text-xl" />
      </div>
      <div className="flex-1">
        <div className="flex flex-col sm:flex-row justify-between gap-2">
          <div>
            <p className="font-semibold text-foreground">{notification.title}</p>
            <p className="mt-1 text-sm text-muted-foreground">{notification.description}</p>
          </div>
          <p className="text-xs text-muted-foreground whitespace-nowrap">{notification.time}</p>
        </div>
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          <span
            className={`rounded-full px-2 py-1 font-semibold ${
              notification.type === 'critical'
                ? 'bg-destructive text-destructive-foreground'
                : notification.type === 'warning'
                ? 'bg-accent text-accent-foreground'
                : 'bg-secondary text-secondary-foreground'
            }`}
          >
            {notification.type.charAt(0).toUpperCase() + notification.type.slice(1)}
          </span>
          {notification.code && (
            <span className="rounded-full bg-muted px-2 py-1 font-mono text-muted-foreground border border-border">
              {notification.code}
            </span>
          )}
          <span className="rounded-full bg-muted px-2 py-1 text-muted-foreground border border-border">
            {notification.category}
          </span>
        </div>
      </div>
      <div className="flex items-center shrink-0 self-end sm:self-center">
        {!notification.isRead ? (
          <button
            onClick={() => onMarkRead(notification.id)}
            className="h-10 px-3 rounded-lg border border-border bg-card text-sm font-semibold hover:bg-muted/50 transition-colors text-foreground"
          >
            Mark read
          </button>
        ) : (
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Icon icon="lucide:check" /> Read
          </span>
        )}
      </div>
    </div>
  );
};

const PreferencesModal: React.FC<PreferencesModalProps> = ({ isOpen, onClose }) => {
  const [channels, setChannels] = useState({
    email: true,
    sms: false,
    push: true,
  });

  const [categories, setCategories] = useState({
    critical: true,
    operational: true,
    system: false,
  });

  const [isSaving, setIsSaving] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      onClose();
    }, 1000);
  };

  return (
    <Modal onClose={onClose} label="Notification Preferences">
      <div className="bg-card border border-border rounded-xl max-w-md w-full p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-150">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-heading font-bold text-foreground">Notification Preferences</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <Icon icon="lucide:x" className="text-xl" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Channels */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3">Delivery Channels</h4>
            <div className="space-y-3">
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-sm text-muted-foreground">Email Notifications</span>
                <Input
                  type="checkbox"
                  checked={channels.email}
                  onChange={(e) => setChannels({ ...channels, email: e.target.checked })}
                  className="rounded border-border text-primary focus:ring-primary h-4 w-4"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-sm text-muted-foreground">SMS Alerts</span>
                <Input
                  type="checkbox"
                  checked={channels.sms}
                  onChange={(e) => setChannels({ ...channels, sms: e.target.checked })}
                  className="rounded border-border text-primary focus:ring-primary h-4 w-4"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-sm text-muted-foreground">Push Notifications</span>
                <Input
                  type="checkbox"
                  checked={channels.push}
                  onChange={(e) => setChannels({ ...channels, push: e.target.checked })}
                  className="rounded border-border text-primary focus:ring-primary h-4 w-4"
                />
              </label>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3">Alert Categories</h4>
            <div className="space-y-3">
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-sm text-muted-foreground">Critical Alerts</span>
                <Input
                  type="checkbox"
                  checked={categories.critical}
                  onChange={(e) => setCategories({ ...categories, critical: e.target.checked })}
                  className="rounded border-border text-primary focus:ring-primary h-4 w-4"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-sm text-muted-foreground">Operational Updates</span>
                <Input
                  type="checkbox"
                  checked={categories.operational}
                  onChange={(e) => setCategories({ ...categories, operational: e.target.checked })}
                  className="rounded border-border text-primary focus:ring-primary h-4 w-4"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-sm text-muted-foreground">System Notices</span>
                <Input
                  type="checkbox"
                  checked={categories.system}
                  onChange={(e) => setCategories({ ...categories, system: e.target.checked })}
                  className="rounded border-border text-primary focus:ring-primary h-4 w-4"
                />
              </label>
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-end gap-3">
          <button
            onClick={onClose}
            disabled={isSaving}
            className="px-4 py-2 rounded-lg border border-border text-sm font-semibold hover:bg-muted/50 transition-colors text-foreground"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            {isSaving ? (
              <>
                <Icon icon="lucide:loader-2" className="animate-spin" /> Saving...
              </>
            ) : (
              'Save Changes'
            )}
          </button>
        </div>
      </div>
    </Modal>
  );
};

// --- MAIN COMPONENT ---

const NotificationCentre: React.FC = () => {
  const [activeSidebarTab, setActiveSidebarTab] = useState<string>('Notifications');
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [isPreferencesModalOpen, setIsPreferencesModalOpen] = useState<boolean>(false);
  const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState<boolean>(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      title: 'Capacity conflict on DSP-LAG-0412',
      description: 'Van 12 is above its planned payload after a pickup weight correction on Ikorodu Road.',
      time: '12:14 WAT',
      type: 'critical',
      code: 'DSP-LAG-0412',
      category: 'Fleet & dispatch',
      isRead: false,
    },
    {
      id: '2',
      title: 'Route deviation detected for RT-LAG-1187',
      description: 'Illustrative last-known route update shows a deviation near Admiralty Way; confirm with the driver before re-planning.',
      time: '11:42 WAT',
      type: 'warning',
      code: 'RT-LAG-1187',
      category: 'Route execution',
      isRead: false,
    },
    {
      id: '3',
      title: 'Seller readiness confirmed for PU-LAG-4064',
      description: 'Eight packages are sealed for collection in Yaba. Pickup window closes at 14:00 WAT.',
      time: '10:56 WAT',
      type: 'operational',
      code: 'PU-LAG-4064',
      category: 'Seller readiness',
      isRead: false,
    },
    {
      id: '4',
      title: 'Vehicle maintenance inspection completed',
      description: 'VH-LAG-012 passed its scheduled brake inspection and is available after 15:00 WAT.',
      time: '09:18 WAT',
      type: 'system',
      code: 'VH-LAG-012',
      category: 'System update',
      isRead: true,
    },
  ]);

  // Event Handlers
  const handleSidebarTabClick = (tabName: string) => {
    setActiveSidebarTab(tabName);
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);
  };

  const handleToggleFilterDropdown = () => {
    setIsFilterDropdownOpen((prev) => !prev);
  };

  const handleCategoryToggle = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );
  };

  // Filter Logic
  const filteredNotifications = notifications.filter((n) => {
    // Tab Filter
    if (activeFilter === 'unread' && n.isRead) return false;
    if (activeFilter === 'critical' && n.type !== 'critical') return false;
    if (activeFilter === 'operational' && n.type !== 'operational') return false;
    if (activeFilter === 'system' && n.type !== 'system') return false;

    // Category Filter (Dropdown)
    if (selectedCategories.length > 0 && !selectedCategories.includes(n.category)) {
      return false;
    }

    return true;
  });

  // Stats Calculations
  const criticalCount = notifications.filter((n) => n.type === 'critical').length;
  const unreadCount = notifications.filter((n) => !n.isRead).length;
  const operationalCount = notifications.filter((n) => n.type === 'operational').length;
  const systemCount = notifications.filter((n) => n.type === 'system').length;

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative">
      {/* Injecting CSS variables for exact theme matching */}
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
        .bg-card { color: var(--card-foreground); }
        .bg-primary { color: var(--primary-foreground); }
        .bg-secondary { color: var(--secondary-foreground); }
        .bg-accent { color: var(--accent-foreground, var(--foreground)); }
        .bg-destructive { color: var(--destructive-foreground, var(--primary-foreground)); }
      `}} />

      <div className="flex flex-1 flex-col md:flex-row">
        <Sidebar activeTab={activeSidebarTab} onTabClick={handleSidebarTabClick} />

        <main className="flex-1 p-4 md:p-7 max-w-[1600px] w-full mx-auto">
          <Header
            onMarkAllRead={handleMarkAllRead}
            onOpenPreferences={() => setIsPreferencesModalOpen(true)}
          />

          <StatsGrid
            criticalCount={criticalCount}
            unreadCount={unreadCount}
            operationalCount={operationalCount}
            systemCount={systemCount}
          />

          <section className="mt-6 rounded-xl border border-border bg-card overflow-hidden">
            <NotificationFilters
              activeFilter={activeFilter}
              onFilterChange={handleFilterChange}
              onToggleDropdown={handleToggleFilterDropdown}
              isDropdownOpen={isFilterDropdownOpen}
              selectedCategories={selectedCategories}
              onCategoryToggle={handleCategoryToggle}
            />

            <div className="divide-y divide-border">
              {filteredNotifications.length > 0 ? (
                filteredNotifications.map((notification) => (
                  <NotificationItem
                    key={notification.id}
                    notification={notification}
                    onMarkRead={handleMarkAsRead}
                  />
                ))
              ) : (
                <div className="p-8 text-center text-muted-foreground">
                  No notifications match the selected filters.
                </div>
              )}
            </div>
          </section>
        </main>
      </div>

      <PreferencesModal
        isOpen={isPreferencesModalOpen}
        onClose={() => setIsPreferencesModalOpen(false)}
      />
    </div>
  );
};

export default NotificationCentre;