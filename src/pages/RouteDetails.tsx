import { Badge, Textarea } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';

// ==========================================
// TYPES & INTERFACES
// ==========================================

interface Stop {
  id: number;
  name: string;
  type: 'Start' | 'Pickup' | 'Delivery';
  eta: string;
  details: string;
  badgeColor: 'primary' | 'accent' | 'tertiary';
  isEtaWarning?: boolean;
  isDetailWarning?: boolean;
}

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

interface HeaderProps {
  onRecalculate: () => void;
  onReorder: () => void;
  onApprove: () => void;
  isRecalculating: boolean;
  routeStatus: string;
}

interface RouteHeaderProps {
  routeStatus: string;
}

interface RouteMapProps {
  isRecalculating: boolean;
  stops: Stop[];
}

interface StopTimelineProps {
  stops: Stop[];
}

interface AssignedProposalProps {
  onAssign: () => void;
  routeStatus: string;
}

interface RouteWarningsProps {
  onResolveWarning: (warningId: string) => void;
  warnings: Array<{ id: string; title: string; desc: string; icon: string }>;
}

interface OperationalNotesProps {
  note: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onSave: () => void;
  isSaving: boolean;
}

interface ApprovalSafeguardProps {
  onAssign: () => void;
  routeStatus: string;
}

interface Notification {
  id: string;
  message: string;
  type: 'success' | 'info';
}

// ==========================================
// SUB-COMPONENTS
// ==========================================

const Sidebar: React.FC<SidebarProps> = ({ currentTab, setCurrentTab }) => {
  return (
    <aside className="w-64 shrink-0 border-r border-gray-200 bg-white p-4 flex flex-col justify-between min-h-screen">
      <div>
        <div className="flex items-center gap-3 px-2 mb-7">
          <div className="h-10 w-10 rounded-xl bg-[#5B35F5] text-white flex items-center justify-center font-sans font-bold text-lg">
            C
          </div>
          <div>
            <p className="font-sans font-bold text-gray-900">CADNA MART</p>
            <p className="text-xs text-gray-500">Logistics Portal</p>
          </div>
        </div>
        <nav className="space-y-1 text-sm">
          <button
            onClick={() => setCurrentTab('Overview')}
            className={`w-full min-h-10 px-3 flex items-center gap-3 rounded-lg transition-colors ${
              currentTab === 'Overview'
                ? 'bg-[#F6F2FF] text-[#24134F] font-semibold'
                : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            <Icon icon="lucide:layout-dashboard" className="w-4 h-4" />
            Overview
          </button>
          <button
            onClick={() => setCurrentTab('Route Optimization')}
            className={`w-full min-h-11 px-3 flex items-center gap-3 rounded-lg transition-colors ${
              currentTab === 'Route Optimization'
                ? 'bg-[#F6F2FF] text-[#24134F] font-semibold'
                : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            <Icon icon="lucide:map" className="w-4 h-4" />
            Route Optimization
          </button>
          <button
            onClick={() => setCurrentTab('Live Tracking')}
            className={`w-full min-h-10 px-3 flex items-center gap-3 rounded-lg transition-colors ${
              currentTab === 'Live Tracking'
                ? 'bg-[#F6F2FF] text-[#24134F] font-semibold'
                : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            <Icon icon="lucide:activity" className="w-4 h-4" />
            Live Tracking
          </button>
        </nav>
      </div>
      <div className="p-2 border-t border-gray-100 pt-4">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-700">
            DS
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-900">Dispatcher Station</p>
            <p className="text-[10px] text-gray-500">Ikeja Hub #4</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({
  onRecalculate,
  onReorder,
  onApprove,
  isRecalculating,
  routeStatus,
}) => {
  return (
    <header className="h-20 border-b border-gray-200 bg-white px-7 flex items-center justify-between">
      <div className="text-sm text-gray-500">
        <span className="text-[#5B35F5] font-medium cursor-pointer hover:underline">Route optimization</span>
        <span className="px-2">/</span>
        <span className="font-medium text-gray-900">Route details</span>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onRecalculate}
          disabled={isRecalculating}
          className="min-h-11 rounded-lg border border-gray-200 px-4 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2 disabled:opacity-50"
        >
          {isRecalculating ? (
            <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
          ) : (
            <Icon icon="lucide:refresh-cw" className="w-4 h-4" />
          )}
          Recalculate
        </button>
        <button
          onClick={onReorder}
          className="min-h-11 rounded-lg border border-gray-200 px-4 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2"
        >
          <Icon icon="lucide:arrow-up-down" className="w-4 h-4" />
          Reorder stops
        </button>
        <button
          onClick={onApprove}
          disabled={routeStatus.includes('Approved') || routeStatus.includes('Dispatched')}
          className="min-h-11 rounded-lg bg-[#5B35F5] text-white px-4 text-sm font-semibold hover:bg-[#4924dd] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          <Icon icon="lucide:check-circle" className="w-4 h-4" />
          {routeStatus.includes('Approved') || routeStatus.includes('Dispatched') ? 'Approved' : 'Approve route'}
        </button>
      </div>
    </header>
  );
};

const RouteHeader: React.FC<RouteHeaderProps> = ({ routeStatus }) => {
  const getStatusBadgeClass = () => {
    if (routeStatus.includes('Dispatched')) {
      return 'bg-green-100 text-green-800';
    }
    if (routeStatus.includes('Approved')) {
      return 'bg-blue-100 text-blue-800';
    }
    return 'bg-[#F6F2FF] text-[#24134F]';
  };

  return (
    <div className="flex justify-between items-start mb-6">
      <div>
        <button className="text-sm text-[#5B35F5] font-semibold flex items-center gap-1 hover:underline">
          <Icon icon="lucide:arrow-left" className="w-4 h-4" />
          Route comparison
        </button>
        <div className="mt-3 flex gap-3 items-center">
          <h1 className="text-2xl font-sans font-bold text-gray-900">Route RT-LAG-1187</h1>
          <span className={`rounded-full px-3 py-1 text-sm font-semibold transition-all duration-300 ${getStatusBadgeClass()}`}>
            {routeStatus}
          </span>
        </div>
        <p className="mt-2 text-sm text-gray-500">
          PLAN-24019 · Ikeja → Maryland → Gbagada → Lekki → Ajah · Created 08:18 WAT
        </p>
      </div>
      <div className="text-right">
        <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Data integrity</p>
        <p className="mt-1 text-sm font-semibold text-amber-600 flex items-center gap-1 justify-end">
          <Icon icon="lucide:alert-triangle" className="w-4 h-4" />
          Estimated route model · telemetry not connected
        </p>
      </div>
    </div>
  );
};

const RouteMap: React.FC<RouteMapProps> = ({ isRecalculating, stops }) => {
  return (
    <div className="rounded-xl border border-gray-200 bg-white overflow-hidden shadow-sm">
      <div className="p-5 border-b border-gray-200 flex justify-between items-center">
        <div>
          <h2 className="text-lg font-sans font-semibold text-gray-900">Route map</h2>
          <p className="text-xs text-gray-500">Illustrative road-routing pattern; not a verified navigation feed.</p>
        </div>
        <div className="flex gap-2">
          <Badge className="rounded-full bg-[#F6F2FF] text-[#24134F] px-3 py-1 text-xs font-semibold">46.8 km est.</Badge>
          <Badge className="rounded-full bg-[#F6F2FF] text-[#24134F] px-3 py-1 text-xs font-semibold">3h 35m est.</Badge>
        </div>
      </div>
      <div className="h-72 bg-slate-50 relative overflow-hidden flex items-center justify-center">
        {isRecalculating && (
          <div className="absolute inset-0 bg-white/80 z-10 flex flex-col items-center justify-center gap-2 transition-all">
            <Icon icon="lucide:loader-2" className="w-8 h-8 text-[#5B35F5] animate-spin" />
            <p className="text-sm font-semibold text-gray-700">Recalculating optimal path...</p>
          </div>
        )}
        
        {/* Simulated Map Background Grid */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#5B35F5_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        {/* Map Path Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <path
            d="M 100 80 Q 250 120 350 180 T 600 100 T 800 220"
            fill="none"
            stroke="#5B35F5"
            strokeWidth="4"
            strokeDasharray="8 4"
            className="animate-[dash_20s_linear_infinite]"
          />
        </svg>

        {/* Render Stops dynamically on the simulated map */}
        {stops.map((stop, index) => {
          // Map positions based on index to keep layout consistent but dynamic
          const positions = [
            { top: '20%', left: '10%' },
            { top: '35%', left: '28%' },
            { top: '60%', left: '45%' },
            { top: '25%', left: '70%' },
            { top: '70%', left: '85%' },
          ];
          const pos = positions[index] || { top: '50%', left: '50%' };

          const getBadgeColor = (color: string) => {
            switch (color) {
              case 'primary': return 'bg-[#5B35F5] text-white';
              case 'accent': return 'bg-[#FCE7F3] text-[#24134F]';
              case 'tertiary': return 'bg-[#16A34A] text-white';
              default: return 'bg-gray-200 text-gray-800';
            }
          };

          return (
            <div
              key={stop.id}
              style={{ top: pos.top, left: pos.left }}
              className={`absolute rounded-full px-3 py-1.5 text-xs font-bold shadow-md flex items-center gap-1.5 transition-all duration-500 hover:scale-105 ${getBadgeColor(stop.badgeColor)}`}
            >
              <span className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center text-[10px]">
                {index}
              </span>
              {stop.name.split('·')[0].split(',')[0]}
            </div>
          );
        })}

        <div className="absolute bottom-4 left-4 rounded-lg bg-white border border-gray-200 p-2 text-xs shadow-sm flex items-center gap-2">
          <span className="w-3 h-1 bg-[#5B35F5] inline-block rounded"></span>
          <span className="text-gray-600 font-medium">Purple line · estimated road path</span>
        </div>
      </div>
    </div>
  );
};

const StopTimeline: React.FC<StopTimelineProps> = ({ stops }) => {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-lg font-sans font-semibold text-gray-900">Stop timeline</h2>
          <p className="mt-1 text-sm text-gray-500">Estimated plan versus reported progress.</p>
        </div>
        <Badge className="rounded-full bg-[#FCE7F3] text-[#24134F] px-3 py-1 text-xs font-semibold flex items-center gap-1">
          <Icon icon="lucide:wifi-off" className="w-3.5 h-3.5" />
          No live telemetry
        </Badge>
      </div>
      <div className="relative pl-4 border-l-2 border-gray-100 space-y-6 ml-4">
        {stops.map((stop, index) => {
          const getCircleColor = (color: string) => {
            switch (color) {
              case 'primary': return 'bg-[#5B35F5] text-white';
              case 'accent': return 'bg-[#FCE7F3] text-[#24134F]';
              case 'tertiary': return 'bg-[#16A34A] text-white';
              default: return 'bg-gray-200 text-gray-800';
            }
          };

          return (
            <div key={stop.id} className="relative flex gap-4 group">
              {/* Timeline Node Circle */}
              <div className={`absolute -left-[29px] top-0 h-8 w-8 rounded-full flex items-center justify-center font-bold text-sm shadow-sm transition-transform group-hover:scale-110 ${getCircleColor(stop.badgeColor)}`}>
                {index}
              </div>
              
              <div className="flex-1 pb-2">
                <div className="flex justify-between items-start">
                  <p className="text-sm font-semibold text-gray-900 group-hover:text-[#5B35F5] transition-colors">
                    {stop.name}
                  </p>
                  <span className={`text-xs font-medium ${stop.isEtaWarning ? 'text-red-600 font-semibold' : 'text-gray-500'}`}>
                    {stop.eta}
                  </span>
                </div>
                <p className={`mt-1 text-xs ${stop.isDetailWarning ? 'text-red-600 font-semibold' : 'text-gray-500'}`}>
                  {stop.details}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const AssignedProposal: React.FC<AssignedProposalProps> = ({ onAssign, routeStatus }) => {
  const isDispatched = routeStatus.includes('Dispatched');
  return (
    <div className="rounded-xl bg-[#5B35F5] text-white p-5 shadow-md relative overflow-hidden">
      <div className="absolute -right-8 -bottom-8 opacity-10 text-white">
        <Icon icon="lucide:truck" className="w-32 h-32" />
      </div>
      <p className="text-xs font-semibold opacity-80 tracking-wider uppercase">ASSIGNED PROPOSAL</p>
      <h2 className="mt-2 text-xl font-sans font-bold">Van 12 · Michael Eze</h2>
      <p className="mt-1 text-sm opacity-80">1.5T panel van · Dispatch assignment awaits approval</p>
      <div className="grid grid-cols-2 gap-3 mt-5 relative z-10">
        <div className="rounded-lg bg-white/10 backdrop-blur-sm p-3">
          <p className="text-xs text-white/70">Load</p>
          <p className="mt-1 font-bold text-lg">136.0 kg</p>
        </div>
        <div className="rounded-lg bg-white/10 backdrop-blur-sm p-3">
          <p className="text-xs text-white/70">Capacity</p>
          <p className="mt-1 font-bold text-lg">72%</p>
        </div>
      </div>
      {!isDispatched && (
        <button
          onClick={onAssign}
          className="mt-4 w-full min-h-10 rounded-lg bg-white text-[#5B35F5] text-xs font-bold hover:bg-gray-50 transition-colors shadow-sm"
        >
          Quick Dispatch
        </button>
      )}
    </div>
  );
};

const RouteWarnings: React.FC<RouteWarningsProps> = ({ warnings, onResolveWarning }) => {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-sans font-semibold text-gray-900">Route deviations &amp; warnings</h2>
        <Badge className="text-xs bg-red-50 text-red-600 px-2 py-0.5 rounded-full font-semibold">
          {warnings.length} Active
        </Badge>
      </div>
      <div className="space-y-4 text-sm">
        {warnings.length === 0 ? (
          <div className="text-center py-4 text-gray-500 text-xs">
            <Icon icon="lucide:check-circle" className="w-8 h-8 text-green-500 mx-auto mb-2" />
            All warnings resolved!
          </div>
        ) : (
          warnings.map((warning) => (
            <div key={warning.id} className="flex gap-3 items-start group justify-between">
              <div className="flex gap-3 items-start">
                <Icon icon={warning.icon} className="text-red-500 text-lg shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-900">{warning.title}</p>
                  <p className="text-xs text-gray-500">{warning.desc}</p>
                </div>
              </div>
              <button
                onClick={() => onResolveWarning(warning.id)}
                className="text-xs text-gray-400 hover:text-green-600 transition-colors shrink-0 self-center"
                title="Acknowledge / Resolve"
              >
                <Icon icon="lucide:check" className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const OperationalNotes: React.FC<OperationalNotesProps> = ({
  note,
  onChange,
  onSave,
  isSaving,
}) => {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-sans font-semibold text-gray-900">Operational notes</h2>
      <Textarea
        value={note}
        onChange={onChange}
        className="mt-4 w-full h-24 rounded-lg border border-gray-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#5B35F5] focus:border-transparent transition-all"
        placeholder="Add dispatcher note for this route..."
      ></Textarea>
      <button
        onClick={onSave}
        disabled={isSaving}
        className="mt-3 min-h-11 w-full rounded-lg border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
      >
        {isSaving ? (
          <>
            <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
            Saving...
          </>
        ) : (
          <>
            <Icon icon="lucide:save" className="w-4 h-4" />
            Save route note
          </>
        )}
      </button>
    </div>
  );
};

const ApprovalSafeguard: React.FC<ApprovalSafeguardProps> = ({ onAssign, routeStatus }) => {
  const isDispatched = routeStatus.includes('Dispatched');
  return (
    <div className="rounded-xl bg-[#FCE7F3] p-5 shadow-sm border border-pink-200">
      <h2 className="text-lg font-sans font-semibold text-[#24134F] flex items-center gap-2">
        <Icon icon="lucide:shield-alert" className="text-pink-600" />
        Approval safeguard
      </h2>
      <p className="mt-2 text-sm text-[#24134F]/80 leading-relaxed">
        Optimize, recalculate and reorder controls are represented for workflow review only. Confirm road conditions, vehicle capacity and seller readiness before dispatch.
      </p>
      <button
        onClick={onAssign}
        disabled={isDispatched}
        className="mt-4 min-h-11 w-full rounded-lg bg-[#5B35F5] text-white text-sm font-semibold hover:bg-[#4924dd] transition-colors shadow-sm flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Icon icon="lucide:send" className="w-4 h-4" />
        {isDispatched ? 'Dispatched to Driver' : 'Assign to dispatch'}
      </button>
    </div>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const RouteDetails: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<string>('Route Optimization');
  const [operationalNote, setOperationalNote] = useState<string>('');
  const [isSavingNote, setIsSavingNote] = useState<boolean>(false);
  const [routeStatus, setRouteStatus] = useState<string>('Optimized · awaiting approval');
  const [isRecalculating, setIsRecalculating] = useState<boolean>(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Initial stops state
  const [stops, setStops] = useState<Stop[]>([
    {
      id: 0,
      name: 'CADNA Ikeja dispatch yard',
      type: 'Start',
      eta: 'Estimated depart 08:30',
      details: 'Start point · Vehicle inspection and manifest confirmation',
      badgeColor: 'primary',
    },
    {
      id: 1,
      name: 'Ikeja Auto Parts Hub · Pickup',
      type: 'Pickup',
      eta: 'ETA 09:05 · 15 min service',
      details: '+28.4 kg · Ready confirmed · Chinedu Obi',
      badgeColor: 'primary',
    },
    {
      id: 2,
      name: 'Maryland Motor Spares · Pickup',
      type: 'Pickup',
      eta: 'ETA unavailable pending refresh',
      details: '+45.6 kg · Traffic data stale 18 min',
      badgeColor: 'accent',
      isEtaWarning: true,
    },
    {
      id: 3,
      name: 'Gbagada Brake Centre · Pickup',
      type: 'Pickup',
      eta: 'ETA 11:05 · 25 min service',
      details: '+62.0 kg · Unverified heavy-item weight',
      badgeColor: 'accent',
      isDetailWarning: true,
    },
    {
      id: 4,
      name: 'Ifeanyi Okoro, Lekki Phase 1 · Delivery',
      type: 'Delivery',
      eta: 'ETA 13:15 · Delivery by 15:00',
      details: '−78.2 kg · Call 30 minutes before arrival',
      badgeColor: 'tertiary',
    },
  ]);

  // Initial warnings state
  const [warnings, setWarnings] = useState([
    {
      id: 'warn-1',
      title: 'Stale traffic data',
      desc: 'Maryland estimate last refreshed 18 minutes ago.',
      icon: 'lucide:refresh-cw',
    },
    {
      id: 'warn-2',
      title: 'Restricted-road condition',
      desc: 'Oshodi–Lekki corridor restriction needs dispatcher confirmation.',
      icon: 'lucide:circle-alert',
    },
    {
      id: 'warn-3',
      title: 'Capacity conflict risk',
      desc: 'Verify Gbagada brake-disc measurement before route assignment.',
      icon: 'lucide:package',
    },
  ]);

  // Helper to trigger toast notifications
  const showNotification = (message: string, type: 'success' | 'info' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setNotifications((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 4000);
  };

  // Event Handlers
  const handleRecalculate = () => {
    setIsRecalculating(true);
    showNotification('Recalculating optimal route based on live traffic...', 'info');
    
    setTimeout(() => {
      setIsRecalculating(false);
      // Update Maryland ETA to be resolved
      setStops((prev) =>
        prev.map((stop) => {
          if (stop.id === 2) {
            return {
              ...stop,
              eta: 'ETA 10:15 · 15 min service',
              details: '+45.6 kg · Traffic data refreshed just now',
              badgeColor: 'primary',
              isEtaWarning: false,
            };
          }
          return stop;
        })
      );
      // Remove the stale traffic warning
      setWarnings((prev) => prev.filter((w) => w.id !== 'warn-1'));
      showNotification('Route recalculated successfully! Maryland ETA updated.');
    }, 1500);
  };

  const handleReorderStops = () => {
    showNotification('Reordering stops to minimize travel distance...', 'info');
    setTimeout(() => {
      setStops((prev) => {
        const newStops = [...prev];
        // Swap stop 2 and 3 for demonstration
        const temp = newStops[2];
        newStops[2] = newStops[3];
        newStops[3] = temp;
        return newStops;
      });
      showNotification('Route stops reordered.');
    }, 800);
  };

  const handleApproveRoute = () => {
    setRouteStatus('Approved · ready for dispatch');
    showNotification('Route approved! Ready for driver assignment.');
  };

  const handleSaveNote = () => {
    if (!operationalNote.trim()) {
      showNotification('Please enter a note before saving.', 'info');
      return;
    }
    setIsSavingNote(true);
    setTimeout(() => {
      setIsSavingNote(false);
      showNotification('Operational note saved to route manifest.');
    }, 1000);
  };

  const handleNoteChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setOperationalNote(e.target.value);
  };

  const handleAssignDispatch = () => {
    setRouteStatus('Dispatched · active');
    showNotification('Route finalized and dispatched to Michael Eze (Van 12)!');
  };

  const handleResolveWarning = (warningId: string) => {
    setWarnings((prev) => prev.filter((w) => w.id !== warningId));
    showNotification('Warning acknowledged and resolved.');
  };

  return (
    <div className="min-h-screen w-full bg-slate-50 flex flex-col relative font-sans">
      {/* Toast Notifications */}
      <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm">
        {notifications.map((notif) => (
          <div
            key={notif.id}
            className={`p-4 rounded-xl shadow-lg border flex items-center gap-3 text-sm font-medium transition-all duration-300 transform translate-y-0 animate-bounce-once ${
              notif.type === 'success'
                ? 'bg-green-50 border-green-200 text-green-800'
                : 'bg-blue-50 border-blue-200 text-blue-800'
            }`}
          >
            <Icon
              icon={notif.type === 'success' ? 'lucide:check-circle' : 'lucide:info'}
              className="w-5 h-5 shrink-0"
            />
            <span>{notif.message}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-1">
        {/* Sidebar Component */}
        <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} />

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col">
          {/* Header Component */}
          <Header
            onRecalculate={handleRecalculate}
            onReorder={handleReorderStops}
            onApprove={handleApproveRoute}
            isRecalculating={isRecalculating}
            routeStatus={routeStatus}
          />

          {/* Page Content */}
          <div className="p-7 max-w-[1600px] w-full mx-auto flex-1">
            {/* Route Header */}
            <RouteHeader routeStatus={routeStatus} />

            {/* Grid Layout */}
            <div className="grid grid-cols-12 gap-6">
              {/* Left Column: Map & Timeline */}
              <section className="col-span-12 lg:col-span-8 space-y-6">
                {/* Route Map */}
                <RouteMap isRecalculating={isRecalculating} stops={stops} />

                {/* Stop Timeline */}
                <StopTimeline stops={stops} />
              </section>

              {/* Right Column: Sidebar Actions & Metadata */}
              <aside className="col-span-12 lg:col-span-4 space-y-5">
                {/* Assigned Proposal */}
                <AssignedProposal onAssign={handleAssignDispatch} routeStatus={routeStatus} />

                {/* Route Warnings */}
                <RouteWarnings warnings={warnings} onResolveWarning={handleResolveWarning} />

                {/* Operational Notes */}
                <OperationalNotes
                  note={operationalNote}
                  onChange={handleNoteChange}
                  onSave={handleSaveNote}
                  isSaving={isSavingNote}
                />

                {/* Approval Safeguard */}
                <ApprovalSafeguard onAssign={handleAssignDispatch} routeStatus={routeStatus} />
              </aside>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default RouteDetails;