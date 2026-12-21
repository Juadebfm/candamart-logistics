import { NotificationRegion } from '../components/ui';
import { Badge, Input } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';

// ==========================================
// TYPES & INTERFACES
// ==========================================

const planStages = ['Draft', 'Optimized', 'Pending approval', 'Approved', 'Assigned', 'Dispatched'] as const;

interface PlanDetails {
  id: string;
  status: typeof planStages[number];
  notes: OperationalNote[];
  title: string;
  createdDate: string;
  ordersCount: number;
  shipmentsCount: number;
  pickupStops: number;
  distance: string;
}

interface Shipment {
  orderId: string;
  shipmentId: string;
  zone: string;
  weight: string;
  status: string;
}

interface TimelineStep {
  step: number;
  location: string;
  timeWindow: string;
  type: 'Pickup' | 'Delivery';
  details: string;
}

interface OperationalNote {
  authorInitials: string;
  authorName: string;
  action: string;
  time: string;
  note: string;
}

interface CostItem {
  label: string;
  value: string;
  isBold?: boolean;
  isSaving?: boolean;
}

// ==========================================
// HELPER SUB-COMPONENTS
// ==========================================

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const navItems = [
    { name: 'Overview', icon: 'lucide:layout-dashboard' },
    { name: 'Orders & Shipments', icon: 'lucide:package' },
    { name: 'Delivery Planning Workspace', icon: 'lucide:route' },
    { name: 'Live Tracking', icon: 'lucide:activity' },
  ];

  return (
    <aside className="w-64 shrink-0 border-r border-border bg-card p-4 flex flex-col justify-between min-h-screen">
      <div>
        <div className="flex items-center gap-3 px-2 mb-7">
          <div className="h-10 w-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-heading font-bold text-lg">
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
                className={`w-full min-h-11 rounded-lg px-3 flex items-center gap-3 font-medium transition-colors text-left ${
                  isActive
                    ? 'bg-secondary text-secondary-foreground font-semibold'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                <Icon icon={item.icon} className="w-5 h-5" />
                {item.name}
              </button>
            );
          })}
        </nav>
      </div>
      <div className="p-2 border-t border-border pt-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold text-sm">
            JD
          </div>
          <div>
            <p className="text-xs font-semibold text-foreground">John Doe</p>
            <p className="text-[10px] text-muted-foreground">Logistics Manager</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

interface HeaderProps {
  onExport: () => void;
  onRequestApproval: () => void;
  isExporting: boolean;
  isSubmittingApproval: boolean;
  status: string;
  onBack: () => void;
}

const Header: React.FC<HeaderProps> = ({
  onExport,
  onRequestApproval,
  isExporting,
  isSubmittingApproval,
  status,
  onBack,
}) => {
  return (
    <header className="h-20 border-b border-border bg-card px-7 flex items-center justify-between">
      <div className="text-sm text-muted-foreground flex items-center gap-2">
        <button onClick={onBack} className="hover:text-foreground transition-colors">
          Delivery planning
        </button>
        <span className="text-border">/</span>
        <span className="font-medium text-foreground">Plan details</span>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onExport}
          disabled={isExporting}
          className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-muted transition-colors flex items-center gap-2 disabled:opacity-50"
        >
          {isExporting ? (
            <>
              <Icon icon="lucide:loader-2" className="animate-spin w-4 h-4" />
              Exporting...
            </>
          ) : (
            <>
              <Icon icon="lucide:download" className="w-4 h-4" />
              Export plan
            </>
          )}
        </button>
        {status === 'Optimized' && (
          <button
            onClick={onRequestApproval}
            disabled={isSubmittingApproval}
            className="min-h-11 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2 disabled:opacity-50"
          >
            {isSubmittingApproval ? (
              <>
                <Icon icon="lucide:loader-2" className="animate-spin w-4 h-4" />
                Submitting...
              </>
            ) : (
              <>
                <Icon icon="lucide:send" className="w-4 h-4" />
                Request approval
              </>
            )}
          </button>
        )}
      </div>
    </header>
  );
};

interface PlanHeaderProps {
  planDetails: PlanDetails;
  onBack: () => void;
}

const PlanHeader: React.FC<PlanHeaderProps> = ({ planDetails, onBack }) => {
  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'Approved':
        return 'bg-emerald-100 text-emerald-800 border border-emerald-200';
      case 'Optimized':
        return 'bg-secondary text-secondary-foreground border border-primary/20';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="flex flex-col md:flex-row md:items-start justify-between mb-7 gap-4">
      <div>
        <button
          onClick={onBack}
          className="text-sm text-primary font-semibold flex items-center gap-1 hover:underline"
        >
          <Icon icon="lucide:arrow-left" className="w-4 h-4" />
          Planning workspace
        </button>
        <h1 className="mt-3 text-2xl font-heading font-bold text-foreground">
          Delivery Plan {planDetails.id}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {planDetails.title} · Created {planDetails.createdDate}
        </p>
      </div>
      <div className="md:text-right">
        <span className={`rounded-full px-3 py-1.5 text-sm font-semibold inline-block ${getStatusBadgeClass(planDetails.status)}`}>
          {planDetails.status}{planDetails.status === 'Approved' && ' · Ready for Assignment'}
        </span>
        <p className="mt-2 text-xs text-muted-foreground">
          {planStages.join(' → ')}
        </p>
      </div>
    </div>
  );
};

interface PlanSummaryProps {
  planDetails: PlanDetails;
}

const PlanSummary: React.FC<PlanSummaryProps> = ({ planDetails }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-heading font-semibold text-foreground">Plan summary</h2>
        <Badge className="rounded-full bg-accent text-accent-foreground px-3 py-1 text-xs font-semibold">
          Review required
        </Badge>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-5">
        <div>
          <p className="text-xs text-muted-foreground">Associated orders</p>
          <p className="mt-1 text-xl font-heading font-bold text-foreground">{planDetails.ordersCount}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Associated shipments</p>
          <p className="mt-1 text-xl font-heading font-bold text-foreground">{planDetails.shipmentsCount}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Pickup stops</p>
          <p className="mt-1 text-xl font-heading font-bold text-foreground">{planDetails.pickupStops}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Estimated distance</p>
          <p className="mt-1 text-xl font-heading font-bold text-foreground">{planDetails.distance}</p>
        </div>
      </div>
    </div>
  );
};

interface SequenceTimelineProps {
  steps: TimelineStep[];
}

const SequenceTimeline: React.FC<SequenceTimelineProps> = ({ steps }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-heading font-semibold text-foreground">Pickup &amp; delivery sequence</h2>
      <div className="mt-5 space-y-4">
        {steps.map((step, idx) => (
          <div key={step.step} className="flex gap-4">
            <div
              className={`h-9 w-9 shrink-0 rounded-full flex items-center justify-center font-semibold text-sm ${
                step.type === 'Pickup'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-emerald-600 text-white'
              }`}
            >
              {step.step}
            </div>
            <div className={`flex-1 ${idx !== steps.length - 1 ? 'border-b border-border pb-4' : ''}`}>
              <div className="flex justify-between items-start">
                <p className="text-sm font-semibold text-foreground">{step.location}</p>
                <span className="text-xs text-muted-foreground font-mono bg-muted px-2 py-0.5 rounded">
                  {step.timeWindow}
                </span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                <span className={`font-semibold ${step.type === 'Pickup' ? 'text-primary' : 'text-emerald-600'}`}>
                  {step.type}
                </span>{' '}
                · {step.details}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

interface AssociatedShipmentsTableProps {
  shipments: Shipment[];
}

const AssociatedShipmentsTable: React.FC<AssociatedShipmentsTableProps> = ({ shipments }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-heading font-semibold text-foreground">Associated orders &amp; shipments</h2>
      <div className="mt-4 rounded-lg border border-border overflow-hidden">
        <div className="grid grid-cols-5 bg-muted p-3 text-xs font-semibold text-muted-foreground">
          <span>ORDER</span>
          <span>SHIPMENT</span>
          <span>CUSTOMER / ZONE</span>
          <span>WEIGHT</span>
          <span>STATUS</span>
        </div>
        {shipments.map((shp) => (
          <div key={shp.shipmentId} className="grid grid-cols-5 p-3 text-sm border-t border-border items-center">
            <span className="font-mono font-semibold text-foreground">{shp.orderId}</span>
            <span className="font-mono text-muted-foreground">{shp.shipmentId}</span>
            <span className="text-foreground">{shp.zone}</span>
            <span className="text-foreground">{shp.weight}</span>
            <span className="text-emerald-600 font-semibold flex items-center gap-1">
              <Icon icon="lucide:check-circle" className="w-4 h-4 shrink-0" />
              {shp.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

interface OperationalNotesProps {
  notes: OperationalNote[];
  onAddNote: (noteText: string) => void;
}

const OperationalNotes: React.FC<OperationalNotesProps> = ({ notes, onAddNote }) => {
  const [newNote, setNewNote] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    onAddNote(newNote);
    setNewNote('');
  };

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-heading font-semibold text-foreground">Approval history &amp; operational notes</h2>
      <div className="mt-4 space-y-4">
        {notes.map((note, idx) => (
          <div key={idx} className="flex gap-3 items-start">
            <div className="h-8 w-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-xs font-semibold shrink-0">
              {note.authorInitials}
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">
                {note.authorName} <span className="font-normal text-muted-foreground">{note.action}</span>
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">{note.time}</p>
              <p className="text-sm text-foreground mt-1 bg-muted/50 p-2.5 rounded-lg border border-border/50">
                {note.note}
              </p>
            </div>
          </div>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="mt-5 pt-4 border-t border-border flex gap-2">
        <Input
          type="text"
          placeholder="Add an operational note..."
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          className="flex-1 min-h-10 px-3 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
        />
        <button
          type="submit"
          className="px-4 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          Comment
        </button>
      </form>
    </div>
  );
};

interface VehicleRecommendationProps {
  vehicleType: string;
  details: string;
  weightUse: string;
  volumeUse: string;
}

const VehicleRecommendation: React.FC<VehicleRecommendationProps> = ({
  vehicleType,
  details,
  weightUse,
  volumeUse,
}) => {
  return (
    <div className="rounded-xl bg-primary text-primary-foreground p-5 shadow-theme">
      <p className="text-xs font-semibold opacity-80 tracking-wider">VEHICLE RECOMMENDATION</p>
      <h2 className="mt-2 text-xl font-heading font-bold">{vehicleType}</h2>
      <p className="mt-1 text-sm opacity-80">{details}</p>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-card text-foreground p-3">
          <p className="text-xs text-muted-foreground">Weight use</p>
          <p className="mt-1 font-bold text-lg">{weightUse}</p>
          <div className="w-full bg-muted h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-primary h-full rounded-full" style={{ width: weightUse }} />
          </div>
        </div>
        <div className="rounded-lg bg-card text-foreground p-3">
          <p className="text-xs text-muted-foreground">Volume use</p>
          <p className="mt-1 font-bold text-lg">{volumeUse}</p>
          <div className="w-full bg-muted h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-primary h-full rounded-full" style={{ width: volumeUse }} />
          </div>
        </div>
      </div>
    </div>
  );
};

interface CostBreakdownProps {
  costs: CostItem[];
}

const CostBreakdown: React.FC<CostBreakdownProps> = ({ costs }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-heading font-semibold text-foreground">Cost breakdown</h2>
      <div className="mt-4 space-y-3 text-sm">
        {costs.map((cost, idx) => {
          if (cost.isBold) {
            return (
              <div key={idx} className="border-t border-border pt-3 flex justify-between font-semibold text-foreground">
                <span>{cost.label}</span>
                <span>{cost.value}</span>
              </div>
            );
          }
          if (cost.isSaving) {
            return (
              <div key={idx} className="flex justify-between text-emerald-600 font-semibold">
                <span>{cost.label}</span>
                <span>{cost.value}</span>
              </div>
            );
          }
          return (
            <div key={idx} className="flex justify-between">
              <span className="text-muted-foreground">{cost.label}</span>
              <span className="text-foreground">{cost.value}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

interface PlanningAssumptionsProps {
  assumptions: string[];
}

const PlanningAssumptions: React.FC<PlanningAssumptionsProps> = ({ assumptions }) => {
  return (
    <div className="rounded-xl bg-accent text-accent-foreground p-5">
      <h2 className="text-lg font-heading font-semibold">Planning assumptions</h2>
      <ul className="mt-3 space-y-2 text-sm">
        {assumptions.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2">
            <Icon icon="lucide:alert-triangle" className="w-4 h-4 shrink-0 mt-0.5 text-primary" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

interface StatusProgressionProps {
  currentStatus: PlanDetails['status'];
}

const StatusProgression: React.FC<StatusProgressionProps> = ({ currentStatus }) => {
  const currentIndex = planStages.indexOf(currentStatus);
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-heading font-semibold text-foreground">Status progression</h2>
      <div className="mt-4 space-y-3 text-sm">
        {planStages.map((step, index) => {
          const isStepActive = index === currentIndex;
          const text = index < currentIndex ? 'Complete'
            : isStepActive ? 'Current'
            : index === currentIndex + 1 ? 'Awaiting' : 'Blocked';
          const color = index < currentIndex ? 'text-emerald-600 font-semibold'
            : isStepActive ? 'text-primary font-semibold' : 'text-muted-foreground';

          return (
            <p key={step} className="flex justify-between items-center">
              <span className={isStepActive ? 'font-semibold text-foreground' : 'text-muted-foreground'}>
                {step}
              </span>
              <span className={color}>{text}</span>
            </p>
          );
        })}
      </div>
    </div>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const DeliveryPlanDetails: React.FC = () => {
  // State variables
  const [activeTab, setActiveTab] = useState<string>('Delivery Planning Workspace');
  const [view, setView] = useState<'list' | 'details'>('details');
  const [plans, setPlans] = useState<PlanDetails[]>([
    {
      id: 'PLAN-24019',
      status: 'Optimized',
      notes: [
        {
          authorInitials: 'AO',
          authorName: 'Ada Okafor',
          action: 'optimized the plan',
          time: '24 Nov, 09:42',
          note: 'Held pending measurement validation',
        },
        {
          authorInitials: 'KE',
          authorName: 'Kemi Eze',
          action: 'added a planning note',
          time: '24 Nov, 10:15',
          note: 'Maryland seller confirms handover after 14:30. Recheck traffic estimate before assignment.',
        },
      ],
      title: 'Lagos mainland pickups to Lekki Phase 1 and Ajah',
      createdDate: '24 Nov 2026, 09:42 WAT',
      ordersCount: 2,
      shipmentsCount: 3,
      pickupStops: 3,
      distance: '38.6 km',
    },
    {
      id: 'PLAN-24020',
      status: 'Draft',
      notes: [],
      title: 'Surulere to Yaba Express Delivery',
      createdDate: '25 Nov 2026, 11:15 WAT',
      ordersCount: 1,
      shipmentsCount: 1,
      pickupStops: 1,
      distance: '12.4 km',
    },
    {
      id: 'PLAN-24018',
      status: 'Approved',
      notes: [],
      title: 'Ikeja to Victoria Island Bulk Shipment',
      createdDate: '23 Nov 2026, 14:20 WAT',
      ordersCount: 5,
      shipmentsCount: 8,
      pickupStops: 4,
      distance: '45.2 km',
    },
  ]);
  const [selectedPlanId, setSelectedPlanId] = useState(plans[0].id);
  const planDetails = plans.find((plan) => plan.id === selectedPlanId)!;
  const hasRouteDetails = selectedPlanId === 'PLAN-24019';

  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [submittingPlanId, setSubmittingPlanId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Mock Data
  const shipments: Shipment[] = [
    {
      orderId: 'ORD-78421',
      shipmentId: 'CM-SHP-20841',
      zone: 'Lekki Phase 1',
      weight: '42.8 kg',
      status: 'Pickup ready',
    },
    {
      orderId: 'ORD-78436',
      shipmentId: 'CM-SHP-20843',
      zone: 'Ajah',
      weight: '68.4 kg',
      status: 'Pickup ready',
    },
  ];

  const timelineSteps: TimelineStep[] = [
    {
      step: 1,
      location: 'Ikeja Auto Parts Hub',
      timeWindow: '10:15–10:40',
      type: 'Pickup',
      details: '3 items · 42.8 kg · CM-SHP-20841',
    },
    {
      step: 2,
      location: 'Maryland Motor Spares',
      timeWindow: '11:20–11:45',
      type: 'Pickup',
      details: '4 items · 68.4 kg · CM-SHP-20843',
    },
    {
      step: 3,
      location: 'Ifeanyi Okoro · Lekki Phase 1',
      timeWindow: 'By 18:00',
      type: 'Delivery',
      details: 'Call 30 minutes before arrival · CM-LAG-2184',
    },
  ];

  const costBreakdown: CostItem[] = [
    { label: 'Pickup movement', value: '₦8,400' },
    { label: 'Route & fuel estimate', value: '₦7,100' },
    { label: 'Handling reserve', value: '₦3,100' },
    { label: 'Estimated operating cost', value: '₦18,600', isBold: true },
    { label: 'Estimated saving', value: '₦7,900', isSaving: true },
  ];

  const planningAssumptions = [
    'Traffic and route estimates are indicative.',
    'Brake-disc weight remains system estimated.',
    'Customer windows and seller readiness require confirmation.',
  ];

  // Event Handlers
  const handleNavigation = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'Delivery Planning Workspace') {
      setView('list');
    } else {
      // For demo purposes, other tabs just show a placeholder or stay on current view
    }
  };

  const handleExportPlan = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      showToast('Plan exported successfully as PDF!');
    }, 1500);
  };

  const handleRequestApproval = () => {
    if (planDetails.status !== 'Optimized' || submittingPlanId) return;
    const requestedId = planDetails.id;
    setSubmittingPlanId(requestedId);
    setTimeout(() => {
      setPlans((prev) => prev.map((plan) =>
        plan.id === requestedId && plan.status === 'Optimized'
          ? { ...plan, status: 'Pending approval' }
          : plan
      ));
      setSubmittingPlanId(null);
      showToast(`Approval requested for ${requestedId}.`);
    }, 1500);
  };

  const handleBackToWorkspace = () => {
    setView('list');
  };

  const handleSelectPlan = (plan: PlanDetails) => {
    setSelectedPlanId(plan.id);
    setView('details');
  };

  const handleAddNote = (noteText: string) => {
    const newNoteObj: OperationalNote = {
      authorInitials: 'JD',
      authorName: 'John Doe',
      action: 'added a planning note',
      time: 'Just now',
      note: noteText,
    };
    setPlans((prev) => prev.map((plan) =>
      plan.id === selectedPlanId ? { ...plan, notes: [...plan.notes, newNoteObj] } : plan
    ));
    showToast('Note added successfully!');
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative text-foreground">
      {/* Toast Notification */}
      {toastMessage && (
        <NotificationRegion className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-bounce">
          <Icon icon="lucide:check-circle" className="text-emerald-400 w-5 h-5" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </NotificationRegion>
      )}

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar activeTab={activeTab} onTabChange={handleNavigation} />

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col">
          {/* Header */}
          {view === 'details' && (
            <Header
              onExport={handleExportPlan}
              onRequestApproval={handleRequestApproval}
              isExporting={isExporting}
              isSubmittingApproval={submittingPlanId === selectedPlanId}
              status={planDetails.status}
              onBack={handleBackToWorkspace}
            />
          )}

          <div className="p-7 max-w-[1500px] w-full mx-auto">
            {view === 'list' ? (
              // Workspace List View
              <div>
                <div className="mb-7">
                  <h1 className="text-2xl font-heading font-bold text-foreground">Delivery Planning Workspace</h1>
                  <p className="text-sm text-muted-foreground mt-1">
                    Manage, optimize, and approve active delivery routes.
                  </p>
                </div>

                <div className="bg-card border border-border rounded-xl overflow-hidden">
                  <div className="grid grid-cols-12 bg-muted p-4 text-xs font-semibold text-muted-foreground border-b border-border">
                    <div className="col-span-2">PLAN ID</div>
                    <div className="col-span-4">TITLE</div>
                    <div className="col-span-2">STOPS / DISTANCE</div>
                    <div className="col-span-2">STATUS</div>
                    <div className="col-span-2 text-right">ACTION</div>
                  </div>

                  <div className="divide-y divide-border">
                    {plans.map((plan) => (
                      <div
                        key={plan.id}
                        className="grid grid-cols-12 p-4 text-sm items-center hover:bg-muted/50 transition-colors"
                      >
                        <div className="col-span-2 font-mono font-bold text-primary">{plan.id}</div>
                        <div className="col-span-4">
                          <p className="font-semibold text-foreground">{plan.title}</p>
                          <p className="text-xs text-muted-foreground">{plan.createdDate}</p>
                        </div>
                        <div className="col-span-2">
                          <p className="text-foreground">{plan.pickupStops} stops</p>
                          <p className="text-xs text-muted-foreground">{plan.distance}</p>
                        </div>
                        <div className="col-span-2">
                          <Badge
                            className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                              plan.status === 'Approved'
                                ? 'bg-emerald-100 text-emerald-800'
                                : plan.status === 'Optimized'
                                ? 'bg-secondary text-secondary-foreground'
                                : 'bg-muted text-muted-foreground'
                            }`}
                          >
                            {plan.status}
                          </Badge>
                        </div>
                        <div className="col-span-2 text-right">
                          <button
                            onClick={() => handleSelectPlan(plan)}
                            className="px-3 py-1.5 bg-primary text-primary-foreground rounded-lg text-xs font-semibold hover:opacity-90 transition-opacity"
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              // Details View
              <>
                {/* Plan Header */}
                <PlanHeader planDetails={planDetails} onBack={handleBackToWorkspace} />

                {/* 12-Column Grid Layout */}
                <div className="grid grid-cols-12 gap-6">
                  {/* Left Column (8-cols) */}
                  <section className="col-span-12 lg:col-span-8 space-y-6">
                    {/* Plan Summary */}
                    <PlanSummary planDetails={planDetails} />

                    {hasRouteDetails && (
                      <>
                        {/* Pickup & Delivery Sequence */}
                        <SequenceTimeline steps={timelineSteps} />

                        {/* Associated Orders & Shipments */}
                        <AssociatedShipmentsTable shipments={shipments} />
                      </>
                    )}

                    {/* Approval History & Operational Notes */}
                    <OperationalNotes notes={planDetails.notes} onAddNote={handleAddNote} />
                  </section>

                  {/* Right Column (4-cols) */}
                  <aside className="col-span-12 lg:col-span-4 space-y-5">
                    {hasRouteDetails && (
                      <>
                        {/* Vehicle Recommendation */}
                        <VehicleRecommendation
                          vehicleType="1.5T Panel Van"
                          details="Available vehicle: VAN-12 · Driver assignment pending"
                          weightUse="61%"
                          volumeUse="58%"
                        />

                        {/* Cost Breakdown */}
                        <CostBreakdown costs={costBreakdown} />

                        {/* Planning Assumptions */}
                        <PlanningAssumptions assumptions={planningAssumptions} />
                      </>
                    )}

                    {/* Status Progression */}
                    <StatusProgression currentStatus={planDetails.status} />
                  </aside>
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DeliveryPlanDetails;