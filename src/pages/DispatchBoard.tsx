import { Modal, NotificationRegion } from '../components/ui';
import { Input, Badge, Table, Select } from '../components/ui';
import React, { useState, useEffect, useMemo } from 'react';
import { Icon } from '@iconify/react';
import { lagosToday, matchesSampleDay, type SampleDay } from '../operatingDate';

// ==========================================
// TYPES & INTERFACES
// ==========================================

interface Dispatch {
  id: string;
  status: 'ready_for_assignment' | 'assigned' | 'awaiting_pickup' | 'collecting' | 'out_for_delivery' | 'completed' | 'exception';
  priority: 'High' | 'Normal' | 'Priority' | 'Standard';
  title: string;
  loadDetails: string;
  zone: string;
  weight: string;
  volume?: string;
  driver?: string;
  vehicle?: string;
  departureDay: SampleDay;
  departureTime: string;
  exceptionReason?: string;
  completedDetails?: string;
  progressText?: string;
}

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

// ==========================================
// MOCK DATA
// ==========================================

const INITIAL_DISPATCHES: Dispatch[] = [
  {
    id: 'DSP-LAG-0412',
    departureDay: 'Today',
    status: 'ready_for_assignment',
    priority: 'High',
    title: 'Lekki & Ajah Delivery Run',
    loadDetails: '3 shipments · 4 pickups · 2 deliveries',
    zone: 'Lekki & Ajah',
    weight: '186 kg',
    volume: '1.08 m³',
    departureTime: '11:15',
    progressText: 'Awaiting capacity-safe assignment'
  },
  {
    id: 'DSP-LAG-0415',
    departureDay: 'Tomorrow',
    status: 'ready_for_assignment',
    priority: 'Standard',
    title: 'Surulere Express',
    loadDetails: '1 shipment · 1 pickup · 1 delivery',
    zone: 'Surulere',
    weight: '42 kg',
    volume: 'Bike express',
    departureTime: '12:00'
  },
  {
    id: 'DSP-LAG-0409',
    departureDay: 'Tomorrow',
    status: 'assigned',
    priority: 'Normal',
    title: 'Yaba & Maryland Consolidated',
    loadDetails: '2 shipments · 3 pickups · 2 deliveries',
    zone: 'Yaba & Maryland',
    weight: '136 kg',
    driver: 'Michael Eze',
    vehicle: 'Van 12',
    departureTime: '10:45'
  },
  {
    id: 'DSP-LAG-0407',
    departureDay: 'Today',
    status: 'awaiting_pickup',
    priority: 'Normal',
    title: 'Consolidated Lekki run',
    loadDetails: '3 shipments · 5 pickups · 214 kg',
    zone: 'Lekki Phase 1',
    weight: '214 kg',
    driver: 'Kola Adeyemi',
    vehicle: '1.5T van',
    departureTime: '10:50',
    progressText: 'First pickup: Gbagada 10:50'
  },
  {
    id: 'DSP-LAG-0403',
    departureDay: 'Today',
    status: 'collecting',
    priority: 'Normal',
    title: 'Maryland collection loop',
    loadDetails: '2 shipments · 3 pickups · 98 kg',
    zone: 'Maryland',
    weight: '98 kg',
    driver: 'Chidera Okoro',
    vehicle: 'Van 06',
    departureTime: '10:15',
    progressText: '2 of 3 pickups sealed'
  },
  {
    id: 'DSP-LAG-0398',
    departureDay: 'Today',
    status: 'out_for_delivery',
    priority: 'Priority',
    title: 'Lekki Phase 1 delivery',
    loadDetails: '1 consolidated shipment · 126 kg',
    zone: 'Lekki Phase 1',
    weight: '126 kg',
    driver: 'Michael Eze',
    vehicle: 'Van 12',
    departureTime: '10:24',
    progressText: 'ETA 12:45 · On schedule'
  },
  {
    id: 'DSP-LAG-0386',
    departureDay: 'Today',
    status: 'completed',
    priority: 'Standard',
    title: 'Ikeja delivery loop',
    loadDetails: '4 shipments · ₦16,450 collected',
    zone: 'Ikeja',
    weight: '150 kg',
    driver: 'Tunde Musa',
    vehicle: 'Van 03',
    departureTime: '09:00',
    completedDetails: 'Proofs and signatures recorded'
  },
  {
    id: 'DSP-LAG-0401',
    departureDay: 'Today',
    status: 'exception',
    priority: 'High',
    title: 'Ajah battery delivery',
    loadDetails: '1 shipment · 74 kg · Special handling',
    zone: 'Ajah',
    weight: '74 kg',
    driver: 'Tunde Musa',
    vehicle: 'Van 03',
    departureTime: '09:30',
    exceptionReason: 'Restricted access / customer unreachable'
  }
];

const DRIVERS = [
  { name: 'Michael Eze', vehicle: 'Van 12 (1.2T)' },
  { name: 'Kola Adeyemi', vehicle: '1.5T van' },
  { name: 'Chidera Okoro', vehicle: 'Van 06 (1.0T)' },
  { name: 'Tunde Musa', vehicle: 'Van 03 (1.2T)' },
  { name: 'Emeka Obi', vehicle: 'Bike Express 04' },
  { name: 'Sodiq Alao', vehicle: '3T Truck' }
];

const ZONES = [
  'All Lagos zones',
  'Lekki Phase 1',
  'Lekki & Ajah',
  'Surulere',
  'Yaba & Maryland',
  'Maryland',
  'Ikeja',
  'Ajah'
];

const PRIORITIES = [
  { value: 'all', label: 'Priority: all' },
  { value: 'High', label: 'High' },
  { value: 'Normal', label: 'Normal' },
  { value: 'Priority', label: 'Priority' },
  { value: 'Standard', label: 'Standard' }
];

const DATES = ['Today', 'Tomorrow', 'This Week'];

// ==========================================
// SUB-COMPONENTS
// ==========================================

// --- SIDEBAR ---
interface SidebarProps {
  activeItem: string;
  onItemClick: (item: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeItem, onItemClick }) => {
  const menuItems = [
    { name: 'Overview', icon: 'lucide:layout-dashboard' },
    { name: 'Orders & Shipments', icon: 'lucide:package' },
    { name: 'Delivery Planning', icon: 'lucide:route' },
    { name: 'Pickup Management', icon: 'lucide:map-pin' },
    { name: 'Route Optimization', icon: 'lucide:map' },
    { name: 'Dispatch Management', icon: 'lucide:send' },
    { name: 'Live Tracking', icon: 'lucide:activity' }
  ];

  const resourceItems = [
    { name: 'Drivers', icon: 'lucide:user' },
    { name: 'Fleet Management', icon: 'lucide:truck' }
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

      <nav className="space-y-5 text-sm flex-1 overflow-y-auto">
        <div>
          <p className="px-3 mb-2 text-xs font-semibold text-muted-foreground tracking-wider">OPERATIONS</p>
          <div className="space-y-1">
            {menuItems.map((item) => {
              const isActive = activeItem === item.name;
              return (
                <button
                  key={item.name}
                  onClick={() => onItemClick(item.name)}
                  className={`w-full min-h-10 px-3 rounded-lg flex items-center gap-3 transition-colors text-left ${
                    isActive
                      ? 'bg-secondary text-secondary-foreground font-semibold'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <Icon icon={item.icon} className="text-lg" />
                  {item.name}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="px-3 mb-2 text-xs font-semibold text-muted-foreground tracking-wider">RESOURCES</p>
          <div className="space-y-1">
            {resourceItems.map((item) => {
              const isActive = activeItem === item.name;
              return (
                <button
                  key={item.name}
                  onClick={() => onItemClick(item.name)}
                  className={`w-full min-h-10 px-3 rounded-lg flex items-center gap-3 transition-colors text-left ${
                    isActive
                      ? 'bg-secondary text-secondary-foreground font-semibold'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <Icon icon={item.icon} className="text-lg" />
                  {item.name}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <div className="mt-auto rounded-xl bg-secondary p-4">
        <p className="text-xs font-semibold text-secondary-foreground">DISPATCH WINDOW</p>
        <p className="mt-1 text-lg font-heading font-bold text-secondary-foreground">14 releases today</p>
        <p className="mt-1 text-xs text-muted-foreground">3 require exception review</p>
      </div>
    </aside>
  );
};

// --- HEADER ---
interface HeaderProps {
  searchQuery: string;
  onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Header: React.FC<HeaderProps> = ({ searchQuery, onSearchChange }) => {
  return (
    <header className="h-20 border-b border-border bg-card px-7 flex items-center justify-between sticky top-0 z-10">
      <div className="text-sm text-muted-foreground flex items-center gap-2">
        <span>Operations</span>
        <span className="text-border">/</span>
        <span className="font-medium text-foreground">Dispatch Management</span>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative w-80">
          <Icon icon="lucide:search" className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-lg" />
          <Input
            type="text"
            placeholder="Search dispatch, driver or shipment…"
            value={searchQuery}
            onChange={onSearchChange}
            className="w-full h-11 rounded-lg border border-input pl-10 pr-4 text-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>

        <button className="h-11 w-11 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors relative">
          <Icon icon="lucide:bell" className="text-xl text-foreground" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-destructive rounded-full"></span>
        </button>

        <div className="flex items-center gap-3 border-l border-border pl-4">
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100"
            alt="Ada Okafor"
            className="h-9 w-9 rounded-full object-cover border border-border"
          />
          <div className="hidden md:block">
            <p className="text-xs font-semibold text-foreground">Ada Okafor</p>
            <p className="text-[10px] text-muted-foreground">Logistics Manager</p>
          </div>
        </div>
      </div>
    </header>
  );
};

// --- STAT CARD ---
interface StatCardProps {
  title: string;
  value: string | number;
  subtext: string;
  subtextColorClass?: string;
  isPrimary?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, subtext, subtextColorClass = 'text-muted-foreground', isPrimary = false }) => {
  if (isPrimary) {
    return (
      <div className="rounded-xl bg-primary text-primary-foreground p-5 shadow-sm flex flex-col justify-between">
        <div>
          <p className="text-xs font-semibold opacity-80">{title}</p>
          <p className="mt-2 text-3xl font-heading font-bold">{value}</p>
        </div>
        <p className="mt-3 text-xs opacity-90 flex items-center gap-1">
          <Icon icon="lucide:trending-up" className="text-sm" />
          {subtext}
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm flex flex-col justify-between">
      <div>
        <p className="text-xs text-muted-foreground font-medium">{title}</p>
        <p className="mt-2 text-3xl font-heading font-bold text-foreground">{value}</p>
      </div>
      <p className={`mt-3 text-xs font-semibold ${subtextColorClass}`}>
        {subtext}
      </p>
    </div>
  );
};

// --- DISPATCH CARD ---
interface DispatchCardProps {
  dispatch: Dispatch;
  onAssignClick: (dispatch: Dispatch) => void;
  onCardClick: (dispatch: Dispatch) => void;
}

const DispatchCard: React.FC<DispatchCardProps> = ({ dispatch, onAssignClick, onCardClick }) => {
  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'High':
        return <span className="rounded-full bg-accent text-accent-foreground px-2 py-0.5 text-[10px] font-bold">High</span>;
      case 'Priority':
        return <span className="rounded-full bg-secondary text-secondary-foreground px-2 py-0.5 text-[10px] font-bold">Priority</span>;
      default:
        return <span className="rounded-full bg-muted text-muted-foreground px-2 py-0.5 text-[10px] font-medium">{priority}</span>;
    }
  };

  return (
    <article className="rounded-lg border border-border bg-card p-3 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between min-h-[180px]">
      <div>
        <div className="flex justify-between items-start gap-2">
          <button
            onClick={() => onCardClick(dispatch)}
            className="text-xs font-bold text-primary hover:underline text-left"
          >
            {dispatch.id}
          </button>
          {getPriorityBadge(dispatch.priority)}
        </div>

        <h4 className="mt-2 text-sm font-semibold text-foreground line-clamp-1">{dispatch.title}</h4>
        <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{dispatch.loadDetails}</p>
        <p className="mt-1 text-[11px] text-muted-foreground font-medium flex items-center gap-1">
          <Icon icon="lucide:map-pin" className="text-xs" />
          {dispatch.zone} {dispatch.weight ? `· ${dispatch.weight}` : ''} {dispatch.volume ? `· ${dispatch.volume}` : ''}
        </p>
      </div>

      <div className="mt-3 border-t border-border pt-3 text-xs">
        <div className="flex justify-between text-muted-foreground mb-1">
          <span>Departure</span>
          <span className="font-semibold text-foreground">{dispatch.departureDay} · {dispatch.departureTime}</span>
        </div>

        {dispatch.status === 'ready_for_assignment' && (
          <div className="space-y-2">
            <p className="text-destructive font-semibold text-[11px] flex items-center gap-1">
              <Icon icon="lucide:alert-circle" className="text-xs" />
              Awaiting assignment
            </p>
            <button
              onClick={() => onAssignClick(dispatch)}
              className="w-full min-h-9 rounded-lg bg-primary text-primary-foreground flex items-center justify-center gap-1 text-xs font-semibold hover:bg-primary/90 transition-colors"
            >
              <Icon icon="lucide:user-plus" />
              Assign resources
            </button>
          </div>
        )}

        {dispatch.status === 'assigned' && (
          <div className="bg-secondary/50 p-2 rounded-md">
            <p className="font-semibold text-secondary-foreground flex items-center gap-1">
              <Icon icon="lucide:user" className="text-xs" />
              {dispatch.driver}
            </p>
            <p className="text-[10px] text-muted-foreground flex items-center gap-1 mt-0.5">
              <Icon icon="lucide:truck" className="text-xs" />
              {dispatch.vehicle}
            </p>
          </div>
        )}

        {dispatch.status === 'awaiting_pickup' && (
          <div>
            <p className="font-semibold text-foreground flex items-center gap-1">
              <Icon icon="lucide:user" className="text-xs" />
              {dispatch.driver}
            </p>
            <p className="mt-1 text-[11px] text-amber-600 font-medium flex items-center gap-1">
              <Icon icon="lucide:clock" className="text-xs" />
              {dispatch.progressText || 'Awaiting pickup'}
            </p>
          </div>
        )}

        {dispatch.status === 'collecting' && (
          <div>
            <p className="font-semibold text-foreground flex items-center gap-1">
              <Icon icon="lucide:user" className="text-xs" />
              {dispatch.driver}
            </p>
            <p className="mt-1 text-[11px] text-primary font-semibold flex items-center gap-1">
              <Icon icon="lucide:package-check" className="text-xs" />
              {dispatch.progressText}
            </p>
          </div>
        )}

        {dispatch.status === 'out_for_delivery' && (
          <div>
            <p className="font-semibold text-foreground flex items-center gap-1">
              <Icon icon="lucide:user" className="text-xs" />
              {dispatch.driver}
            </p>
            <p className="mt-1 text-[11px] text-tertiary font-semibold flex items-center gap-1">
              <Icon icon="lucide:navigation" className="text-xs" />
              {dispatch.progressText}
            </p>
          </div>
        )}

        {dispatch.status === 'completed' && (
          <div className="mt-1 text-[11px] text-tertiary font-semibold flex items-center gap-1">
            <Icon icon="lucide:check-circle" className="text-xs" />
            {dispatch.completedDetails}
          </div>
        )}

        {dispatch.status === 'exception' && (
          <div className="mt-1 text-[11px] text-destructive font-semibold flex flex-col gap-0.5">
            <span className="flex items-center gap-1">
              <Icon icon="lucide:alert-triangle" className="text-xs" />
              Exception Triggered
            </span>
            <span className="text-muted-foreground font-normal text-[10px] line-clamp-1">
              {dispatch.exceptionReason}
            </span>
          </div>
        )}
      </div>
    </article>
  );
};

// --- KANBAN COLUMN ---
interface KanbanColumnProps {
  title: string;
  count: number;
  dispatches: Dispatch[];
  onAssignClick: (dispatch: Dispatch) => void;
  onCardClick: (dispatch: Dispatch) => void;
  accentColor?: string;
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({ title, count, dispatches, onAssignClick, onCardClick, accentColor = 'bg-card' }) => {
  return (
    <div className="flex flex-col min-w-[280px] max-w-[320px] bg-muted/40 rounded-xl p-3 border border-border/60">
      <div className="flex justify-between items-center mb-3 px-1">
        <h3 className="text-xs font-heading font-bold text-foreground tracking-wide uppercase flex items-center gap-1.5">
          {title}
        </h3>
        <Badge className={`rounded-full ${accentColor} px-2 py-0.5 text-xs font-bold shadow-sm`}>
          {count}
        </Badge>
      </div>

      <div className="space-y-3 overflow-y-auto max-h-[calc(100vh-380px)] pr-1 custom-scrollbar flex-1">
        {dispatches.length === 0 ? (
          <div className="h-24 border border-dashed border-border rounded-lg flex flex-col items-center justify-center text-muted-foreground text-xs p-4 text-center">
            <Icon icon="lucide:inbox" className="text-lg mb-1 opacity-60" />
            No dispatches in this stage
          </div>
        ) : (
          dispatches.map((dispatch) => (
            <DispatchCard
              key={dispatch.id}
              dispatch={dispatch}
              onAssignClick={onAssignClick}
              onCardClick={onCardClick}
            />
          ))
        )}
      </div>
    </div>
  );
};

// --- KANBAN BOARD ---
interface KanbanBoardProps {
  dispatches: Dispatch[];
  onAssignClick: (dispatch: Dispatch) => void;
  onCardClick: (dispatch: Dispatch) => void;
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({ dispatches, onAssignClick, onCardClick }) => {
  const columns = [
    { id: 'ready_for_assignment', title: 'Ready for assignment', accent: 'bg-card text-foreground' },
    { id: 'assigned', title: 'Assigned', accent: 'bg-card text-foreground' },
    { id: 'awaiting_pickup', title: 'Awaiting pickup', accent: 'bg-card text-foreground' },
    { id: 'collecting', title: 'Collecting', accent: 'bg-card text-foreground' },
    { id: 'out_for_delivery', title: 'Out for delivery', accent: 'bg-card text-foreground' },
    { id: 'completed', title: 'Completed', accent: 'bg-card text-foreground' },
    { id: 'exception', title: 'Exception', accent: 'bg-destructive text-destructive-foreground' }
  ];

  return (
    <div className="flex gap-4 overflow-x-auto pb-4 pt-1 px-1 snap-x">
      {columns.map((col) => {
        const colDispatches = dispatches.filter((d) => d.status === col.id);
        return (
          <div key={col.id} className="snap-start">
            <KanbanColumn
              title={col.title}
              count={colDispatches.length}
              dispatches={colDispatches}
              onAssignClick={onAssignClick}
              onCardClick={onCardClick}
              accentColor={col.accent}
            />
          </div>
        );
      })}
    </div>
  );
};

// --- DISPATCH TABLE ---
interface DispatchTableProps {
  dispatches: Dispatch[];
  onAssignClick: (dispatch: Dispatch) => void;
  onCardClick: (dispatch: Dispatch) => void;
}

const DispatchTable: React.FC<DispatchTableProps> = ({ dispatches, onAssignClick, onCardClick }) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ready_for_assignment':
        return <Badge className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">Ready</Badge>;
      case 'assigned':
        return <Badge className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">Assigned</Badge>;
      case 'awaiting_pickup':
        return <Badge className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">Awaiting Pickup</Badge>;
      case 'collecting':
        return <Badge className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">Collecting</Badge>;
      case 'out_for_delivery':
        return <Badge className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">Out for Delivery</Badge>;
      case 'completed':
        return <Badge className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-slate-50 text-slate-700 border border-slate-200">Completed</Badge>;
      case 'exception':
        return <Badge className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">Exception</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="overflow-x-auto border border-border rounded-xl bg-card">
      <Table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-muted/50 border-b border-border text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            <th className="p-4">Dispatch ID</th>
            <th className="p-4">Title & Load</th>
            <th className="p-4">Zone</th>
            <th className="p-4">Driver / Vehicle</th>
            <th className="p-4">Departure</th>
            <th className="p-4">Status</th>
            <th className="p-4 text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border text-sm">
          {dispatches.length === 0 ? (
            <tr>
              <td colSpan={7} className="p-8 text-center text-muted-foreground">
                No dispatches found matching the filters.
              </td>
            </tr>
          ) : (
            dispatches.map((dispatch) => (
              <tr key={dispatch.id} className="hover:bg-muted/30 transition-colors">
                <td className="p-4 font-bold text-primary">
                  <button onClick={() => onCardClick(dispatch)} className="hover:underline">
                    {dispatch.id}
                  </button>
                </td>
                <td className="p-4">
                  <p className="font-semibold text-foreground">{dispatch.title}</p>
                  <p className="text-xs text-muted-foreground">{dispatch.loadDetails}</p>
                </td>
                <td className="p-4 text-muted-foreground font-medium">{dispatch.zone}</td>
                <td className="p-4">
                  {dispatch.driver ? (
                    <div>
                      <p className="font-semibold text-foreground">{dispatch.driver}</p>
                      <p className="text-xs text-muted-foreground">{dispatch.vehicle}</p>
                    </div>
                  ) : (
                    <span className="text-xs text-destructive font-semibold">Unassigned</span>
                  )}
                </td>
                <td className="p-4 text-muted-foreground">{dispatch.departureDay} · {dispatch.departureTime}</td>
                <td className="p-4">{getStatusBadge(dispatch.status)}</td>
                <td className="p-4 text-right">
                  {dispatch.status === 'ready_for_assignment' ? (
                    <button
                      onClick={() => onAssignClick(dispatch)}
                      className="px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors"
                    >
                      Assign
                    </button>
                  ) : (
                    <button
                      onClick={() => onCardClick(dispatch)}
                      className="px-3 py-1.5 rounded-lg border border-border text-foreground text-xs font-semibold hover:bg-muted transition-colors"
                    >
                      Details
                    </button>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </div>
  );
};

// --- ASSIGNMENT MODAL ---
interface AssignModalProps {
  isOpen: boolean;
  onClose: () => void;
  dispatch: Dispatch | null;
  onAssign: (driver: string, vehicle: string) => void;
}

const AssignModal: React.FC<AssignModalProps> = ({ isOpen, onClose, dispatch, onAssign }) => {
  const [selectedDriver, setSelectedDriver] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState('');

  useEffect(() => {
    if (isOpen) {
      setSelectedDriver('');
      setSelectedVehicle('');
    }
  }, [isOpen]);

  if (!isOpen || !dispatch) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDriver || !selectedVehicle) return;
    onAssign(selectedDriver, selectedVehicle);
  };

  return (
    <Modal onClose={onClose} label="Assign Resources">
      <div className="bg-card rounded-xl border border-border w-full max-w-md p-6 shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-heading font-bold text-foreground">Assign Resources</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <Icon icon="lucide:x" className="text-xl" />
          </button>
        </div>

        <div className="mb-4 p-3 bg-secondary rounded-lg">
          <p className="text-xs font-bold text-primary">{dispatch.id}</p>
          <p className="text-sm font-semibold text-foreground mt-1">{dispatch.title}</p>
          <p className="text-xs text-muted-foreground mt-0.5">{dispatch.loadDetails}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">Select Driver</label>
            <Select
              value={selectedDriver}
              onChange={(e) => {
                setSelectedDriver(e.target.value);
                const driverObj = DRIVERS.find(d => d.name === e.target.value);
                if (driverObj) {
                  // Auto-fill vehicle based on driver selection
                  const vehicleName = driverObj.vehicle.split(' (')[0];
                  setSelectedVehicle(vehicleName);
                }
              }}
              required
              className="w-full h-11 rounded-lg border border-input px-3 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">-- Choose Driver --</option>
              {DRIVERS.map((d) => (
                <option key={d.name} value={d.name}>
                  {d.name} ({d.vehicle})
                </option>
              ))}
            </Select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">Vehicle Assignment</label>
            <Input
              type="text"
              value={selectedVehicle}
              onChange={(e) => setSelectedVehicle(e.target.value)}
              placeholder="e.g. Van 12"
              required
              className="w-full h-11 rounded-lg border border-input px-3 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-11 rounded-lg border border-border text-sm font-semibold hover:bg-muted transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!selectedDriver || !selectedVehicle}
              className="flex-1 h-11 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              Confirm Assignment
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

// --- DETAILS MODAL ---
interface DetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  dispatch: Dispatch | null;
}

const DetailsModal: React.FC<DetailsModalProps> = ({ isOpen, onClose, dispatch }) => {
  if (!isOpen || !dispatch) return null;

  return (
    <Modal onClose={onClose} label="Dispatch Board">
      <div className="bg-card rounded-xl border border-border w-full max-w-lg p-6 shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <div>
            <span className="text-xs font-bold text-primary">{dispatch.id}</span>
            <h3 className="text-lg font-heading font-bold text-foreground mt-0.5">{dispatch.title}</h3>
          </div>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <Icon icon="lucide:x" className="text-xl" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4 bg-muted/50 p-4 rounded-lg text-sm">
            <div>
              <p className="text-xs text-muted-foreground">Status</p>
              <p className="font-semibold text-foreground capitalize mt-0.5">
                {dispatch.status.replace(/_/g, ' ')}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Priority</p>
              <p className="font-semibold text-foreground mt-0.5">{dispatch.priority}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Zone</p>
              <p className="font-semibold text-foreground mt-0.5">{dispatch.zone}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Departure Time</p>
              <p className="font-semibold text-foreground mt-0.5">{dispatch.departureDay} · {dispatch.departureTime}</p>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Load Details</h4>
            <div className="border border-border rounded-lg p-3 space-y-1 text-sm">
              <p className="text-foreground font-medium">{dispatch.loadDetails}</p>
              <p className="text-xs text-muted-foreground">Weight: {dispatch.weight}</p>
              {dispatch.volume && <p className="text-xs text-muted-foreground">Volume/Type: {dispatch.volume}</p>}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Resource Assignment</h4>
            <div className="border border-border rounded-lg p-3 text-sm">
              {dispatch.driver ? (
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-bold">
                    {dispatch.driver.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{dispatch.driver}</p>
                    <p className="text-xs text-muted-foreground">{dispatch.vehicle}</p>
                  </div>
                </div>
              ) : (
                <p className="text-destructive font-semibold text-xs flex items-center gap-1">
                  <Icon icon="lucide:alert-circle" />
                  No driver or vehicle assigned yet.
                </p>
              )}
            </div>
          </div>

          {dispatch.status === 'exception' && (
            <div className="bg-rose-50 border border-rose-200 rounded-lg p-3 text-sm text-rose-800">
              <p className="font-semibold flex items-center gap-1">
                <Icon icon="lucide:alert-triangle" />
                Exception Details
              </p>
              <p className="mt-1 text-xs">{dispatch.exceptionReason}</p>
            </div>
          )}

          {dispatch.status === 'completed' && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3 text-sm text-emerald-800">
              <p className="font-semibold flex items-center gap-1">
                <Icon icon="lucide:check-circle" />
                Completion Details
              </p>
              <p className="mt-1 text-xs">{dispatch.completedDetails}</p>
            </div>
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
          >
            Close Details
          </button>
        </div>
      </div>
    </Modal>
  );
};

// --- ADVANCED FILTERS MODAL ---
interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedZone: string;
  setSelectedZone: (zone: string) => void;
  selectedPriority: string;
  setSelectedPriority: (priority: string) => void;
  selectedDate: string;
  setSelectedDate: (date: string) => void;
  onReset: () => void;
}

const FilterModal: React.FC<FilterModalProps> = ({
  isOpen,
  onClose,
  selectedZone,
  setSelectedZone,
  selectedPriority,
  setSelectedPriority,
  selectedDate,
  setSelectedDate,
  onReset
}) => {
  if (!isOpen) return null;

  return (
    <Modal onClose={onClose} label="Advanced Filters">
      <div className="bg-card rounded-xl border border-border w-full max-w-md p-6 shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-heading font-bold text-foreground">Advanced Filters</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <Icon icon="lucide:x" className="text-xl" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">Geographical Zone</label>
            <Select
              value={selectedZone}
              onChange={(e) => setSelectedZone(e.target.value)}
              className="w-full h-11 rounded-lg border border-input px-3 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {ZONES.map((zone) => (
                <option key={zone} value={zone}>
                  {zone}
                </option>
              ))}
            </Select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">Priority Level</label>
            <Select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="w-full h-11 rounded-lg border border-input px-3 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {PRIORITIES.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </Select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">Date Range</label>
            <Select
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full h-11 rounded-lg border border-input px-3 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {DATES.map((date) => (
                <option key={date} value={date}>
                  {date}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={() => {
              onReset();
              onClose();
            }}
            className="flex-1 h-11 rounded-lg border border-border text-sm font-semibold hover:bg-muted transition-colors"
          >
            Reset All
          </button>
          <button
            onClick={onClose}
            className="flex-1 h-11 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </Modal>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const DispatchBoard: React.FC = () => {
  // State Variables
  const [currentView, setCurrentView] = useState<'board' | 'table'>('board');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedZone, setSelectedZone] = useState('All Lagos zones');
  const [selectedPriority, setSelectedPriority] = useState('all');
  const [selectedDate, setSelectedDate] = useState('Today');
  const [dispatches, setDispatches] = useState<Dispatch[]>(INITIAL_DISPATCHES);
  const [activeSidebarItem, setActiveSidebarItem] = useState('Dispatch Management');
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

  // Additional UI States
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [selectedDispatchForAssignment, setSelectedDispatchForAssignment] = useState<Dispatch | null>(null);
  const [selectedDispatchDetails, setSelectedDispatchDetails] = useState<Dispatch | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [isExporting, setIsExporting] = useState(false);

  // Toast Helper
  const showToast = (message: string, type: 'success' | 'info' | 'warning' | 'error' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  // Event Handlers
  const handleViewChange = (view: 'board' | 'table') => {
    setCurrentView(view);
    showToast(`Switched to ${view} view`, 'info');
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleExportBoard = () => {
    setIsExporting(true);
    showToast('Preparing dispatch board export...', 'info');
    setTimeout(() => {
      setIsExporting(false);
      showToast('Dispatch board exported successfully as CSV!', 'success');
    }, 1200);
  };

  const handleAssignResources = (dispatch: Dispatch) => {
    setSelectedDispatchForAssignment(dispatch);
    setIsAssignModalOpen(true);
  };

  const handleDispatchClick = (dispatch: Dispatch) => {
    setSelectedDispatchDetails(dispatch);
    setIsDetailsModalOpen(true);
  };

  const handleFilterToggle = () => {
    setIsFilterModalOpen(!isFilterModalOpen);
  };

  const handleAssignSubmit = (driver: string, vehicle: string) => {
    if (!selectedDispatchForAssignment) return;

    setDispatches((prev) =>
      prev.map((d) =>
        d.id === selectedDispatchForAssignment.id
          ? {
              ...d,
              status: 'assigned',
              driver,
              vehicle,
              progressText: 'Assigned to driver'
            }
          : d
      )
    );

    setIsAssignModalOpen(false);
    showToast(`Assigned ${driver} (${vehicle}) to ${selectedDispatchForAssignment.id}`, 'success');
    setSelectedDispatchForAssignment(null);
  };

  const handleResetFilters = () => {
    setSelectedZone('All Lagos zones');
    setSelectedPriority('all');
    setSelectedDate('Today');
    setSearchQuery('');
    showToast('Filters reset to default', 'info');
  };

  const weekday = lagosToday().getDay();

  // Filtered Dispatches
  const filteredDispatches = useMemo(() => {
    return dispatches.filter((dispatch) => {
      // Search Query Filter
      const matchesSearch =
        dispatch.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dispatch.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (dispatch.driver && dispatch.driver.toLowerCase().includes(searchQuery.toLowerCase())) ||
        dispatch.zone.toLowerCase().includes(searchQuery.toLowerCase());

      // Zone Filter
      const matchesZone =
        selectedZone === 'All Lagos zones' ||
        dispatch.zone.toLowerCase().includes(selectedZone.toLowerCase());

      // Priority Filter
      const matchesPriority =
        selectedPriority === 'all' ||
        dispatch.priority.toLowerCase() === selectedPriority.toLowerCase();

      const matchesDate = matchesSampleDay(dispatch.departureDay, selectedDate, weekday);

      return matchesSearch && matchesZone && matchesPriority && matchesDate;
    });
  }, [dispatches, searchQuery, selectedZone, selectedPriority, selectedDate, weekday]);

  // Stats calculation
  const stats = useMemo(() => {
    const ready = filteredDispatches.filter((d) => d.status === 'ready_for_assignment').length;
    const inExecution = filteredDispatches.filter(
      (d) => ['assigned', 'awaiting_pickup', 'collecting', 'out_for_delivery'].includes(d.status)
    ).length;
    const exceptions = filteredDispatches.filter((d) => d.status === 'exception').length;
    const completed = filteredDispatches.filter((d) => d.status === 'completed').length;

    return { ready, inExecution, exceptions, completed };
  }, [filteredDispatches]);

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative text-foreground">
      {/* Toast Notifications */}
      <NotificationRegion className="fixed bottom-5 right-5 z-50 space-y-2">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`flex items-center gap-2 px-4 py-3 rounded-lg shadow-lg text-sm font-semibold text-white animate-slide-in ${
              toast.type === 'success'
                ? 'bg-emerald-600'
                : toast.type === 'error'
                ? 'bg-rose-600'
                : toast.type === 'warning'
                ? 'bg-amber-600'
                : 'bg-blue-600'
            }`}
          >
            <Icon
              icon={
                toast.type === 'success'
                  ? 'lucide:check-circle'
                  : toast.type === 'error'
                  ? 'lucide:alert-octagon'
                  : toast.type === 'warning'
                  ? 'lucide:alert-triangle'
                  : 'lucide:info'
              }
              className="text-lg"
            />
            {toast.message}
          </div>
        ))}
      </NotificationRegion>

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar activeItem={activeSidebarItem} onItemClick={setActiveSidebarItem} />

        {/* Main Content Area */}
        <main className="flex-1 overflow-hidden flex flex-col">
          {/* Header */}
          <Header searchQuery={searchQuery} onSearchChange={handleSearch} />

          {/* Dashboard Content */}
          <div className="p-7 max-w-[1800px] w-full mx-auto space-y-6 flex-1 overflow-y-auto">
            {/* Title & Actions */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-primary tracking-wider">EXECUTION CONTROL</p>
                <h1 className="mt-1 text-2xl font-heading font-bold text-balance">Dispatch Board</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  Assign people and vehicles, monitor field execution, and triage dispatch exceptions across Lagos.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleExportBoard}
                  disabled={isExporting}
                  className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold flex items-center gap-2 hover:bg-muted transition-colors disabled:opacity-50"
                >
                  <Icon icon={isExporting ? 'lucide:loader-2' : 'lucide:download'} className={isExporting ? 'animate-spin' : ''} />
                  {isExporting ? 'Exporting...' : 'Export board'}
                </button>

                <div className="flex rounded-lg border border-border overflow-hidden bg-card">
                  <button
                    onClick={() => handleViewChange('board')}
                    className={`min-h-11 px-4 text-sm font-semibold flex items-center gap-2 transition-colors ${
                      currentView === 'board'
                        ? 'bg-secondary text-secondary-foreground'
                        : 'hover:bg-muted text-muted-foreground'
                    }`}
                  >
                    <Icon icon="lucide:columns-3" />
                    Board
                  </button>
                  <button
                    onClick={() => handleViewChange('table')}
                    className={`min-h-11 px-4 text-sm font-semibold flex items-center gap-2 transition-colors ${
                      currentView === 'table'
                        ? 'bg-secondary text-secondary-foreground'
                        : 'hover:bg-muted text-muted-foreground'
                    }`}
                  >
                    <Icon icon="lucide:list" />
                    Table
                  </button>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                title="Ready for release"
                value={stats.ready}
                subtext={selectedDate}
                subtextColorClass="text-tertiary"
              />
              <StatCard
                title="In field execution"
                value={stats.inExecution}
                subtext={selectedDate}
                subtextColorClass="text-primary"
              />
              <StatCard
                title="Open exceptions"
                value={stats.exceptions}
                subtext={selectedDate}
                subtextColorClass="text-destructive"
              />
              <StatCard
                title="Completed"
                value={stats.completed}
                subtext={selectedDate}
                isPrimary
              />
            </div>

            {/* Filter Bar */}
            <div className="rounded-xl border border-border bg-card overflow-hidden shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 border-b border-border">
                <div className="flex flex-wrap items-center gap-2">
                  {/* Date Filter */}
                  <div className="relative">
                    <Select
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="h-10 rounded-lg bg-secondary text-secondary-foreground px-3 text-sm font-semibold appearance-none pr-8 focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      {DATES.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </Select>
                    <Icon icon="lucide:chevron-down" className="absolute right-2.5 top-1/2 -translate-y-1/2 text-secondary-foreground pointer-events-none" />
                  </div>

                  {/* Zone Filter */}
                  <div className="relative">
                    <Select
                      value={selectedZone}
                      onChange={(e) => setSelectedZone(e.target.value)}
                      className="h-10 rounded-lg border border-border px-3 text-sm appearance-none pr-8 bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      {ZONES.map((z) => (
                        <option key={z} value={z}>
                          {z}
                        </option>
                      ))}
                    </Select>
                    <Icon icon="lucide:chevron-down" className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                  </div>

                  {/* Priority Filter */}
                  <div className="relative">
                    <Select
                      value={selectedPriority}
                      onChange={(e) => setSelectedPriority(e.target.value)}
                      className="h-10 rounded-lg border border-border px-3 text-sm appearance-none pr-8 bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      {PRIORITIES.map((p) => (
                        <option key={p.value} value={p.value}>
                          {p.label}
                        </option>
                      ))}
                    </Select>
                    <Icon icon="lucide:chevron-down" className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                  </div>

                  {/* More Filters Button */}
                  <button
                    onClick={handleFilterToggle}
                    className="h-10 rounded-lg border border-border px-3 text-sm flex items-center gap-2 hover:bg-muted transition-colors"
                  >
                    <Icon icon="lucide:sliders-horizontal" />
                    More filters
                  </button>

                  {/* Reset Button */}
                  {(selectedZone !== 'All Lagos zones' || selectedPriority !== 'all' || selectedDate !== 'Today' || searchQuery !== '') && (
                    <button
                      onClick={handleResetFilters}
                      className="h-10 px-3 text-sm text-destructive font-semibold hover:underline flex items-center gap-1"
                    >
                      <Icon icon="lucide:rotate-ccw" />
                      Reset
                    </button>
                  )}
                </div>

                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Updated just now · Live operational view
                </p>
              </div>

              {/* Main View Render */}
              <div className="p-4 bg-muted/30">
                {currentView === 'board' ? (
                  <KanbanBoard
                    dispatches={filteredDispatches}
                    onAssignClick={handleAssignResources}
                    onCardClick={handleDispatchClick}
                  />
                ) : (
                  <DispatchTable
                    dispatches={filteredDispatches}
                    onAssignClick={handleAssignResources}
                    onCardClick={handleDispatchClick}
                  />
                )}
              </div>
            </div>

            {/* Bottom Table View Alternative (Only shown in Board view for quick reference) */}
            {currentView === 'board' && (
              <section className="rounded-xl border border-border bg-card overflow-hidden shadow-sm">
                <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-heading font-semibold">Table view alternative</h2>
                    <p className="text-sm text-muted-foreground">
                      Compact operational list for bulk review and dispatch handover.
                    </p>
                  </div>
                  <button
                    onClick={() => setCurrentView('table')}
                    className="text-sm text-primary font-semibold hover:underline flex items-center gap-1 self-start sm:self-auto"
                  >
                    Open full dispatch table
                    <Icon icon="lucide:arrow-right" />
                  </button>
                </div>
              </section>
            )}
          </div>
        </main>
      </div>

      {/* Modals */}
      <AssignModal
        isOpen={isAssignModalOpen}
        onClose={() => setIsAssignModalOpen(false)}
        dispatch={selectedDispatchForAssignment}
        onAssign={handleAssignSubmit}
      />

      <DetailsModal
        isOpen={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
        dispatch={selectedDispatchDetails}
      />

      <FilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        selectedZone={selectedZone}
        setSelectedZone={setSelectedZone}
        selectedPriority={selectedPriority}
        setSelectedPriority={setSelectedPriority}
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
        onReset={handleResetFilters}
      />
    </div>
  );
};

export default DispatchBoard;