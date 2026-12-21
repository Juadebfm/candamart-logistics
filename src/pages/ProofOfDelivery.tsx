import { Modal } from '../components/ui';
import { Select, Textarea, Badge } from '../components/ui';
import React, { useState, useEffect } from 'react';
import { Icon } from '@iconify/react';

// --- TYPES & INTERFACES ---
interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

interface HeaderProps {
  onReportDiscrepancy: () => void;
  onExportRecord: () => void;
  isExporting: boolean;
}

interface StatCardProps {
  title: string;
  value: string;
  subtext: string;
  subtextClass?: string;
  isSecondaryBg?: boolean;
}

interface PhotoEvidenceProps {
  isAccessRequested: boolean;
  onRequestAccess: () => void;
  isRequesting: boolean;
}

interface NextWorkflowCTAProps {
  onCreateException: () => void;
  isCreatingException: boolean;
}

interface DiscrepancyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { type: string; description: string }) => void;
}

interface ToastProps {
  message: string;
  type: 'success' | 'info' | 'error';
  onClose: () => void;
}

// --- HELPER SUB-COMPONENTS ---

const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgClass = {
    success: 'bg-emerald-500 text-white',
    info: 'bg-blue-600 text-white',
    error: 'bg-red-600 text-white',
  }[type];

  const iconName = {
    success: 'lucide:check-circle',
    info: 'lucide:info',
    error: 'lucide:alert-triangle',
  }[type];

  return (
    <div className={`fixed bottom-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg transition-all duration-300 animate-bounce ${bgClass}`}>
      <Icon icon={iconName} className="w-5 h-5 shrink-0" />
      <span className="text-sm font-medium">{message}</span>
      <button onClick={onClose} className="ml-2 hover:opacity-80">
        <Icon icon="lucide:x" className="w-4 h-4" />
      </button>
    </div>
  );
};

const DiscrepancyModal: React.FC<DiscrepancyModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [type, setType] = useState('Package Damaged');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      onSubmit({ type, description });
      setIsSubmitting(false);
      setDescription('');
      onClose();
    }, 1200);
  };

  return (
    <Modal onClose={onClose} label="Report Discrepancy">
      <div className="bg-card border border-border rounded-2xl w-full max-w-md p-6 shadow-theme animate-in fade-in zoom-in-95 duration-150">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-heading font-bold text-foreground">Report Discrepancy</h3>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-muted text-muted-foreground">
            <Icon icon="lucide:x" className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">DISCREPANCY TYPE</label>
            <Select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="Package Damaged">Package Damaged</option>
              <option value="Missing Item">Missing Item</option>
              <option value="Incorrect Recipient">Incorrect Recipient</option>
              <option value="Wrong Delivery Location">Wrong Delivery Location</option>
            </Select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">DESCRIPTION</label>
            <Textarea
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide details about the delivery discrepancy..."
              rows={4}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />
          </div>
          <div className="flex gap-3 justify-end pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-border text-sm font-semibold hover:bg-muted"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 flex items-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                'Submit Report'
              )}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const navItems = [
    { name: 'Overview', icon: 'lucide:layout-dashboard' },
    { name: 'Dispatch Board', icon: 'lucide:send' },
    { name: 'Live Tracking Map', icon: 'lucide:activity' },
  ];

  return (
    <aside className="w-64 shrink-0 border-r border-border bg-card p-4 flex flex-col">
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
              className={`w-full min-h-11 px-3 rounded-lg flex items-center gap-3 transition-colors text-left ${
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
      <div className="mt-auto rounded-xl bg-secondary p-4">
        <p className="text-xs font-semibold text-secondary-foreground">PRIVACY STANDARD</p>
        <p className="mt-1 text-sm font-heading font-bold text-secondary-foreground">
          Evidence by authorization
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Access controls apply to recipients, images and locations.
        </p>
      </div>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({ onReportDiscrepancy, onExportRecord, isExporting }) => {
  return (
    <header className="h-20 border-b border-border bg-card px-7 flex items-center justify-between">
      <div className="text-sm text-muted-foreground flex items-center gap-1">
        <span className="text-primary font-semibold cursor-pointer hover:underline">Live tracking</span>
        <span className="px-1">/</span>
        <span className="text-primary font-semibold cursor-pointer hover:underline">CM-LAG-2184</span>
        <span className="px-1">/</span>
        <span className="text-foreground font-semibold">Proof of delivery</span>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onReportDiscrepancy}
          className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-muted transition-colors"
        >
          Report discrepancy
        </button>
        <button
          onClick={onExportRecord}
          disabled={isExporting}
          className="min-h-11 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2 disabled:opacity-50"
        >
          {isExporting ? (
            <>
              <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
              Exporting...
            </>
          ) : (
            <>
              <Icon icon="lucide:download" className="w-4 h-4" />
              Export authorized record
            </>
          )}
        </button>
      </div>
    </header>
  );
};

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtext,
  subtextClass = 'text-muted-foreground',
  isSecondaryBg = false,
}) => {
  return (
    <div className={`rounded-xl p-4 border ${isSecondaryBg ? 'bg-secondary text-secondary-foreground border-transparent' : 'bg-card border-border'}`}>
      <p className={`text-xs ${isSecondaryBg ? 'text-secondary-foreground/80' : 'text-muted-foreground'}`}>{title}</p>
      <p className="mt-1 text-lg font-heading font-bold">{value}</p>
      <p className={`mt-1 text-xs font-semibold ${subtextClass}`}>{subtext}</p>
    </div>
  );
};

const DeliveryConfirmation: React.FC = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-lg font-heading font-semibold">Delivery confirmation</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Recipient, verification and package outcome captured for operational review.
          </p>
        </div>
        <Badge className="rounded-full bg-secondary text-secondary-foreground px-3 py-1 text-xs font-semibold">
          Evidence access logged
        </Badge>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
        <div className="rounded-xl bg-muted p-5">
          <p className="text-xs font-semibold text-muted-foreground">RECIPIENT</p>
          <p className="mt-2 text-lg font-heading font-semibold">Chinwe Nwosu</p>
          <p className="mt-1 text-sm text-muted-foreground">Customer-designated recipient</p>
          <div className="mt-4 pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground">Confirmation method</p>
            <p className="mt-1 text-sm font-semibold flex items-center gap-2">
              <Icon icon="lucide:shield" className="text-primary" /> OTP verification supported · verified
            </p>
          </div>
        </div>
        <div className="rounded-xl bg-muted p-5">
          <p className="text-xs font-semibold text-muted-foreground">DELIVERY ADDRESS</p>
          <p className="mt-2 text-lg font-heading font-semibold">Lekki Phase 1</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Address precision is limited in this operational view.
          </p>
          <div className="mt-4 pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground">Location evidence</p>
            <p className="mt-1 text-sm font-semibold">Authorized delivery-zone match · illustrative</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const PhotoEvidence: React.FC<PhotoEvidenceProps> = ({
  isAccessRequested,
  onRequestAccess,
  isRequesting,
}) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex justify-between items-center flex-wrap gap-3">
        <div>
          <h2 className="text-lg font-heading font-semibold">Photo evidence</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Visible only when the recipient and delivery policy permit capture and review.
          </p>
        </div>
        <button
          onClick={onRequestAccess}
          disabled={isAccessRequested || isRequesting}
          className={`min-h-10 rounded-lg border px-3 text-sm font-semibold transition-all flex items-center gap-2 ${
            isAccessRequested
              ? 'bg-emerald-50 border-emerald-200 text-emerald-700 cursor-default'
              : 'border-border hover:bg-muted'
          }`}
        >
          {isRequesting ? (
            <>
              <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
              Requesting...
            </>
          ) : isAccessRequested ? (
            <>
              <Icon icon="lucide:check" className="w-4 h-4" />
              Access Granted
            </>
          ) : (
            'Request access'
          )}
        </button>
      </div>
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {isAccessRequested ? (
          <div className="h-36 rounded-xl bg-muted border border-border overflow-hidden relative group">
            <img
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
              alt="Delivery Box"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40 flex items-end p-3">
              <p className="text-xs text-white font-semibold">Package at doorstep</p>
            </div>
          </div>
        ) : (
          <div className="h-36 rounded-xl bg-muted border border-border flex flex-col items-center justify-center text-center p-4">
            <Icon icon="lucide:image" className="text-2xl text-muted-foreground" />
            <p className="mt-2 text-sm font-semibold">Evidence withheld</p>
            <p className="mt-1 text-xs text-muted-foreground">Authorization required</p>
          </div>
        )}

        <div className="h-36 rounded-xl bg-muted border border-border flex flex-col items-center justify-center text-center p-4">
          <Icon icon="lucide:lock" className="text-2xl text-muted-foreground" />
          <p className="mt-2 text-sm font-semibold">Recipient privacy</p>
          <p className="mt-1 text-xs text-muted-foreground">No image shown in prototype</p>
        </div>

        <div className="h-36 rounded-xl bg-secondary flex flex-col items-center justify-center text-center p-4">
          <Icon icon="lucide:circle-check" className="text-2xl text-tertiary" />
          <p className="mt-2 text-sm font-semibold text-secondary-foreground">Evidence register</p>
          <p className="mt-1 text-xs text-secondary-foreground">
            {isAccessRequested ? '3 authorized records logged' : '2 authorized records logged'}
          </p>
        </div>
      </div>
    </div>
  );
};

const PartialDeliveryOutcome: React.FC = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-heading font-semibold">Partial delivery outcome</h2>
      <div className="mt-4 rounded-xl bg-accent p-4 flex gap-3">
        <Icon icon="lucide:circle-alert" className="text-xl text-destructive shrink-0" />
        <div>
          <p className="text-sm font-semibold text-accent-foreground">
            13 packages accepted; 1 package retained for return review
          </p>
          <p className="mt-1 text-xs text-accent-foreground/90">
            Toyota Corolla front brake disc outer carton damaged on arrival. Driver logged the package as
            undelivered; no chargeable-weight adjustment has been applied.
          </p>
        </div>
      </div>
      <div className="mt-4 rounded-lg border border-border overflow-hidden">
        <div className="grid grid-cols-4 gap-3 bg-muted p-3 text-xs font-semibold text-muted-foreground">
          <span>PACKAGE GROUP</span>
          <span>OUTCOME</span>
          <span>VERIFICATION</span>
          <span>FOLLOW-UP</span>
        </div>
        <div className="grid grid-cols-4 gap-3 p-3 text-sm border-t border-border">
          <span className="font-semibold">13 sealed packages</span>
          <span className="text-emerald-600 font-semibold">Delivered</span>
          <span>Recipient OTP</span>
          <span>None</span>
        </div>
        <div className="grid grid-cols-4 gap-3 p-3 text-sm border-t border-border">
          <span className="font-semibold">1 brake disc carton</span>
          <span className="text-destructive font-semibold">Not delivered</span>
          <span>Driver note recorded</span>
          <span className="text-primary font-medium">Reverse-logistics review</span>
        </div>
      </div>
    </div>
  );
};

const DriverNote: React.FC = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-heading font-semibold">Driver delivery note</h2>
      <div className="mt-4 rounded-lg bg-secondary p-4">
        <p className="text-sm text-secondary-foreground italic">
          “Recipient accepted all intact packages. One brake-disc carton showed edge damage and was retained
          for return review after confirmation.”
        </p>
        <p className="mt-3 text-xs font-semibold text-secondary-foreground">
          Michael Eze · driver note · illustrative
        </p>
      </div>
    </div>
  );
};

const LocationRecord: React.FC = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-heading font-semibold">Location &amp; tracking record</h2>
      <div className="mt-4 space-y-4 text-sm">
        <div>
          <p className="text-xs text-muted-foreground">Live location</p>
          <p className="mt-1 font-semibold text-foreground">Not retained as delivery evidence</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Last-known route state</p>
          <p className="mt-1 font-semibold text-foreground">Illustrative on-route state at 10:24 WAT</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Delivery location evidence</p>
          <p className="mt-1 font-semibold text-foreground">Authorized zone-level match only</p>
        </div>
      </div>
    </div>
  );
};

const PrivacyControls: React.FC = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-heading font-semibold">Privacy controls</h2>
      <div className="mt-4 space-y-3">
        <div className="flex gap-3">
          <Icon icon="lucide:eye" className="text-primary text-lg shrink-0" />
          <p className="text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">Role-based visibility:</span> recipient identity
            and evidence require authorized logistics access.
          </p>
        </div>
        <div className="flex gap-3">
          <Icon icon="lucide:shield" className="text-primary text-lg shrink-0" />
          <p className="text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">Access audit:</span> every evidence view, export
            and correction should be logged.
          </p>
        </div>
        <div className="flex gap-3">
          <Icon icon="lucide:map-pin" className="text-primary text-lg shrink-0" />
          <p className="text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">Data minimization:</span> present state or zone
            evidence instead of precise driver coordinates.
          </p>
        </div>
      </div>
    </div>
  );
};

const NextWorkflowCTA: React.FC<NextWorkflowCTAProps> = ({ onCreateException, isCreatingException }) => {
  return (
    <div className="rounded-xl bg-primary text-primary-foreground p-5">
      <p className="text-xs font-semibold opacity-80">NEXT WORKFLOW</p>
      <h2 className="mt-2 text-lg font-heading font-bold">Resolve partial delivery</h2>
      <p className="mt-2 text-sm opacity-80">
        Route the retained item through approved exception or reverse-logistics handling.
      </p>
      <button
        onClick={onCreateException}
        disabled={isCreatingException}
        className="mt-4 min-h-11 w-full rounded-lg bg-card text-foreground text-sm font-semibold flex items-center justify-center hover:bg-opacity-90 transition-all disabled:opacity-50"
      >
        {isCreatingException ? (
          <>
            <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin mr-2" />
            Creating Exception...
          </>
        ) : (
          'Create exception record'
        )}
      </button>
    </div>
  );
};

// --- MAIN PAGE COMPONENT ---

const ProofOfDelivery: React.FC = () => {
  // State variables
  const [activeTab, setActiveTab] = useState('Live Tracking Map');
  const [isAccessRequested, setIsAccessRequested] = useState(false);
  const [isRequesting, setIsRequesting] = useState(false);
  const [isDiscrepancyModalOpen, setIsDiscrepancyModalOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isCreatingException, setIsCreatingException] = useState(false);

  // Toast notification state
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);

  // Event Handlers
  const handleTabChange = (tabName: string) => {
    setActiveTab(tabName);
    setToast({ message: `Navigated to ${tabName}`, type: 'info' });
  };

  const handleReportDiscrepancy = () => {
    setIsDiscrepancyModalOpen(true);
  };

  const handleDiscrepancySubmit = (data: { type: string; description: string }) => {
    setToast({
      message: `Discrepancy reported: ${data.type}`,
      type: 'success',
    });
  };

  const handleExportRecord = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setToast({
        message: 'Authorized delivery record exported successfully!',
        type: 'success',
      });
    }, 1500);
  };

  const handleRequestAccess = () => {
    setIsRequesting(true);
    setTimeout(() => {
      setIsRequesting(false);
      setIsAccessRequested(true);
      setToast({
        message: 'Access granted. Photo evidence is now visible.',
        type: 'success',
      });
    }, 1200);
  };

  const handleCreateException = () => {
    setIsCreatingException(true);
    setTimeout(() => {
      setIsCreatingException(false);
      setToast({
        message: 'Exception record created successfully. Routed to reverse-logistics.',
        type: 'success',
      });
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full bg-background text-foreground flex flex-col relative">
      {/* Inject CSS variables to guarantee exact color mapping */}
      <style>{`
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
        }
        .bg-card { color: var(--card-foreground); }
        .bg-primary { color: var(--primary-foreground); }
        .bg-secondary { color: var(--secondary-foreground); }
        .bg-accent { color: var(--accent-foreground); }
        .bg-destructive { color: #FFFFFF; }
        .shadow-theme {
          box-shadow: 0 10px 30px -8px rgba(15, 23, 42, 0.12);
        }
      `}</style>

      <div className="flex flex-1 flex-col md:flex-row">
        {/* Sidebar Component */}
        <Sidebar activeTab={activeTab} onTabChange={handleTabChange} />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
          {/* Header Component */}
          <Header
            onReportDiscrepancy={handleReportDiscrepancy}
            onExportRecord={handleExportRecord}
            isExporting={isExporting}
          />

          {/* Page Body */}
          <main className="p-7 max-w-[1600px] w-full mx-auto flex-1">
            {/* Title & Info Banner */}
            <div className="flex flex-col lg:flex-row justify-between items-start gap-4 mb-6">
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-heading font-bold">Proof of delivery</h1>
                  <span className="rounded-full bg-emerald-100 text-emerald-800 px-3 py-1 text-sm font-semibold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    Delivered
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  CM-LAG-2184 · Order CM-98421 · 14 packages · Lekki Phase 1, Lagos
                </p>
              </div>
              <div className="rounded-xl bg-accent p-4 max-w-sm border border-pink-200">
                <p className="text-xs font-semibold text-accent-foreground">EVIDENCE DEMONSTRATION</p>
                <p className="mt-1 text-xs text-accent-foreground/90">
                  All names, times, verification states and evidence placeholders are illustrative. Authorized
                  users should see only the minimum required evidence.
                </p>
              </div>
            </div>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column (8/12) */}
              <section className="lg:col-span-8 space-y-5">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                  <StatCard
                    title="Confirmation time"
                    value="12:47 WAT"
                    subtext="Illustrative record"
                  />
                  <StatCard
                    title="Confirmation method"
                    value="Recipient OTP"
                    subtext="Verified state"
                    subtextClass="text-emerald-600"
                  />
                  <StatCard
                    title="Packages delivered"
                    value="13 / 14"
                    subtext="1 package partial outcome"
                    subtextClass="text-destructive"
                  />
                  <StatCard
                    title="Location evidence"
                    value="Authorized only"
                    subtext="Precision withheld"
                    isSecondaryBg
                  />
                </div>

                {/* Delivery Confirmation */}
                <DeliveryConfirmation />

                {/* Photo Evidence */}
                <PhotoEvidence
                  isAccessRequested={isAccessRequested}
                  onRequestAccess={handleRequestAccess}
                  isRequesting={isRequesting}
                />

                {/* Partial Delivery Outcome */}
                <PartialDeliveryOutcome />
              </section>

              {/* Right Column (4/12) */}
              <aside className="lg:col-span-4 space-y-5">
                {/* Driver Note */}
                <DriverNote />

                {/* Location & Tracking Record */}
                <LocationRecord />

                {/* Privacy Controls */}
                <PrivacyControls />

                {/* Next Workflow CTA */}
                <NextWorkflowCTA
                  onCreateException={handleCreateException}
                  isCreatingException={isCreatingException}
                />
              </aside>
            </div>
          </main>
        </div>
      </div>

      {/* Discrepancy Modal */}
      <DiscrepancyModal
        isOpen={isDiscrepancyModalOpen}
        onClose={() => setIsDiscrepancyModalOpen(false)}
        onSubmit={handleDiscrepancySubmit}
      />

      {/* Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default ProofOfDelivery;