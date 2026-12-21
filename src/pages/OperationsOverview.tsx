import { NotificationRegion, Modal } from '../components/ui';
import { Input, Table, Select } from '../components/ui';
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
  type ChartData,
  type ChartOptions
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

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  searchRef: React.RefObject<HTMLInputElement | null>;
  notificationsOpen: boolean;
  onToggleNotifications: () => void;
  userMenuOpen: boolean;
  onToggleUserMenu: () => void;
  notifications: Array<{ id: number; text: string; time: string; unread: boolean }>;
  onMarkAllRead: () => void;
}

interface StatCardProps {
  title: string;
  value: string | number;
  trend: string;
  trendType: 'up' | 'down' | 'neutral' | 'alert';
  icon: string;
  iconColorClass: string;
  bgClass?: string;
}

interface ShipmentHealthProps {
  selectedTimeRange: string;
  onTimeRangeChange: (range: string) => void;
  stats: {
    planned: number;
    awaitingPickup: number;
    inTransit: number;
    delivered: number;
  };
  chartData: ChartData<'bar'>;
  isLoading: boolean;
}

interface ActionQueueProps {
  onViewAll: () => void;
  onResolveAction: (title: string) => void;
}

interface DispatchBoardProps {
  filterOpen: boolean;
  onToggleFilter: () => void;
  selectedZone: string;
  onSelectZone: (zone: string) => void;
  searchQuery: string;
}

interface LiveFleetMapProps {
  onExpand: () => void;
}

// --- HELPER SUB-COMPONENTS ---

const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle, activeTab, setActiveTab }) => {
  const menuItems = [
    { name: 'Overview', icon: 'lucide:layout-dashboard', section: 'OPERATIONS' },
    { name: 'Orders & Shipments', icon: 'lucide:package', section: 'OPERATIONS' },
    { name: 'Delivery Planning', icon: 'lucide:calendar', section: 'OPERATIONS' },
    { name: 'Pickup Management', icon: 'lucide:map-pin', section: 'OPERATIONS' },
    { name: 'Route Optimization', icon: 'lucide:route', section: 'OPERATIONS' },
    { name: 'Dispatch Management', icon: 'lucide:send', section: 'OPERATIONS' },
    { name: 'Live Tracking', icon: 'lucide:activity', section: 'OPERATIONS' },
    { name: 'Drivers', icon: 'lucide:user', section: 'RESOURCES' },
    { name: 'Fleet Management', icon: 'lucide:truck', section: 'RESOURCES' },
    { name: 'Weight & Dimensions', icon: 'lucide:scale', section: 'RESOURCES' },
    { name: 'Reports & Analytics', icon: 'lucide:chart-bar', section: 'INSIGHTS' },
    { name: 'Design system', icon: 'lucide:settings', section: 'INSIGHTS' },
  ];

  const sections = ['OPERATIONS', 'RESOURCES', 'INSIGHTS'];

  return (
    <aside className={`${collapsed ? 'w-20' : 'w-72'} shrink-0 border-r border-border bg-card px-4 py-5 flex flex-col transition-all duration-300 ease-in-out`}>
      <div className="flex items-center gap-3 px-2 mb-8">
        <div className="h-10 w-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-heading font-bold text-lg shadow-md shrink-0">
          C
        </div>
        {!collapsed && (
          <div className="transition-opacity duration-200">
            <p className="font-heading font-bold tracking-tight text-foreground">CADNA MART</p>
            <p className="text-xs text-muted-foreground">Logistics Portal</p>
          </div>
        )}
        <button 
          onClick={onToggle}
          className="ml-auto h-9 w-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
          title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          <Icon icon={collapsed ? "lucide:panel-left-open" : "lucide:panel-left-close"} className="text-lg" />
        </button>
      </div>

      <nav className="space-y-6 text-sm flex-1 overflow-y-auto pr-1">
        {sections.map((section) => {
          const sectionItems = menuItems.filter(item => item.section === section);
          return (
            <div key={section}>
              {!collapsed && (
                <p className="px-3 mb-2 text-xs font-semibold tracking-wider text-muted-foreground">
                  {section}
                </p>
              )}
              <div className="space-y-1">
                {sectionItems.map((item) => {
                  const isActive = activeTab === item.name;
                  return (
                    <button
                      key={item.name}
                      onClick={() => setActiveTab(item.name)}
                      className={`w-full min-h-10 px-3 rounded-lg flex items-center gap-3 font-medium transition-all ${
                        isActive 
                          ? 'bg-secondary text-secondary-foreground font-semibold' 
                          : 'text-muted-foreground hover:bg-secondary/50 hover:text-foreground'
                      }`}
                      title={collapsed ? item.name : undefined}
                    >
                      <Icon icon={item.icon} className="text-lg shrink-0" />
                      {!collapsed && <span className="truncate">{item.name}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      {!collapsed && (
        <div className="mt-auto rounded-xl bg-secondary p-4 transition-all duration-200">
          <p className="text-xs text-muted-foreground">TODAY'S DISPATCH WINDOW</p>
          <p className="font-heading text-lg font-bold mt-1 text-foreground">12:00 – 18:00 WAT</p>
          <button className="mt-3 text-sm font-semibold text-primary flex items-center gap-1 hover:gap-2 transition-all">
            Manage capacity <Icon icon="lucide:arrow-right" className="text-base" />
          </button>
        </div>
      )}
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
  searchRef,
  notificationsOpen,
  onToggleNotifications,
  userMenuOpen,
  onToggleUserMenu,
  notifications,
  onMarkAllRead
}) => {
  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <header className="h-20 px-8 border-b border-border bg-card flex items-center gap-6 relative z-30">
      <div className="text-sm text-muted-foreground">
        <span>Operations</span>
        <span className="px-2">/</span>
        <span className="text-foreground font-medium">Overview</span>
      </div>

      <div className="ml-auto w-80 h-11 rounded-lg border border-input px-3 flex items-center gap-2 text-muted-foreground focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all bg-background">
        <Icon icon="lucide:search" className="text-lg" />
        <Input
          ref={searchRef}
          type="text"
          value={searchQuery}
          onChange={onSearchChange}
          placeholder="Search shipments, drivers, routes…"
          className="w-full bg-transparent border-none outline-none text-sm text-foreground placeholder:text-muted-foreground"
        />
        <span className="ml-auto text-xs border border-border rounded px-1.5 py-0.5 shrink-0">⌘ K</span>
      </div>

      <button className="h-11 w-11 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
        <Icon icon="lucide:circle-help" className="text-xl" />
      </button>

      {/* Notifications Dropdown */}
      <div className="relative">
        <button 
          onClick={onToggleNotifications}
          className="h-11 w-11 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors relative"
        >
          <Icon icon="lucide:bell" className="text-xl" />
          {unreadCount > 0 && (
            <span className="absolute top-2.5 right-2.5 h-2.5 w-2.5 bg-destructive rounded-full ring-2 ring-card"></span>
          )}
        </button>

        {notificationsOpen && (
          <div className="absolute right-0 mt-2 w-80 rounded-xl border border-border bg-card shadow-theme p-4 z-50">
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-border">
              <h4 className="font-semibold text-sm">Notifications</h4>
              {unreadCount > 0 && (
                <button onClick={onMarkAllRead} className="text-xs text-primary hover:underline font-medium">
                  Mark all read
                </button>
              )}
            </div>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {notifications.length === 0 ? (
                <p className="text-xs text-muted-foreground text-center py-4">No new notifications</p>
              ) : (
                notifications.map((notif) => (
                  <div key={notif.id} className={`p-2 rounded-lg text-xs transition-colors ${notif.unread ? 'bg-secondary/50' : 'hover:bg-secondary/20'}`}>
                    <div className="flex justify-between items-start gap-2">
                      <p className={`font-medium ${notif.unread ? 'text-foreground' : 'text-muted-foreground'}`}>{notif.text}</p>
                      {notif.unread && <span className="h-1.5 w-1.5 bg-primary rounded-full shrink-0 mt-1"></span>}
                    </div>
                    <p className="text-[10px] text-muted-foreground mt-1">{notif.time}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {/* User Profile Dropdown */}
      <div className="relative">
        <button 
          onClick={onToggleUserMenu}
          className="h-11 px-3 rounded-lg border border-border flex items-center gap-2 hover:bg-secondary transition-colors"
        >
          <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Ada Okafor" className="h-7 w-7 rounded-full object-cover" />
          <div className="text-left hidden md:block">
            <p className="text-xs font-semibold">Ada Okafor</p>
            <p className="text-xs text-muted-foreground">Logistics Manager</p>
          </div>
          <Icon icon="lucide:chevron-down" className="text-muted-foreground" />
        </button>

        {userMenuOpen && (
          <div className="absolute right-0 mt-2 w-48 rounded-xl border border-border bg-card shadow-theme py-1 z-50">
            <div className="px-4 py-2 border-b border-border md:hidden">
              <p className="text-xs font-semibold">Ada Okafor</p>
              <p className="text-[10px] text-muted-foreground">Logistics Manager</p>
            </div>
            <button className="w-full text-left px-4 py-2 text-xs hover:bg-secondary text-foreground flex items-center gap-2">
              <Icon icon="lucide:user" /> Profile Settings
            </button>
            <button className="w-full text-left px-4 py-2 text-xs hover:bg-secondary text-foreground flex items-center gap-2">
              <Icon icon="lucide:shield" /> Security
            </button>
            <button className="w-full text-left px-4 py-2 text-xs hover:bg-secondary text-destructive flex items-center gap-2 border-t border-border">
              <Icon icon="lucide:log-out" /> Log Out
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

const StatCard: React.FC<StatCardProps> = ({ title, value, trend, trendType, icon, iconColorClass, bgClass = "bg-card text-card-foreground" }) => {
  const getTrendColor = () => {
    switch (trendType) {
      case 'up': return 'text-tertiary';
      case 'down': return 'text-destructive';
      case 'alert': return 'text-amber-500';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className={`rounded-xl border border-border p-5 shadow-sm transition-all hover:shadow-md ${bgClass}`}>
      <div className="flex justify-between items-start">
        <p className="text-xs font-semibold tracking-wider opacity-80">{title}</p>
        <Icon icon={icon} className={`${iconColorClass} text-xl`} />
      </div>
      <p className="mt-4 text-3xl font-heading font-bold">{value}</p>
      <p className={`mt-2 text-sm font-semibold ${getTrendColor()}`}>
        {trend}
      </p>
    </div>
  );
};

const ShipmentChart: React.FC<{ data: ChartData<'bar'> }> = ({ data }) => {
  const options: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#111827',
        titleFont: { family: 'Inter', size: 12 },
        bodyFont: { family: 'Inter', size: 12 },
        padding: 10,
        cornerRadius: 8,
      }
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            family: 'Inter',
            size: 11,
          },
          color: '#617188',
        }
      },
      y: {
        border: {
          dash: [4, 4]
        },
        grid: {
          color: '#E5E7EB',
        },
        ticks: {
          font: {
            family: 'Inter',
            size: 11,
          },
          color: '#617188',
        }
      }
    }
  };

  return (
    <div className="h-48 w-full">
      <Bar data={data} options={options} />
    </div>
  );
};

const ShipmentHealth: React.FC<ShipmentHealthProps> = ({
  selectedTimeRange,
  onTimeRangeChange,
  stats,
  chartData,
  isLoading
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const ranges = ["Last 24 hours", "Last 7 days", "Last 30 days"];

  return (
    <div className="col-span-3 lg:col-span-2 rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between">
      <div className="px-6 pt-6 flex items-start justify-between">
        <div>
          <h2 className="text-lg font-heading font-semibold">Shipment health</h2>
          <p className="mt-1 text-sm text-muted-foreground">Live status distribution for active consolidated orders.</p>
        </div>
        <div className="relative">
          <button 
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="h-9 px-3 rounded-lg border border-border text-sm font-semibold flex items-center gap-1 hover:bg-secondary transition-colors"
          >
            {selectedTimeRange} <Icon icon="lucide:chevron-down" className="ml-1" />
          </button>
          {dropdownOpen && (
            <div className="absolute right-0 mt-1 w-40 rounded-lg border border-border bg-card shadow-theme py-1 z-40">
              {ranges.map((range) => (
                <button
                  key={range}
                  onClick={() => {
                    onTimeRangeChange(range);
                    setDropdownOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 text-xs hover:bg-secondary text-foreground font-medium"
                >
                  {range}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 px-6 py-5">
        <div className="rounded-lg bg-secondary p-4 transition-transform hover:scale-[1.02]">
          <p className="text-xs text-muted-foreground">Planned</p>
          <p className="mt-1 text-xl font-heading font-bold text-foreground">{isLoading ? '...' : stats.planned}</p>
        </div>
        <div className="rounded-lg bg-accent p-4 transition-transform hover:scale-[1.02]">
          <p className="text-xs text-accent-foreground">Awaiting pickup</p>
          <p className="mt-1 text-xl font-heading font-bold text-accent-foreground">{isLoading ? '...' : stats.awaitingPickup}</p>
        </div>
        <div className="rounded-lg bg-muted p-4 transition-transform hover:scale-[1.02]">
          <p className="text-xs text-muted-foreground">In transit</p>
          <p className="mt-1 text-xl font-heading font-bold text-foreground">{isLoading ? '...' : stats.inTransit}</p>
        </div>
        <div className="rounded-lg bg-tertiary text-tertiary-foreground p-4 transition-transform hover:scale-[1.02]">
          <p className="text-xs opacity-80">Delivered</p>
          <p className="mt-1 text-xl font-heading font-bold">{isLoading ? '...' : stats.delivered}</p>
        </div>
      </div>

      <div className="px-6 pb-6">
        <div className="p-4 rounded-xl bg-muted/50 relative overflow-hidden border border-border/50">
          <div className="text-xs text-muted-foreground mb-3 font-medium">Daily shipment movement</div>
          {isLoading ? (
            <div className="h-48 flex items-center justify-center">
              <Icon icon="lucide:loader-2" className="animate-spin text-primary text-2xl" />
            </div>
          ) : (
            <ShipmentChart data={chartData} />
          )}
        </div>
      </div>
    </div>
  );
};

const ActionQueue: React.FC<ActionQueueProps> = ({ onViewAll, onResolveAction }) => {
  const [actions, setActions] = useState([
    { id: 1, title: "6 delayed pickups", desc: "Ikeja, Mushin and Surulere sellers", type: "Urgent", icon: "lucide:circle-alert", iconColor: "text-destructive", bg: "bg-accent" },
    { id: 2, title: "4 vehicles near capacity", desc: "Review loads before next wave", type: "Review", icon: "lucide:truck", iconColor: "text-primary", bg: "bg-secondary" },
    { id: 3, title: "8 return requests", desc: "Reverse logistics approval needed", type: "Today", icon: "lucide:refresh-cw", iconColor: "text-primary", bg: "bg-muted" }
  ]);

  const handleResolve = (id: number, title: string) => {
    setActions(prev => prev.filter(item => item.id !== id));
    onResolveAction(title);
  };

  return (
    <div className="col-span-3 lg:col-span-1 rounded-xl border border-border bg-card p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-heading font-semibold">Action queue</h2>
            <p className="text-sm text-muted-foreground mt-1">Priority work for this shift.</p>
          </div>
          <button onClick={onViewAll} className="text-primary text-sm font-semibold hover:underline">
            View all
          </button>
        </div>
        <div className="mt-4 divide-y divide-border">
          {actions.length === 0 ? (
            <div className="py-8 text-center">
              <Icon icon="lucide:check-circle" className="text-tertiary text-3xl mx-auto mb-2" />
              <p className="text-sm font-medium text-foreground">All caught up!</p>
              <p className="text-xs text-muted-foreground mt-1">No urgent actions pending.</p>
            </div>
          ) : (
            actions.map((action) => (
              <div key={action.id} className="py-4 flex gap-3 items-start group">
                <div className={`h-9 w-9 rounded-lg ${action.bg} flex items-center justify-center shrink-0`}>
                  <Icon icon={action.icon} className={`${action.iconColor} text-lg`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate">{action.title}</p>
                  <p className="text-xs text-muted-foreground mt-1 truncate">{action.desc}</p>
                </div>
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <span className={`text-xs font-semibold ${
                    action.type === 'Urgent' ? 'text-destructive' : action.type === 'Review' ? 'text-primary' : 'text-muted-foreground'
                  }`}>
                    {action.type}
                  </span>
                  <button 
                    onClick={() => handleResolve(action.id, action.title)}
                    className="opacity-0 group-hover:opacity-100 text-xs text-primary hover:underline font-medium transition-opacity"
                  >
                    Resolve
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      {actions.length > 0 && (
        <button 
          onClick={onViewAll}
          className="w-full mt-4 py-2.5 border border-border rounded-lg text-xs font-semibold text-foreground hover:bg-secondary transition-colors"
        >
          Manage All Tasks ({actions.length})
        </button>
      )}
    </div>
  );
};

const DispatchBoard: React.FC<DispatchBoardProps> = ({
  filterOpen,
  onToggleFilter,
  selectedZone,
  onSelectZone,
  searchQuery
}) => {
  const [dispatches, setDispatches] = useState([
    { id: "CM-LAG-2184", consignments: 18, zone: "Lekki corridor", vehicle: "Van 12 · M. Eze", departs: "Departs 10:30", load: 76, status: "Ready", statusClass: "bg-secondary text-secondary-foreground" },
    { id: "CM-LAG-2191", consignments: 12, zone: "Victoria Island", vehicle: "Bike 04 · S. Bello", departs: "Departs 11:00", load: 48, status: "Pending scan", statusClass: "bg-accent text-accent-foreground" },
    { id: "CM-ABJ-4820", consignments: 24, zone: "Wuse & Garki", vehicle: "Truck 03 · T. Musa", departs: "Departs 12:15", load: 91, status: "Capacity risk", statusClass: "bg-destructive text-destructive-foreground" },
    { id: "CM-LAG-2204", consignments: 15, zone: "Lekki corridor", vehicle: "Van 08 · A. Ibrahim", departs: "Departs 13:00", load: 60, status: "Ready", statusClass: "bg-secondary text-secondary-foreground" },
    { id: "CM-KAN-1042", consignments: 30, zone: "Kano Central", vehicle: "Truck 09 · Y. Usman", departs: "Departs 14:30", load: 95, status: "Capacity risk", statusClass: "bg-destructive text-destructive-foreground" }
  ]);

  const zones = ["All Zones", "Lekki corridor", "Victoria Island", "Wuse & Garki", "Kano Central"];

  const filteredDispatches = dispatches.filter(item => {
    const matchesZone = selectedZone === "All Zones" || item.zone === selectedZone;
    const matchesSearch = searchQuery === "" || 
      item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.zone.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.vehicle.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesZone && matchesSearch;
  });

  const handleStatusCycle = (id: string) => {
    setDispatches(prev => prev.map(item => {
      if (item.id === id) {
        if (item.status === "Pending scan") {
          return { ...item, status: "Ready", statusClass: "bg-secondary text-secondary-foreground" };
        } else if (item.status === "Ready") {
          return { ...item, status: "Capacity risk", statusClass: "bg-destructive text-destructive-foreground" };
        } else {
          return { ...item, status: "Pending scan", statusClass: "bg-accent text-accent-foreground" };
        }
      }
      return item;
    }));
  };

  return (
    <div className="col-span-5 lg:col-span-3 rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between">
      <div>
        <div className="p-6 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-heading font-semibold">Dispatch board</h2>
            <p className="mt-1 text-sm text-muted-foreground">Next departures requiring confirmed handover.</p>
          </div>
          <div className="relative">
            <button 
              onClick={onToggleFilter}
              className={`h-9 px-3 rounded-lg border border-border text-sm font-semibold flex gap-2 items-center hover:bg-secondary transition-colors ${filterOpen ? 'bg-secondary' : ''}`}
            >
              <Icon icon="lucide:filter" className="text-lg" />
              {selectedZone === "All Zones" ? "Filter" : selectedZone}
            </button>
            {filterOpen && (
              <div className="absolute right-0 mt-1 w-48 rounded-lg border border-border bg-card shadow-theme py-1 z-40">
                {zones.map((zone) => (
                  <button
                    key={zone}
                    onClick={() => {
                      onSelectZone(zone);
                      onToggleFilter();
                    }}
                    className={`w-full text-left px-3 py-2 text-xs hover:bg-secondary text-foreground font-medium flex items-center justify-between ${selectedZone === zone ? 'bg-secondary/50' : ''}`}
                  >
                    {zone}
                    {selectedZone === zone && <Icon icon="lucide:check" className="text-primary" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-border overflow-x-auto">
          <Table className="w-full text-left border-collapse min-w-[500px]">
            <thead>
              <tr className="bg-muted text-xs font-semibold text-muted-foreground border-b border-border">
                <th className="px-6 py-3">MANIFEST</th>
                <th className="px-6 py-3">ZONE</th>
                <th className="px-6 py-3">VEHICLE &amp; DRIVER</th>
                <th className="px-6 py-3">LOAD</th>
                <th className="px-6 py-3">STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredDispatches.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-sm text-muted-foreground">
                    No dispatches match the current filters.
                  </td>
                </tr>
              ) : (
                filteredDispatches.map((item) => (
                  <tr key={item.id} className="hover:bg-secondary/20 transition-colors">
                    <td className="px-6 py-4 text-sm">
                      <p className="font-semibold text-foreground">{item.id}</p>
                      <p className="text-xs text-muted-foreground mt-1">{item.consignments} consignments</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-foreground">{item.zone}</td>
                    <td className="px-6 py-4 text-sm">
                      <p className="font-medium text-foreground">{item.vehicle}</p>
                      <p className="text-xs text-muted-foreground mt-1">{item.departs}</p>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <p className="font-medium text-foreground">{item.load}%</p>
                      <div className="mt-2 h-1.5 w-24 rounded-full bg-muted overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${item.load > 90 ? 'bg-destructive' : 'bg-primary'}`} 
                          style={{ width: `${item.load}%` }}
                        ></div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <button 
                        onClick={() => handleStatusCycle(item.id)}
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold cursor-pointer hover:opacity-80 transition-opacity ${item.statusClass}`}
                        title="Click to cycle status"
                      >
                        {item.status}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </div>
      </div>
    </div>
  );
};

const LiveFleetMap: React.FC<LiveFleetMapProps> = ({ onExpand }) => {
  const [vehicles, setVehicles] = useState([
    { id: 1, type: 'truck', x: 'left-[25%]', y: 'top-[30%]', color: 'bg-primary text-primary-foreground' },
    { id: 2, type: 'truck', x: 'right-[20%]', y: 'bottom-[25%]', color: 'bg-tertiary text-tertiary-foreground' },
    { id: 3, type: 'package', x: 'right-[35%]', y: 'top-[45%]', color: 'bg-accent text-destructive' }
  ]);

  const handleRefresh = () => {
    // Simulate vehicle movement
    const positions = [
      { x: 'left-[20%]', y: 'top-[35%]' },
      { x: 'left-[30%]', y: 'top-[25%]' },
      { x: 'right-[15%]', y: 'bottom-[30%]' },
      { x: 'right-[25%]', y: 'bottom-[20%]' },
      { x: 'right-[40%]', y: 'top-[40%]' },
      { x: 'right-[30%]', y: 'top-[50%]' }
    ];
    
    setVehicles(prev => prev.map((v) => {
      const randomPos = positions[Math.floor(Math.random() * positions.length)];
      return { ...v, x: randomPos.x, y: randomPos.y };
    }));
  };

  return (
    <div className="col-span-5 lg:col-span-2 rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between">
      <div className="p-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-heading font-semibold">Live fleet map</h2>
          <p className="mt-1 text-sm text-muted-foreground">22 vehicles reporting.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={handleRefresh}
            className="h-9 w-9 rounded-lg border border-border flex items-center justify-center hover:bg-secondary transition-colors text-muted-foreground"
            title="Refresh positions"
          >
            <Icon icon="lucide:refresh-cw" className="text-lg" />
          </button>
          <button 
            onClick={onExpand}
            className="h-9 w-9 rounded-lg border border-border flex items-center justify-center hover:bg-secondary transition-colors text-muted-foreground"
            title="Expand Map"
          >
            <Icon icon="lucide:expand" className="text-lg" />
          </button>
        </div>
      </div>

      <div className="mx-6 mb-6 h-64 rounded-xl bg-muted relative overflow-hidden border border-border">
        {/* Grid lines to simulate map */}
        <div className="absolute inset-0 opacity-40">
          <div className="absolute w-full border-t border-border top-1/4"></div>
          <div className="absolute w-full border-t border-border top-1/2"></div>
          <div className="absolute w-full border-t border-border top-3/4"></div>
          <div className="absolute h-full border-l border-border left-1/4"></div>
          <div className="absolute h-full border-l border-border left-1/2"></div>
          <div className="absolute h-full border-l border-border left-3/4"></div>
        </div>

        {/* Dynamic Vehicles */}
        {vehicles.map((v) => (
          <div 
            key={v.id} 
            className={`absolute ${v.x} ${v.y} h-9 w-9 rounded-full ${v.color} flex items-center justify-center shadow-md transition-all duration-1000 ease-in-out`}
          >
            <Icon icon={v.type === 'truck' ? "lucide:truck" : "lucide:package"} className="text-lg" />
          </div>
        ))}

        <div className="absolute left-5 bottom-5 rounded-lg bg-card border border-border px-3 py-2 text-xs shadow-sm text-foreground font-medium">
          Lagos metro · refreshed 1m ago
        </div>
      </div>
    </div>
  );
};

// --- MAIN COMPONENT ---

const OperationsOverview: React.FC = () => {
  // State Variables
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTimeRange, setSelectedTimeRange] = useState("Last 7 days");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Overview");
  const [dispatchFilterOpen, setDispatchFilterOpen] = useState(false);
  const [selectedZone, setSelectedZone] = useState("All Zones");

  // Interactive UI States
  const [isLoadingChart, setIsLoadingChart] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isCreatingDispatch, setIsCreatingDispatch] = useState(false);
  const [isMapExpanded, setIsMapExpanded] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  // Notifications Mock Data
  const [notifications, setNotifications] = useState([
    { id: 1, text: "New dispatch manifest CM-LAG-2204 created", time: "5 mins ago", unread: true },
    { id: 2, text: "Delay reported on Lekki corridor route", time: "12 mins ago", unread: true },
    { id: 3, text: "Driver M. Eze checked in at Hub A", time: "1 hour ago", unread: false }
  ]);

  // Shipment Health Mock Stats
  const [healthStats, setHealthStats] = useState({
    planned: 212,
    awaitingPickup: 186,
    inTransit: 748,
    delivered: 138
  });

  // Shipment Chart Mock Data
  const [chartData, setChartData] = useState<ChartData<'bar'>>({
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    datasets: [
      {
        label: 'Shipments',
        data: [65, 85, 72, 95, 80, 110],
        backgroundColor: '#5B35F5',
        borderRadius: 6,
      }
    ]
  });

  const searchRef = useRef<HTMLInputElement | null>(null);

  // Global Keyboard Shortcut (⌘ K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Toast helper
  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Event Handlers
  const toggleSidebar = () => setSidebarCollapsed(!sidebarCollapsed);
  
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const toggleNotifications = () => {
    setNotificationsOpen(!notificationsOpen);
    if (userMenuOpen) setUserMenuOpen(false);
  };

  const toggleUserMenu = () => {
    setUserMenuOpen(!userMenuOpen);
    if (notificationsOpen) setNotificationsOpen(false);
  };

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
    showToast("All notifications marked as read", "info");
  };

  const handleExportReport = () => {
    setIsExporting(true);
    showToast("Generating operations report...", "info");
    setTimeout(() => {
      setIsExporting(false);
      showToast("Report exported successfully!", "success");
    }, 1500);
  };

  const handleCreateDispatchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreatingDispatch(true);
    setTimeout(() => {
      setIsCreatingDispatch(false);
      showToast("New dispatch manifest created!", "success");
    }, 1200);
  };

  const handleTimeRangeChange = (range: string) => {
    setSelectedTimeRange(range);
    setIsLoadingChart(true);
    
    // Simulate API refetch
    setTimeout(() => {
      setIsLoadingChart(false);
      if (range === "Last 24 hours") {
        setHealthStats({ planned: 45, awaitingPickup: 32, inTransit: 120, delivered: 98 });
        setChartData({
          labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
          datasets: [{ label: 'Shipments', data: [12, 18, 45, 60, 35, 20], backgroundColor: '#5B35F5', borderRadius: 6 }]
        });
      } else if (range === "Last 7 days") {
        setHealthStats({ planned: 212, awaitingPickup: 186, inTransit: 748, delivered: 138 });
        setChartData({
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
          datasets: [{ label: 'Shipments', data: [65, 85, 72, 95, 80, 110], backgroundColor: '#5B35F5', borderRadius: 6 }]
        });
      } else {
        setHealthStats({ planned: 840, awaitingPickup: 620, inTransit: 2450, delivered: 1890 });
        setChartData({
          labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
          datasets: [{ label: 'Shipments', data: [450, 520, 490, 610], backgroundColor: '#5B35F5', borderRadius: 6 }]
        });
      }
      showToast(`Data updated for ${range}`, "info");
    }, 1000);
  };

  const handleResolveAction = (title: string) => {
    showToast(`Resolved task: ${title}`, "success");
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative text-foreground">
      {/* Toast Notification */}
      {toast && (
        <NotificationRegion className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-card border border-border px-4 py-3 rounded-xl shadow-theme animate-bounce">
          <Icon 
            icon={toast.type === 'success' ? "lucide:check-circle" : "lucide:info"} 
            className={toast.type === 'success' ? "text-tertiary text-lg" : "text-primary text-lg"} 
          />
          <span className="text-sm font-medium">{toast.message}</span>
        </NotificationRegion>
      )}

      {/* Create Dispatch Modal */}
      {isCreatingDispatch && (
        <Modal onClose={() => setIsCreatingDispatch(false)} label="Create Dispatch Manifest">
          <div className="bg-card border border-border rounded-xl p-6 max-w-md w-full shadow-theme">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-heading font-bold">Create Dispatch Manifest</h3>
              <button onClick={() => setIsCreatingDispatch(false)} className="text-muted-foreground hover:text-foreground">
                <Icon icon="lucide:x" className="text-xl" />
              </button>
            </div>
            <form onSubmit={handleCreateDispatchSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1">ZONE</label>
                <Select className="w-full border border-input rounded-lg p-2 text-sm bg-background">
                  <option>Lekki corridor</option>
                  <option>Victoria Island</option>
                  <option>Wuse & Garki</option>
                  <option>Kano Central</option>
                </Select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1">VEHICLE & DRIVER</label>
                <Input type="text" placeholder="e.g. Van 15 · J. Doe" className="w-full border border-input rounded-lg p-2 text-sm bg-background" required />
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1">DEPARTURE TIME</label>
                <Input type="time" className="w-full border border-input rounded-lg p-2 text-sm bg-background" required />
              </div>
              <div className="flex gap-3 justify-end pt-2">
                <button type="button" onClick={() => setIsCreatingDispatch(false)} className="px-4 py-2 border border-border rounded-lg text-sm font-semibold">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold shadow-md">
                  Confirm Dispatch
                </button>
              </div>
            </form>
          </div>
        </Modal>
      )}

      {/* Expanded Map Modal */}
      {isMapExpanded && (
        <Modal onClose={() => setIsMapExpanded(false)} label="Live Fleet Map (Expanded)">
          <div className="bg-card border border-border rounded-xl p-6 max-w-4xl w-full h-[80vh] flex flex-col shadow-theme">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-lg font-heading font-bold">Live Fleet Map (Expanded)</h3>
                <p className="text-xs text-muted-foreground">Real-time tracking of all active vehicles across Lagos metro.</p>
              </div>
              <button onClick={() => setIsMapExpanded(false)} className="text-muted-foreground hover:text-foreground">
                <Icon icon="lucide:x" className="text-xl" />
              </button>
            </div>
            <div className="flex-1 bg-muted rounded-xl relative overflow-hidden border border-border">
              {/* Grid lines */}
              <div className="absolute inset-0 opacity-40">
                <div className="absolute w-full border-t border-border top-1/4"></div>
                <div className="absolute w-full border-t border-border top-1/2"></div>
                <div className="absolute w-full border-t border-border top-3/4"></div>
                <div className="absolute h-full border-l border-border left-1/4"></div>
                <div className="absolute h-full border-l border-border left-1/2"></div>
                <div className="absolute h-full border-l border-border left-3/4"></div>
              </div>
              {/* Mock vehicles */}
              <div className="absolute top-1/4 left-1/3 h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg">
                <Icon icon="lucide:truck" className="text-xl" />
              </div>
              <div className="absolute bottom-1/3 right-1/4 h-10 w-10 rounded-full bg-tertiary text-tertiary-foreground flex items-center justify-center shadow-lg">
                <Icon icon="lucide:truck" className="text-xl" />
              </div>
              <div className="absolute top-1/2 right-1/3 h-9 w-9 rounded-full bg-accent flex items-center justify-center shadow-md">
                <Icon icon="lucide:package" className="text-destructive text-lg" />
              </div>
              <div className="absolute bottom-1/4 left-1/4 h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg">
                <Icon icon="lucide:truck" className="text-xl" />
              </div>
            </div>
          </div>
        </Modal>
      )}

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar 
          collapsed={sidebarCollapsed} 
          onToggle={toggleSidebar} 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
        />

        {/* Main Content Area */}
        <main className="flex-1 overflow-hidden flex flex-col">
          {/* Header */}
          <Header 
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            searchRef={searchRef}
            notificationsOpen={notificationsOpen}
            onToggleNotifications={toggleNotifications}
            userMenuOpen={userMenuOpen}
            onToggleUserMenu={toggleUserMenu}
            notifications={notifications}
            onMarkAllRead={handleMarkAllRead}
          />

          {/* Dashboard Body */}
          <div className="p-8 max-w-[1440px] w-full mx-auto overflow-y-auto flex-1 space-y-6">
            
            {/* Welcome & Actions */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-sm text-primary font-semibold tracking-wider">MONDAY, 18 NOVEMBER</p>
                <h1 className="mt-1 text-2xl font-heading font-bold text-balance">Good morning, Ada. Operations are moving.</h1>
                <p className="mt-2 text-sm text-muted-foreground">Monitor consolidated deliveries, pickup readiness and exceptions across Nigeria.</p>
              </div>
              <div className="flex gap-3">
                <button 
                  onClick={handleExportReport}
                  disabled={isExporting}
                  className="min-h-11 px-4 rounded-lg border border-border text-sm font-semibold flex items-center gap-2 hover:bg-secondary transition-colors disabled:opacity-50"
                >
                  <Icon icon={isExporting ? "lucide:loader-2" : "lucide:download"} className={`text-lg ${isExporting ? 'animate-spin' : ''}`} />
                  {isExporting ? 'Exporting...' : 'Export report'}
                </button>
                <button 
                  onClick={() => setIsCreatingDispatch(true)}
                  className="min-h-11 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-semibold shadow-md flex items-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <Icon icon="lucide:plus" className="text-lg" />
                  Create dispatch
                </button>
              </div>
            </div>

            {/* Stats Grid */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <StatCard 
                title="ACTIVE SHIPMENTS" 
                value="1,284" 
                trend="↑ 12.4% vs last week" 
                trendType="up" 
                icon="lucide:package" 
                iconColorClass="text-primary" 
              />
              <StatCard 
                title="PICKUPS DUE TODAY" 
                value="86" 
                trend="11 overdue · 75 scheduled" 
                trendType="down" 
                icon="lucide:map-pin" 
                iconColorClass="text-primary" 
              />
              <StatCard 
                title="ON-TIME DELIVERY" 
                value="94.8%" 
                trend="↑ 2.1% above target" 
                trendType="up" 
                icon="lucide:circle-check" 
                iconColorClass="text-tertiary" 
              />
              <StatCard 
                title="EXCEPTIONS" 
                value="18" 
                trend="6 need immediate triage" 
                trendType="alert" 
                icon="lucide:circle-alert" 
                iconColorClass="text-white" 
                bgClass="bg-primary text-primary-foreground"
              />
            </section>

            {/* Shipment Health & Action Queue */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <ShipmentHealth 
                selectedTimeRange={selectedTimeRange}
                onTimeRangeChange={handleTimeRangeChange}
                stats={healthStats}
                chartData={chartData}
                isLoading={isLoadingChart}
              />
              <ActionQueue 
                onViewAll={() => showToast("Navigating to full action queue...", "info")}
                onResolveAction={handleResolveAction}
              />
            </section>

            {/* Dispatch Board & Live Fleet Map */}
            <section className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              <DispatchBoard 
                filterOpen={dispatchFilterOpen}
                onToggleFilter={() => setDispatchFilterOpen(!dispatchFilterOpen)}
                selectedZone={selectedZone}
                onSelectZone={setSelectedZone}
                searchQuery={searchQuery}
              />
              <LiveFleetMap 
                onExpand={() => setIsMapExpanded(true)}
              />
            </section>

          </div>
        </main>
      </div>
    </div>
  );
};

export default OperationsOverview;
