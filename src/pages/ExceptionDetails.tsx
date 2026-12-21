import { NotificationRegion, Modal } from '../components/ui';
import { Textarea, Select } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';

// --- TYPES & INTERFACES ---
interface Note {
  id: number;
  author: string;
  time: string;
  text: string;
}

interface Toast {
  id: number;
  message: string;
  type: 'success' | 'info' | 'warning';
}

// --- THEME STYLES ---
const themeStyles = {
  '--background': '#FFFFFF',
  '--foreground': '#111827',
  '--primary': '#5B35F5',
  '--primary-foreground': '#FFFFFF',
  '--secondary': '#F6F2FF',
  '--secondary-foreground': '#24134F',
  '--tertiary': '#16A34A',
  '--muted': '#F6F2FF',
  '--muted-foreground': '#617188',
  '--accent': '#FCE7F3',
  '--accent-foreground': '#24134F',
  '--card': '#FFFFFF',
  '--card-foreground': '#111827',
  '--destructive': '#DC2626',
  '--border': '#E5E7EB',
  '--input': '#E5E7EB',
  '--ring': '#5B35F5',
  '--radius': '0.75rem',
  '--font-sans': 'Inter,sans-serif',
  '--font-heading': 'Inter,sans-serif',
  '--font-mono': 'JetBrains Mono, monospace',
  '--tertiary-foreground': '#272727',
  '--destructive-foreground': '#FFFFFF',
  '--secondary-text': '#787580',
  '--accent-text': '#84717C',
  '--destructive-text': '#DC2626',
  '--info': '#2563EB',
  '--info-foreground': '#FFFFFF',
  '--warning': '#D97706',
  '--warning-foreground': '#FFFFFF',
  '--success': '#16A34A',
  '--success-foreground': '#FFFFFF',
  '--inactive': '#617188',
  '--focus-ring': '#5B35F5',
} as React.CSSProperties;

// --- SUB-COMPONENTS ---

// Toast Notification System
const ToastContainer: React.FC<{ toasts: Toast[]; onClose: (id: number) => void }> = ({ toasts, onClose }) => {
  return (
    <NotificationRegion className="fixed bottom-5 right-5 z-50 space-y-2 max-w-sm">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`p-4 rounded-lg shadow-lg flex items-center justify-between gap-3 border animate-in fade-in slide-in-from-bottom-4 duration-300 ${
            toast.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : toast.type === 'warning'
              ? 'bg-amber-50 border-amber-200 text-amber-800'
              : 'bg-blue-50 border-blue-200 text-blue-800'
          }`}
        >
          <div className="flex items-center gap-2">
            <Icon
              icon={
                toast.type === 'success'
                  ? 'lucide:check-circle'
                  : toast.type === 'warning'
                  ? 'lucide:alert-triangle'
                  : 'lucide:info'
              }
              className="w-5 h-5 shrink-0"
            />
            <span className="text-sm font-medium">{toast.message}</span>
          </div>
          <button onClick={() => onClose(toast.id)} className="text-gray-400 hover:text-gray-600">
            <Icon icon="lucide:x" className="w-4 h-4" />
          </button>
        </div>
      ))}
    </NotificationRegion>
  );
};

// Sidebar Component
interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const navItems = [
    { id: 'exceptions', label: 'Exceptions', icon: 'lucide:circle-alert' },
    { id: 'returns', label: 'Returns', icon: 'lucide:refresh-cw' },
    { id: 'dispatch', label: 'Dispatch', icon: 'lucide:send' },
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
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full min-h-11 rounded-lg px-3 flex items-center gap-3 font-semibold transition-colors ${
                isActive
                  ? 'bg-secondary text-secondary-foreground'
                  : 'text-muted-foreground hover:bg-gray-50 hover:text-foreground'
              }`}
            >
              <Icon icon={item.icon} className="w-5 h-5" />
              {item.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
};

// Header Component
interface HeaderProps {
  exceptionId: string;
  status: string;
  onBack: () => void;
  onRequestInfo: () => void;
  onResolve: () => void;
}

const Header: React.FC<HeaderProps> = ({ exceptionId, status, onBack, onRequestInfo, onResolve }) => {
  return (
    <header className="flex justify-between items-start mb-7">
      <div>
        <button
          onClick={onBack}
          className="text-sm text-primary font-semibold flex items-center gap-1 hover:underline cursor-pointer"
        >
          <Icon icon="lucide:arrow-left" />
          Exception queue
        </button>
        <div className="mt-3 flex items-center gap-3">
          <h1 className="text-2xl font-heading font-bold text-foreground">{exceptionId}</h1>
          <span
            className={`rounded-full px-3 py-1 text-sm font-semibold capitalize transition-colors ${
              status === 'resolved'
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-destructive text-destructive-foreground'
            }`}
          >
            Critical · {status}
          </span>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          Damaged package on consolidated delivery CM-LAG-2184 · Reported 11:52 WAT
        </p>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onRequestInfo}
          className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-gray-50 transition-colors cursor-pointer"
        >
          Request information
        </button>
        {status !== 'resolved' && (
          <button
            onClick={onResolve}
            className="min-h-11 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
          >
            Resolve case
          </button>
        )}
      </div>
    </header>
  );
};

// Incident Summary Component
interface IncidentSummaryProps {
  assignedOwner: string;
  status: string;
}

const IncidentSummary: React.FC<IncidentSummaryProps> = ({ assignedOwner, status }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex justify-between items-start gap-4">
        <div>
          <p className="text-xs font-semibold text-destructive">INCIDENT SUMMARY</p>
          <h2 className="mt-2 text-lg font-heading font-semibold text-foreground">
            Brake disc outer carton damaged at customer handover
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            One of 14 consolidated packages was retained after the recipient accepted the remaining sealed parcels.
            Driver note and delivery evidence require investigation.
          </p>
        </div>
        <span className="rounded-lg bg-accent text-accent-foreground px-3 py-2 h-fit text-xs font-semibold shrink-0">
          Resolution deadline 13:00 WAT
        </span>
      </div>
      <div className="mt-5 grid grid-cols-4 gap-4">
        <div className="rounded-lg bg-muted p-3">
          <p className="text-xs text-muted-foreground">Operational impact</p>
          <p className="mt-1 font-semibold text-foreground">Partial delivery</p>
        </div>
        <div className="rounded-lg bg-muted p-3">
          <p className="text-xs text-muted-foreground">Affected load</p>
          <p className="mt-1 font-semibold text-foreground">1 of 14 packages</p>
        </div>
        <div className="rounded-lg bg-muted p-3">
          <p className="text-xs text-muted-foreground">Assigned owner</p>
          <p className="mt-1 font-semibold text-foreground">{assignedOwner}</p>
        </div>
        <div className="rounded-lg bg-muted p-3">
          <p className="text-xs text-muted-foreground">Status</p>
          <p className="mt-1 font-semibold text-foreground capitalize">Investigation {status}</p>
        </div>
      </div>
    </div>
  );
};

// Investigation History Component
const InvestigationHistory: React.FC = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h2 className="text-lg font-heading font-semibold text-foreground">Investigation &amp; resolution history</h2>
      <div className="mt-5 space-y-5">
        <div className="flex gap-4">
          <span className="h-9 w-9 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center shrink-0">
            <Icon icon="lucide:circle-alert" className="w-5 h-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-foreground">Partial delivery recorded</p>
            <p className="mt-1 text-xs text-muted-foreground">
              11:52 · Michael Eze documented damaged carton and retained it for return review.
            </p>
          </div>
        </div>
        <div className="flex gap-4">
          <span className="h-9 w-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0">
            <Icon icon="lucide:user" className="w-5 h-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-foreground">Investigation assigned to Ada Okafor</p>
            <p className="mt-1 text-xs text-muted-foreground">
              11:58 · Severity set to critical; response deadline aligned to customer window.
            </p>
          </div>
        </div>
        <div className="flex gap-4">
          <span className="h-9 w-9 rounded-full bg-muted text-muted-foreground flex items-center justify-center shrink-0">
            <Icon icon="lucide:clock" className="w-5 h-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-foreground">Awaiting evidence review and reverse-logistics decision</p>
            <p className="mt-1 text-xs text-muted-foreground">
              No customer refund decision can be made from this operational record.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Internal Notes Component
interface InternalNotesProps {
  notes: Note[];
  onAddNoteClick: () => void;
}

const InternalNotes: React.FC<InternalNotesProps> = ({ notes, onAddNoteClick }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-heading font-semibold text-foreground">Internal notes</h2>
        <button
          onClick={onAddNoteClick}
          className="text-sm text-primary font-semibold hover:underline cursor-pointer"
        >
          Add note
        </button>
      </div>
      <div className="mt-4 space-y-3">
        {notes.map((note) => (
          <div key={note.id} className="rounded-lg bg-secondary p-4">
            <p className="text-sm text-secondary-foreground">“{note.text}”</p>
            <p className="mt-2 text-xs font-semibold text-secondary-foreground">
              {note.author} · {note.time}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Related Records Component
const RelatedRecords: React.FC = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-heading font-semibold text-foreground">Related records</h2>
      <div className="mt-4 space-y-3 text-sm">
        <a href="#shipment" className="block rounded-lg bg-muted p-3 hover:opacity-90 transition-opacity">
          <p className="text-xs text-muted-foreground">SHIPMENT</p>
          <p className="mt-1 font-mono font-semibold text-primary">CM-LAG-2184</p>
        </a>
        <a href="#dispatch" className="block rounded-lg bg-muted p-3 hover:opacity-90 transition-opacity">
          <p className="text-xs text-muted-foreground">DISPATCH</p>
          <p className="mt-1 font-mono font-semibold text-primary">DSP-LAG-0398</p>
        </a>
        <a href="#evidence" className="block rounded-lg bg-muted p-3 hover:opacity-90 transition-opacity">
          <p className="text-xs text-muted-foreground">EVIDENCE</p>
          <p className="mt-1 font-semibold text-primary">Proof of delivery record</p>
        </a>
      </div>
    </div>
  );
};

// Supporting Evidence Component
const SupportingEvidence: React.FC = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-heading font-semibold text-foreground">Supporting evidence</h2>
      <div className="mt-4 h-28 rounded-lg bg-muted flex flex-col justify-center items-center">
        <Icon icon="lucide:image" className="text-2xl text-muted-foreground" />
        <p className="mt-2 text-sm font-semibold text-foreground">2 authorized records</p>
        <p className="text-xs text-muted-foreground">Access logged; preview withheld</p>
      </div>
    </div>
  );
};

// Controlled Actions Component
interface ControlledActionsProps {
  onActionClick: (action: string) => void;
}

const ControlledActions: React.FC<ControlledActionsProps> = ({ onActionClick }) => {
  const actions = [
    { id: 'assign', label: 'Assign investigation' },
    { id: 'reschedule', label: 'Reschedule delivery' },
    { id: 'reassign', label: 'Reassign driver' },
    { id: 'replan', label: 'Replan route' },
    { id: 'escalate', label: 'Escalate to operations' },
  ];

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-heading font-semibold text-foreground">Controlled actions</h2>
      <div className="mt-4 space-y-2">
        {actions.map((action) => (
          <button
            key={action.id}
            onClick={() => onActionClick(action.id)}
            className="min-h-11 w-full rounded-lg border border-border text-left px-3 text-sm font-semibold hover:bg-gray-50 transition-colors cursor-pointer"
          >
            {action.label}
          </button>
        ))}
      </div>
    </div>
  );
};

// Resolution Safeguard Component
const ResolutionSafeguard: React.FC = () => {
  return (
    <div className="rounded-xl bg-accent p-5">
      <p className="text-xs font-semibold text-accent-foreground">RESOLUTION SAFEGUARD</p>
      <p className="mt-2 text-sm text-accent-foreground">
        Closing requires an authorized owner, a recorded outcome and linked evidence. Refund status is controlled by the order or payment workflow.
      </p>
    </div>
  );
};

// --- MODALS ---

// Add Note Modal
interface AddNoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (text: string) => void;
}

const AddNoteModal: React.FC<AddNoteModalProps> = ({ isOpen, onClose, onAdd }) => {
  const [text, setText] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text);
      setText('');
      onClose();
    }
  };

  return (
    <Modal onClose={onClose} label="Add Internal Note">
      <div className="bg-card border border-border rounded-xl max-w-md w-full p-6 shadow-theme">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-heading font-bold text-foreground">Add Internal Note</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <Icon icon="lucide:x" className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-1">Note Details</label>
            <Textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type internal notes here..."
              className="w-full min-h-[100px] p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground bg-background"
              required
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-border rounded-lg text-sm font-semibold hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:opacity-90"
            >
              Save Note
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

// Resolve Case Modal
interface ResolveModalProps {
  isOpen: boolean;
  onClose: () => void;
  onResolve: (outcome: string) => void;
}

const ResolveModal: React.FC<ResolveModalProps> = ({ isOpen, onClose, onResolve }) => {
  const [outcome, setOutcome] = useState('Refund Approved');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onResolve(outcome);
    onClose();
  };

  return (
    <Modal onClose={onClose} label="Resolve Exception Case">
      <div className="bg-card border border-border rounded-xl max-w-md w-full p-6 shadow-theme">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-heading font-bold text-foreground">Resolve Exception Case</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <Icon icon="lucide:x" className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-1">Resolution Outcome</label>
            <Select
              value={outcome}
              onChange={(e) => setOutcome(e.target.value)}
              className="w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground bg-background"
            >
              <option value="Refund Approved">Refund Approved</option>
              <option value="Package Re-routed">Package Re-routed</option>
              <option value="Return Authorized">Return Authorized</option>
              <option value="Closed - No Action">Closed - No Action</option>
            </Select>
          </div>
          <p className="text-xs text-muted-foreground">
            Resolving this case will update the status to "resolved" and log the selected outcome in the history.
          </p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-border rounded-lg text-sm font-semibold hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:opacity-90"
            >
              Confirm Resolution
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

// Assign Investigator Modal
interface AssignModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAssign: (owner: string) => void;
  currentOwner: string;
}

const AssignModal: React.FC<AssignModalProps> = ({ isOpen, onClose, onAssign, currentOwner }) => {
  const [owner, setOwner] = useState(currentOwner);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAssign(owner);
    onClose();
  };

  return (
    <Modal onClose={onClose} label="Assign Investigator">
      <div className="bg-card border border-border rounded-xl max-w-md w-full p-6 shadow-theme">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-heading font-bold text-foreground">Assign Investigator</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <Icon icon="lucide:x" className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-1">Select Investigator</label>
            <Select
              value={owner}
              onChange={(e) => setOwner(e.target.value)}
              className="w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground bg-background"
            >
              <option value="Ada Okafor">Ada Okafor (Lead Operations)</option>
              <option value="Michael Eze">Michael Eze (Hub Supervisor)</option>
              <option value="Sarah Jenkins">Sarah Jenkins (Customer Success)</option>
              <option value="David Chen">David Chen (Logistics Analyst)</option>
            </Select>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-border rounded-lg text-sm font-semibold hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:opacity-90"
            >
              Assign Owner
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

// Request Information Modal
interface RequestInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRequest: (recipient: string, query: string) => void;
}

const RequestInfoModal: React.FC<RequestInfoModalProps> = ({ isOpen, onClose, onRequest }) => {
  const [recipient, setRecipient] = useState('Driver');
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onRequest(recipient, query);
      setQuery('');
      onClose();
    }
  };

  return (
    <Modal onClose={onClose} label="Request Information">
      <div className="bg-card border border-border rounded-xl max-w-md w-full p-6 shadow-theme">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-heading font-bold text-foreground">Request Information</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <Icon icon="lucide:x" className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-1">Send Request To</label>
            <Select
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              className="w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground bg-background"
            >
              <option value="Driver">Driver (Michael Eze)</option>
              <option value="Hub Manager">Hub Manager (Lagos Central)</option>
              <option value="Customer Support">Customer Support Team</option>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-1">Information Needed</label>
            <Textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Describe the details or evidence required..."
              className="w-full min-h-[100px] p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground bg-background"
              required
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-border rounded-lg text-sm font-semibold hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:opacity-90"
            >
              Send Request
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

// --- MAIN COMPONENT ---
const ExceptionDetails: React.FC = () => {
  // State Variables
  const [activeTab, setActiveTab] = useState<string>('exceptions');
  const [exceptionStatus, setExceptionStatus] = useState<string>('open');
  const [assignedOwner, setAssignedOwner] = useState<string>('Ada Okafor');
  const [notes, setNotes] = useState<Note[]>([
    {
      id: 1,
      author: 'Ada Okafor',
      time: '12:02 WAT',
      text: 'Inspect carton condition at hub. If the product seal is compromised, create a return authorization request and notify seller operations.',
    },
  ]);

  // Modal Visibility States
  const [isAddNoteModalOpen, setIsAddNoteModalOpen] = useState<boolean>(false);
  const [isResolveModalOpen, setIsResolveModalOpen] = useState<boolean>(false);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState<boolean>(false);
  const [isRequestInfoModalOpen, setIsRequestInfoModalOpen] = useState<boolean>(false);

  // Toast Notifications State
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Helper to add toast
  const addToast = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Event Handlers
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    addToast(`Navigated to ${tab} section`, 'info');
  };

  const handleBackToQueue = () => {
    addToast('Navigating back to Exception Queue...', 'info');
  };

  const handleRequestInformation = (recipient: string) => {
    addToast(`Information request sent to ${recipient}`, 'success');
  };

  const handleResolveCase = (outcome: string) => {
    setExceptionStatus('resolved');
    addToast(`Case resolved successfully: ${outcome}`, 'success');
  };

  const handleAddNote = (text: string) => {
    const newNote: Note = {
      id: Date.now(),
      author: 'Ada Okafor',
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) + ' WAT',
      text,
    };
    setNotes((prev) => [newNote, ...prev]);
    addToast('Internal note added successfully', 'success');
  };

  const handleAssignInvestigator = (owner: string) => {
    setAssignedOwner(owner);
    addToast(`Investigation assigned to ${owner}`, 'success');
  };

  const handleControlledAction = (actionId: string) => {
    switch (actionId) {
      case 'assign':
        setIsAssignModalOpen(true);
        break;
      case 'reschedule':
        addToast('Delivery rescheduling initiated...', 'info');
        setTimeout(() => addToast('Delivery successfully rescheduled!', 'success'), 1200);
        break;
      case 'reassign':
        addToast('Reassigning driver...', 'info');
        setTimeout(() => addToast('New driver assigned to dispatch route.', 'success'), 1200);
        break;
      case 'replan':
        addToast('Replanning route for optimal delivery...', 'info');
        setTimeout(() => addToast('Route replanned and updated on driver app.', 'success'), 1200);
        break;
      case 'escalate':
        addToast('Escalating case to senior operations manager...', 'warning');
        setTimeout(() => addToast('Case escalated. Priority level raised.', 'success'), 1200);
        break;
      default:
        break;
    }
  };

  return (
    <div style={themeStyles} className="min-h-screen w-full bg-background flex flex-col relative font-sans">
      {/* Custom Style Overrides for CSS Variables */}
      <style>{`
        .bg-background { background-color: var(--background); }
        .text-foreground { color: var(--foreground); }
        .bg-primary { background-color: var(--primary); color: var(--primary-foreground); }
        .bg-secondary { background-color: var(--secondary); color: var(--secondary-foreground); }
        .bg-muted { background-color: var(--muted); color: var(--muted-foreground); }
        .bg-accent { background-color: var(--accent); color: var(--accent-foreground); }
        .bg-card { background-color: var(--card); color: var(--card-foreground); }
        .border-border { border-color: var(--border); }
        .text-muted-foreground { color: var(--muted-foreground); }
        .text-primary { color: var(--primary); }
        .bg-destructive { background-color: var(--destructive); color: var(--destructive-foreground); }
      `}</style>

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar activeTab={activeTab} onTabChange={handleTabChange} />

        {/* Main Content Area */}
        <main className="flex-1 p-7 max-w-[1600px]">
          {activeTab === 'exceptions' ? (
            <>
              {/* Header */}
              <Header
                exceptionId="EXC-LAG-0928"
                status={exceptionStatus}
                onBack={handleBackToQueue}
                onRequestInfo={() => setIsRequestInfoModalOpen(true)}
                onResolve={() => setIsResolveModalOpen(true)}
              />

              {/* Grid Layout */}
              <div className="grid grid-cols-12 gap-6">
                {/* Left Column */}
                <section className="col-span-8 space-y-5">
                  <IncidentSummary assignedOwner={assignedOwner} status={exceptionStatus} />
                  <InvestigationHistory />
                  <InternalNotes notes={notes} onAddNoteClick={() => setIsAddNoteModalOpen(true)} />
                </section>

                {/* Right Column */}
                <aside className="col-span-4 space-y-5">
                  <RelatedRecords />
                  <SupportingEvidence />
                  <ControlledActions onActionClick={handleControlledAction} />
                  <ResolutionSafeguard />
                </aside>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-[80vh] text-center">
              <Icon icon="lucide:folder-open" className="text-6xl text-muted-foreground mb-4" />
              <h2 className="text-2xl font-heading font-bold text-foreground capitalize">{activeTab} Section</h2>
              <p className="text-muted-foreground mt-2 max-w-md">
                This section is currently under active development. Please navigate back to the Exceptions tab to manage active cases.
              </p>
              <button
                onClick={() => setActiveTab('exceptions')}
                className="mt-6 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity cursor-pointer"
              >
                Go to Exceptions
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Modals */}
      <AddNoteModal
        isOpen={isAddNoteModalOpen}
        onClose={() => setIsAddNoteModalOpen(false)}
        onAdd={handleAddNote}
      />

      <ResolveModal
        isOpen={isResolveModalOpen}
        onClose={() => setIsResolveModalOpen(false)}
        onResolve={handleResolveCase}
      />

      <AssignModal
        isOpen={isAssignModalOpen}
        onClose={() => setIsAssignModalOpen(false)}
        onAssign={handleAssignInvestigator}
        currentOwner={assignedOwner}
      />

      <RequestInfoModal
        isOpen={isRequestInfoModalOpen}
        onClose={() => setIsRequestInfoModalOpen(false)}
        onRequest={handleRequestInformation}
      />

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </div>
  );
};

export default ExceptionDetails;