import { Modal, NotificationRegion } from '../components/ui';
import { Badge, Textarea, Input } from '../components/ui';
import React, { useState, useRef } from 'react';
import { Icon } from '@iconify/react';

// ==========================================
// TYPES & INTERFACES
// ==========================================

interface ReturnDetailsData {
  id: string;
  status: string;
  originalOrder: string;
  route: string;
  description: string;
  customerPickup: string;
  sellerHandover: string;
}

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

interface HeaderProps {
  returnDetails: ReturnDetailsData;
  onPrint: () => void;
  onRecordOutcome: () => void;
}

interface ReturnAuthorizationCardProps {
  originalOrder: string;
}

interface ReverseRouteCardProps {
  customerPickup: string;
  sellerHandover: string;
}

interface TimelineEvent {
  id: number;
  title: string;
  time: string;
  description: string;
  status: 'completed' | 'pending';
}

interface ReturnTimelineProps {
  events: TimelineEvent[];
}

interface InspectionEvidenceCardProps {
  onCapture: () => void;
  onView: () => void;
  evidenceCount: number;
}

interface HandoverConfirmationCardProps {
  sellerHandover: string;
}

interface OperationalNotesCardProps {
  note: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onSave: () => void;
  isSaving: boolean;
  savedNotes: Array<{ id: string; text: string; timestamp: string }>;
}

interface OutcomeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (outcome: string, notes: string) => void;
  isSubmitting: boolean;
}

interface EvidenceModalProps {
  isOpen: boolean;
  onClose: () => void;
  evidenceList: Array<{ id: string; name: string; size: string; url: string; date: string }>;
}

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning';
}

// ==========================================
// HELPER SUB-COMPONENTS
// ==========================================

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const navItems = [
    { name: 'Returns', icon: 'lucide:refresh-cw' },
    { name: 'Exceptions', icon: 'lucide:circle-alert' },
    { name: 'Pickups', icon: 'lucide:map-pin' },
  ];

  return (
    <aside className="w-64 shrink-0 border-r border-border bg-card p-4 flex flex-col h-screen sticky top-0">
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
              onClick={() => onTabChange(item.name)}
              className={`w-full min-h-11 rounded-lg px-3 flex items-center gap-3 font-semibold transition-colors ${
                isActive
                  ? 'bg-secondary text-secondary-foreground'
                  : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
              }`}
            >
              <Icon icon={item.icon} className="w-5 h-5" />
              {item.name}
            </button>
          );
        })}
      </nav>
      <div className="pt-4 border-t border-border">
        <div className="flex items-center gap-3 px-2">
          <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold text-foreground">
            ME
          </div>
          <div className="truncate">
            <p className="text-xs font-semibold text-foreground truncate">Michael Eze</p>
            <p className="text-[10px] text-muted-foreground truncate">Lead Dispatcher</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({ returnDetails, onPrint, onRecordOutcome }) => {
  return (
    <header className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-7">
      <div>
        <a className="text-sm text-primary font-semibold flex gap-1 items-center cursor-pointer hover:underline">
          <Icon icon="lucide:arrow-left" className="w-4 h-4" />
          Returns register
        </a>
        <div className="mt-3 flex flex-wrap gap-3 items-center">
          <h1 className="text-2xl font-heading font-bold text-foreground">{returnDetails.id}</h1>
          <span className="rounded-full bg-primary text-primary-foreground px-3 py-1 text-sm font-semibold flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white animate-pulse"></span>
            {returnDetails.status}
          </span>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          {returnDetails.description} · Original order {returnDetails.originalOrder} · {returnDetails.route}
        </p>
      </div>
      <div className="flex gap-2 shrink-0">
        <button
          onClick={onPrint}
          className="min-h-11 rounded-lg border border-border bg-card hover:bg-muted/50 px-4 text-sm font-semibold flex items-center gap-2 transition-colors text-foreground"
        >
          <Icon icon="lucide:printer" className="w-4 h-4" />
          Print handover sheet
        </button>
        <button
          onClick={onRecordOutcome}
          className="min-h-11 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground px-4 text-sm font-semibold flex items-center gap-2 transition-colors"
        >
          <Icon icon="lucide:check-square" className="w-4 h-4" />
          Record pickup outcome
        </button>
      </div>
    </header>
  );
};

const ReturnAuthorizationCard: React.FC<ReturnAuthorizationCardProps> = ({ originalOrder }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-primary tracking-wider">RETURN AUTHORIZATION</p>
          <h2 className="mt-2 text-lg font-heading font-semibold text-foreground">Approved for operational collection</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Authorization covers reverse pickup and seller inspection only. It does not decide replacement, credit or refund outcomes.
          </p>
        </div>
        <span className="rounded-lg bg-secondary text-secondary-foreground px-3 py-2 h-fit text-xs font-semibold border border-primary/10 shrink-0 text-center">
          RA-LAG-0861 · verified
        </span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-5">
        <div className="rounded-lg bg-muted p-3">
          <p className="text-xs text-muted-foreground">Original delivery</p>
          <p className="mt-1 font-mono font-semibold text-foreground">{originalOrder}</p>
        </div>
        <div className="rounded-lg bg-muted p-3">
          <p className="text-xs text-muted-foreground">Package condition</p>
          <p className="mt-1 font-semibold text-foreground">Carton damaged</p>
        </div>
        <div className="rounded-lg bg-muted p-3">
          <p className="text-xs text-muted-foreground">Return weight</p>
          <p className="mt-1 font-semibold text-foreground">12.8 kg</p>
        </div>
        <div className="rounded-lg bg-muted p-3">
          <p className="text-xs text-muted-foreground">Customer window</p>
          <p className="mt-1 font-semibold text-foreground">14:00–16:00 WAT</p>
        </div>
      </div>
    </div>
  );
};

const ReverseRouteCard: React.FC<ReverseRouteCardProps> = ({ customerPickup, sellerHandover }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Reverse pickup &amp; route</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Illustrative routing context for operational review; not live navigation.
          </p>
        </div>
        <Badge className="rounded-full bg-secondary text-secondary-foreground px-3 py-1 text-xs font-semibold h-fit border border-primary/10 shrink-0 text-center">
          Michael Eze · Van 12
        </Badge>
      </div>
      
      {/* Illustrative CSS Map */}
      <div className="mt-5 h-56 rounded-xl bg-muted relative overflow-hidden border border-border/50">
        <div className="absolute inset-6 border border-border/80 rounded-xl bg-card/50 pattern-grid"></div>
        
        {/* Route Line */}
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M 100 150 Q 250 80 400 120 T 700 80"
            fill="none"
            stroke="var(--primary)"
            strokeWidth="4"
            strokeDasharray="8 4"
            className="animate-[dash_20s_linear_infinite]"
          />
        </svg>

        {/* Customer Node */}
        <div className="absolute bottom-12 left-10 rounded-full bg-primary text-primary-foreground px-3 py-2 text-xs font-semibold shadow-lg flex items-center gap-1.5 z-10">
          <Icon icon="lucide:user" className="w-3.5 h-3.5" />
          <span>{customerPickup}</span>
        </div>

        {/* Route Info Badge */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-card border border-border px-3 py-2 text-xs font-semibold shadow-md flex items-center gap-1.5 z-10">
          <Icon icon="lucide:navigation" className="w-3.5 h-3.5 text-primary" />
          <span>Est. reverse route · 26 km</span>
        </div>

        {/* Seller Node */}
        <div className="absolute top-10 right-12 rounded-full bg-tertiary text-white px-3 py-2 text-xs font-semibold shadow-lg flex items-center gap-1.5 z-10">
          <Icon icon="lucide:store" className="w-3.5 h-3.5" />
          <span>{sellerHandover}</span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
        <div className="rounded-lg bg-muted p-3">
          <p className="text-xs text-muted-foreground">Pickup schedule</p>
          <p className="mt-1 font-semibold text-foreground">Today · 14:00–16:00</p>
        </div>
        <div className="rounded-lg bg-muted p-3">
          <p className="text-xs text-muted-foreground">Reverse destination</p>
          <p className="mt-1 font-semibold text-foreground">Ikeja inspection bay</p>
        </div>
        <div className="rounded-lg bg-muted p-3">
          <p className="text-xs text-muted-foreground">Handover target</p>
          <p className="mt-1 font-semibold text-foreground">Before 18:30 WAT</p>
        </div>
      </div>
    </div>
  );
};

const ReturnTimeline: React.FC<ReturnTimelineProps> = ({ events }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <h2 className="text-lg font-heading font-semibold text-foreground">Return timeline</h2>
      <div className="mt-5 space-y-6 relative before:absolute before:bottom-2 before:top-2 before:left-[18px] before:w-0.5 before:bg-border">
        {events.map((event) => (
          <div key={event.id} className="flex gap-4 relative">
            <span className={`h-9 w-9 rounded-full flex justify-center items-center shrink-0 z-10 shadow-sm ${
              event.status === 'completed' 
                ? 'bg-tertiary text-white' 
                : 'bg-primary text-primary-foreground'
            }`}>
              <Icon icon={event.status === 'completed' ? 'lucide:check' : 'lucide:calendar'} className="w-4 h-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">{event.title}</p>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="font-mono font-medium text-foreground/80 mr-2">{event.time}</span>
                {event.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const InspectionEvidenceCard: React.FC<InspectionEvidenceCardProps> = ({ onCapture, onView, evidenceCount }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h2 className="text-lg font-heading font-semibold text-foreground">Inspection evidence</h2>
      <div 
        onClick={onCapture}
        className="mt-4 h-28 rounded-lg bg-muted hover:bg-muted/80 border border-dashed border-border flex flex-col items-center justify-center cursor-pointer transition-colors group"
      >
        <Icon icon="lucide:camera" className="text-2xl text-muted-foreground group-hover:text-primary transition-colors" />
        <p className="mt-2 text-sm font-semibold text-foreground">Capture at pickup</p>
        <p className="text-xs text-muted-foreground">Carton, seal and item condition</p>
      </div>
      <button 
        onClick={onView}
        className="mt-3 min-h-11 w-full rounded-lg border border-border bg-card hover:bg-muted/50 text-sm font-semibold flex items-center justify-center gap-2 transition-colors text-foreground"
      >
        <Icon icon="lucide:eye" className="w-4 h-4" />
        View authorized evidence ({evidenceCount})
      </button>
    </div>
  );
};

const HandoverConfirmationCard: React.FC<HandoverConfirmationCardProps> = ({ sellerHandover }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h2 className="text-lg font-heading font-semibold text-foreground">Seller handover confirmation</h2>
      <p className="mt-2 text-sm text-muted-foreground">{sellerHandover}</p>
      <div className="mt-4 rounded-lg bg-secondary p-3 border border-primary/10">
        <p className="text-xs font-semibold text-secondary-foreground flex items-center gap-1.5">
          <Icon icon="lucide:info" className="w-3.5 h-3.5 text-primary" />
          Required at handover
        </p>
        <p className="mt-1.5 text-xs text-secondary-foreground/90 leading-relaxed">
          Seller receiver name, package count, condition acknowledgement, time and signature or approved OTP.
        </p>
      </div>
      <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-foreground">
        <span className="h-2.5 w-2.5 rounded-full bg-amber-500 animate-pulse"></span>
        <span>Status: pending reverse delivery</span>
      </div>
    </div>
  );
};

const PaymentContextCard: React.FC = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h2 className="text-lg font-heading font-semibold text-foreground">Payment &amp; order context</h2>
      <div className="mt-4 rounded-lg bg-muted p-4 border border-border/50">
        <p className="text-xs text-muted-foreground">Refund status · order system</p>
        <p className="mt-1 font-semibold text-foreground flex items-center gap-1.5">
          <Icon icon="lucide:clock" className="w-4 h-4 text-amber-500" />
          Review pending
        </p>
        <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
          Read-only context. This logistics record cannot authorize, approve or release a refund.
        </p>
      </div>
    </div>
  );
};

const OperationalNotesCard: React.FC<OperationalNotesCardProps> = ({
  note,
  onChange,
  onSave,
  isSaving,
  savedNotes,
}) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h2 className="text-lg font-heading font-semibold text-foreground">Operational notes</h2>
      
      {savedNotes.length > 0 && (
        <div className="mt-3 space-y-2 max-h-40 overflow-y-auto pr-1">
          {savedNotes.map((n) => (
            <div key={n.id} className="p-2.5 rounded-lg bg-muted text-xs border border-border/50">
              <div className="flex justify-between text-[10px] text-muted-foreground mb-1">
                <span className="font-semibold">Operator</span>
                <span>{n.timestamp}</span>
              </div>
              <p className="text-foreground leading-relaxed break-words">{n.text}</p>
            </div>
          ))}
        </div>
      )}

      <Textarea
        value={note}
        onChange={onChange}
        className="mt-4 w-full h-24 rounded-lg border border-input bg-card text-foreground p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
        placeholder="Add collection condition, customer access or seller handover note..."
      ></Textarea>
      <button
        onClick={onSave}
        disabled={isSaving || !note.trim()}
        className="mt-3 min-h-11 w-full rounded-lg border border-border bg-card hover:bg-muted/50 text-sm font-semibold flex items-center justify-center gap-2 transition-colors text-foreground disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSaving ? (
          <>
            <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
            Saving note...
          </>
        ) : (
          <>
            <Icon icon="lucide:save" className="w-4 h-4" />
            Save note
          </>
        )}
      </button>
    </div>
  );
};

const ControlledCompletionBanner: React.FC = () => {
  return (
    <div className="rounded-xl bg-accent p-5 border border-pink-200 shadow-sm">
      <p className="text-xs font-semibold text-accent-foreground tracking-wider flex items-center gap-1.5">
        <Icon icon="lucide:shield-alert" className="w-4 h-4 text-pink-700" />
        CONTROLLED COMPLETION
      </p>
      <p className="mt-2 text-sm text-accent-foreground/90 leading-relaxed">
        Finish the return only after pickup evidence, route completion and seller handover confirmation are recorded.
      </p>
    </div>
  );
};

// ==========================================
// MODALS & TOASTS
// ==========================================

const OutcomeModal: React.FC<OutcomeModalProps> = ({ isOpen, onClose, onSubmit, isSubmitting }) => {
  const [outcome, setOutcome] = useState('Successful');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(outcome, notes);
    setNotes('');
  };

  return (
    <Modal onClose={onClose} label="Record Pickup Outcome">
      <div className="bg-card border border-border rounded-xl w-full max-w-md p-6 shadow-xl relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground p-1 rounded-lg hover:bg-muted transition-colors"
        >
          <Icon icon="lucide:x" className="w-5 h-5" />
        </button>
        <h3 className="text-lg font-heading font-bold text-foreground mb-4">Record Pickup Outcome</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1.5">OUTCOME STATUS</label>
            <div className="grid grid-cols-3 gap-2">
              {['Successful', 'Failed', 'Rescheduled'].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setOutcome(status)}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-all ${
                    outcome === status
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-card text-foreground border-border hover:bg-muted'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1.5">REASON / NOTES</label>
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              required
              className="w-full h-24 rounded-lg border border-input bg-card text-foreground p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
              placeholder="Provide details about the pickup outcome..."
            ></Textarea>
          </div>
          <div className="flex gap-2 justify-end pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-border text-sm font-semibold text-foreground hover:bg-muted transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : (
                'Submit Outcome'
              )}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

const EvidenceModal: React.FC<EvidenceModalProps> = ({ isOpen, onClose, evidenceList }) => {
  if (!isOpen) return null;

  return (
    <Modal onClose={onClose} label="Authorized Inspection Evidence">
      <div className="bg-card border border-border rounded-xl w-full max-w-2xl p-6 shadow-xl relative max-h-[90vh] flex flex-col">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground p-1 rounded-lg hover:bg-muted transition-colors"
        >
          <Icon icon="lucide:x" className="w-5 h-5" />
        </button>
        <h3 className="text-lg font-heading font-bold text-foreground mb-2">Authorized Inspection Evidence</h3>
        <p className="text-xs text-muted-foreground mb-4">Verification media captured during the pickup and handover process.</p>
        
        <div className="flex-1 overflow-y-auto pr-1 space-y-4">
          {evidenceList.length === 0 ? (
            <div className="text-center py-12 border border-dashed border-border rounded-lg bg-muted/30">
              <Icon icon="lucide:image-off" className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-sm font-semibold text-foreground">No evidence captured yet</p>
              <p className="text-xs text-muted-foreground mt-1">Use the capture tool to upload inspection photos.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {evidenceList.map((item) => (
                <div key={item.id} className="border border-border rounded-lg overflow-hidden bg-muted/30 flex flex-col">
                  <div className="aspect-video bg-muted relative flex items-center justify-center overflow-hidden group">
                    {item.url.startsWith('data:') || item.url.startsWith('http') ? (
                      <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-muted-foreground">
                        <Icon icon="lucide:file-image" className="w-10 h-10 mb-2" />
                        <span className="text-xs font-mono">{item.name}</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <a href={item.url} download={item.name} className="p-2 bg-card rounded-full text-foreground hover:bg-muted transition-colors">
                        <Icon icon="lucide:download" className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                  <div className="p-3 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold text-foreground truncate">{item.name}</p>
                      <p className="text-[10px] text-muted-foreground mt-0.5">{item.size} · {item.date}</p>
                    </div>
                    <span className="mt-2 self-start rounded bg-emerald-100 text-emerald-800 text-[10px] font-semibold px-1.5 py-0.5">
                      Verified
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="flex justify-end pt-4 border-t border-border mt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
          >
            Close Gallery
          </button>
        </div>
      </div>
    </Modal>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const ReturnDetails: React.FC = () => {
  // State Variables
  const [activeTab, setActiveTab] = useState<string>('Returns');
  const [operationalNote, setOperationalNote] = useState<string>('');
  const [isOutcomeModalOpen, setIsOutcomeModalOpen] = useState<boolean>(false);
  const [isEvidenceModalOpen, setIsEvidenceModalOpen] = useState<boolean>(false);
  const [isSavingNote, setIsSavingNote] = useState<boolean>(false);
  const [isSubmittingOutcome, setIsSubmittingOutcome] = useState<boolean>(false);
  
  const [returnDetails, setReturnDetails] = useState<ReturnDetailsData>({
    id: 'RET-LAG-0316',
    status: 'Pickup scheduled',
    originalOrder: 'CM-98421',
    route: 'Lekki Phase 1 to Ikeja',
    description: 'Brake disc return',
    customerPickup: 'Customer pickup · Lekki Phase 1',
    sellerHandover: 'Okey Auto Parts · Ikeja handover',
  });

  const [timelineEvents, setTimelineEvents] = useState<TimelineEvent[]>([
    {
      id: 1,
      title: 'Partial delivery exception linked',
      time: '12:47',
      description: 'Package retained after customer handover.',
      status: 'completed',
    },
    {
      id: 2,
      title: 'Return authorization verified',
      time: '13:05',
      description: 'Seller and customer pickup details confirmed.',
      status: 'completed',
    },
    {
      id: 3,
      title: 'Reverse pickup scheduled',
      time: '14:00–16:00',
      description: 'Driver and vehicle allocation pending final dispatch review.',
      status: 'pending',
    },
  ]);

  const [savedNotes, setSavedNotes] = useState<Array<{ id: string; text: string; timestamp: string }>>([
    {
      id: '1',
      text: 'Customer requested call 10 mins before arrival.',
      timestamp: 'Today, 13:15',
    }
  ]);

  const [evidenceList, setEvidenceList] = useState<Array<{ id: string; name: string; size: string; url: string; date: string }>>([
    {
      id: 'ev-1',
      name: 'carton_damage_seal.jpg',
      size: '1.4 MB',
      url: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80',
      date: 'Today, 13:02',
    }
  ]);

  const [toasts, setToasts] = useState<Toast[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Toast Helper
  const showToast = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // Event Handlers
  const handleNavClick = (tab: string) => {
    setActiveTab(tab);
    showToast(`Switched view to ${tab}`, 'info');
  };

  const handlePrintHandover = () => {
    showToast('Generating PDF handover sheet...', 'info');
    setTimeout(() => {
      showToast('Handover sheet sent to printer successfully!', 'success');
      // Simulate print dialog
      window.print();
    }, 1200);
  };

  const handleRecordOutcomeClick = () => {
    setIsOutcomeModalOpen(true);
  };

  const handleCaptureEvidence = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      showToast(`Uploading ${file.name}...`, 'info');
      
      // Create object URL for preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setTimeout(() => {
          const newEvidence = {
            id: `ev-${Date.now()}`,
            name: file.name,
            size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
            url: reader.result as string,
            date: `Today, ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
          };
          setEvidenceList((prev) => [newEvidence, ...prev]);
          showToast('Evidence uploaded and verified successfully!', 'success');
        }, 1500);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleViewEvidenceClick = () => {
    setIsEvidenceModalOpen(true);
  };

  const handleNoteChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setOperationalNote(e.target.value);
  };

  const handleSaveNote = () => {
    if (!operationalNote.trim()) return;
    setIsSavingNote(true);
    
    setTimeout(() => {
      const newNote = {
        id: Date.now().toString(),
        text: operationalNote,
        timestamp: `Today, ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      };
      setSavedNotes((prev) => [newNote, ...prev]);
      setOperationalNote('');
      setIsSavingNote(false);
      showToast('Operational note saved successfully!', 'success');
    }, 1000);
  };

  const handleOutcomeSubmit = (outcome: string, notes: string) => {
    setIsSubmittingOutcome(true);
    setTimeout(() => {
      // Update return status based on outcome
      let updatedStatus = 'Pickup scheduled';
      if (outcome === 'Successful') updatedStatus = 'Pickup completed';
      if (outcome === 'Failed') updatedStatus = 'Pickup failed';
      if (outcome === 'Rescheduled') updatedStatus = 'Pickup rescheduled';

      setReturnDetails((prev) => ({
        ...prev,
        status: updatedStatus,
      }));

      // Add to timeline
      const newTimelineEvent: TimelineEvent = {
        id: Date.now(),
        title: `Pickup outcome: ${outcome}`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        description: notes || `Recorded by dispatcher Michael Eze.`,
        status: 'completed',
      };
      setTimelineEvents((prev) => [newTimelineEvent, ...prev]);

      setIsSubmittingOutcome(false);
      setIsOutcomeModalOpen(false);
      showToast(`Outcome recorded: ${outcome}`, 'success');
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative font-sans antialiased">
      {/* Hidden File Input for Evidence Capture */}
      <Input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />

      {/* Toast Notifications */}
      <NotificationRegion className="fixed bottom-5 right-5 z-50 space-y-2 max-w-sm">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`p-4 rounded-xl shadow-lg border flex items-center gap-3 animate-slide-in bg-card text-foreground ${
              toast.type === 'success'
                ? 'border-emerald-500/30 bg-emerald-50/10'
                : toast.type === 'warning'
                ? 'border-amber-500/30 bg-amber-50/10'
                : 'border-blue-500/30 bg-blue-50/10'
            }`}
          >
            <Icon
              icon={
                toast.type === 'success'
                  ? 'lucide:check-circle'
                  : toast.type === 'warning'
                  ? 'lucide:alert-triangle'
                  : 'lucide:info'
              }
              className={`w-5 h-5 shrink-0 ${
                toast.type === 'success'
                  ? 'text-emerald-500'
                  : toast.type === 'warning'
                  ? 'text-amber-500'
                  : 'text-blue-500'
              }`}
            />
            <p className="text-xs font-semibold leading-relaxed">{toast.message}</p>
          </div>
        ))}
      </NotificationRegion>

      <div className="flex flex-1">
        {/* Sidebar Component */}
        <Sidebar activeTab={activeTab} onTabChange={handleNavClick} />

        {/* Main Content Area */}
        <main className="flex-1 p-7 max-w-[1600px] mx-auto w-full">
          {/* Header Component */}
          <Header
            returnDetails={returnDetails}
            onPrint={handlePrintHandover}
            onRecordOutcome={handleRecordOutcomeClick}
          />

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column (Main Details) */}
            <section className="lg:col-span-8 space-y-5">
              <ReturnAuthorizationCard originalOrder={returnDetails.originalOrder} />
              
              <ReverseRouteCard
                customerPickup={returnDetails.customerPickup}
                sellerHandover={returnDetails.sellerHandover}
              />
              
              <ReturnTimeline events={timelineEvents} />
            </section>

            {/* Right Column (Sidebar Cards) */}
            <aside className="lg:col-span-4 space-y-5">
              <InspectionEvidenceCard
                onCapture={handleCaptureEvidence}
                onView={handleViewEvidenceClick}
                evidenceCount={evidenceList.length}
              />
              
              <HandoverConfirmationCard sellerHandover={returnDetails.sellerHandover} />
              
              <PaymentContextCard />
              
              <OperationalNotesCard
                note={operationalNote}
                onChange={handleNoteChange}
                onSave={handleSaveNote}
                isSaving={isSavingNote}
                savedNotes={savedNotes}
              />
              
              <ControlledCompletionBanner />
            </aside>
          </div>
        </main>
      </div>

      {/* Modals */}
      <OutcomeModal
        isOpen={isOutcomeModalOpen}
        onClose={() => setIsOutcomeModalOpen(false)}
        onSubmit={handleOutcomeSubmit}
        isSubmitting={isSubmittingOutcome}
      />

      <EvidenceModal
        isOpen={isEvidenceModalOpen}
        onClose={() => setIsEvidenceModalOpen(false)}
        evidenceList={evidenceList}
      />
    </div>
  );
};

export default ReturnDetails;